using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.Management;
using System.Text;
using System.Threading.Tasks;
using System.Web.Script.Serialization;

// One read-only observation per process. Inputs use stdin, never command arguments
// or disk. No credentials/file contents are opened, and errors print no OS detail.
public static class ObserverProgram {
    private const int Limit = 524288;

    public static int Main(string[] args) {
        if (args.Length != 1 || (args[0] != "tcp" && args[0] != "cwd" && args[0] != "holders" && args[0] != "rm-probe" && args[0] != "claude-session")) return 2;
        try {
            Console.InputEncoding = new UTF8Encoding(false, true);
            Console.OutputEncoding = new UTF8Encoding(false);
            StringBuilder input = new StringBuilder();
            char[] buffer = new char[4096];
            int count;
            while ((count = Console.In.Read(buffer, 0, buffer.Length)) > 0) {
                if (input.Length + count > Limit) return 2;
                input.Append(buffer, 0, count);
            }
            JavaScriptSerializer json = new JavaScriptSerializer();
            json.MaxJsonLength = 2097152;
            json.RecursionLimit = 12;
            Dictionary<string, object> request = json.Deserialize<Dictionary<string, object>>(input.ToString());
            object rows;
            if (args[0] == "claude-session") {
                rows = ClaudeSession.Query(request);
            } else if (args[0] == "rm-probe") {
                if (request.Count != 0) throw new ArgumentException();
                AegisRm.Probe();
                rows = new object[] { new { available = true } };
            } else {
                rows = args[0] == "holders" ? Holders(request) : Query(args[0], request);
            }
            string output = json.Serialize(new { version = args[0] == "cwd" ? 2 : 1, rows = rows });
            if (Encoding.UTF8.GetByteCount(output) > 2097152) return 1;
            Console.WriteLine(output);
            return 0;
        } catch { return 1; }
    }

    private static uint Pid(object value) {
        if (!(value is int) && !(value is long) && !(value is decimal)) throw new ArgumentException();
        string text = Convert.ToString(value, CultureInfo.InvariantCulture);
        uint pid;
        if (!UInt32.TryParse(text, NumberStyles.None, CultureInfo.InvariantCulture, out pid) || pid == 0)
            throw new ArgumentException();
        return pid;
    }

    private static object Query(string mode, Dictionary<string, object> request) {
        ArrayList values = request["pids"] as ArrayList;
        if (values == null || values.Count == 0 || values.Count > 2048) throw new ArgumentException();
        string owner = mode == "tcp" ? "OwningProcess" : "ProcessId";
        HashSet<uint> wanted = new HashSet<uint>();
        List<string> filters = new List<string>();
        foreach (object value in values) {
            uint pid = Pid(value);
            if (wanted.Add(pid)) filters.Add(owner + "=" + pid.ToString(CultureInfo.InvariantCulture));
        }
        if (mode == "cwd") {
            List<object> directories = new List<object>();
            foreach (uint pid in wanted) directories.Add(ClaudeSession.ObserveCwd(pid) ??
                new { ProcessId = pid, Cwd = (string)null, CreateTime100ns = (string)null });
            return directories;
        }
        string[] fields = mode == "tcp"
            ? new string[] { "OwningProcess", "RemoteAddress", "RemotePort", "LocalAddress", "LocalPort", "State" }
            : new string[] { "ProcessId", "CommandLine" };
        string scope = mode == "tcp" ? "root\\StandardCimv2" : "root\\cimv2";
        string table = mode == "tcp" ? "MSFT_NetTCPConnection" : "Win32_Process";
        string query = "SELECT " + String.Join(",", fields) + " FROM " + table + " WHERE " + String.Join(" OR ", filters.ToArray());
        EnumerationOptions options = new EnumerationOptions();
        options.Timeout = TimeSpan.FromSeconds(4);
        options.Rewindable = false;
        List<object> result = new List<object>();
            using (ManagementObjectSearcher searcher = new ManagementObjectSearcher(scope, query, options))
            using (ManagementObjectCollection rows = searcher.Get()) {
                foreach (ManagementObject row in rows) {
                    using (row) {
                        uint pid = Convert.ToUInt32(row[owner], CultureInfo.InvariantCulture);
                        if (!wanted.Contains(pid)) throw new InvalidOperationException();
                        if (mode == "tcp") {
                            int state = Convert.ToInt32(row["State"], CultureInfo.InvariantCulture);
                            string remote = row["RemoteAddress"] as string;
                            // Same literal exclusions as windows-tcp.js and the previous cmdlet.
                            if (state == 2 || state == 100 || remote == "0.0.0.0" || remote == "::" || remote == "127.0.0.1" || remote == "::1") continue;
                        }
                        Dictionary<string, object> item = new Dictionary<string, object>();
                        foreach (string field in fields) item[field] = row[field];
                        result.Add(item);
                        if (result.Count > 16384) throw new InvalidOperationException();
                    }
                }
            }
        return result;
    }

    private static object Holders(Dictionary<string, object> request) {
        ArrayList groups = request["groups"] as ArrayList;
        if (groups == null || groups.Count > 2048) throw new ArgumentException();
        string[][] validated = new string[groups.Count][];
        for (int index = 0; index < groups.Count; index++) {
            ArrayList files = groups[index] as ArrayList;
            if (files == null || files.Count == 0 || files.Count > 64) throw new ArgumentException();
            string[] paths = new string[files.Count];
            for (int i = 0; i < files.Count; i++) {
                string file = files[i] as string;
                if (String.IsNullOrEmpty(file) || file.Length > 32767 || file.IndexOf('\0') >= 0) throw new ArgumentException();
                paths[i] = file;
            }
            validated[index] = paths;
        }
        // The SAME RM wrapper used by the PowerShell fallback is compiled in by
        // build-sidecar.js. Each group owns one session, closed in finally; a few run
        // at once so one directory with many open files does not delay the others.
        object[] rows = new object[validated.Length];
        ParallelOptions options = new ParallelOptions { MaxDegreeOfParallelism = 4 };
        Parallel.For(0, validated.Length, options, delegate(int index) {
            rows[index] = new { index = index, holders = AegisRm.GetHolders(validated[index]) };
        });
        return rows;
    }
}
