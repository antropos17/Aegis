<script lang="ts">
  import { onMount } from 'svelte';
  import { instances, type Telemetry, type RecordData } from '../runtime/host';
  import MonitoringSummary from './MonitoringSummary.svelte';
  import Radar from './Radar.svelte';
  import ActivityChart from './ActivityChart.svelte';
  import Agents from './Agents.svelte';
  import ActivityDesk from './ActivityDesk.svelte';
  let {
    telemetry,
    liveTelemetry,
    selected = $bindable(null),
    inspect,
    mode = 'overview',
    navigate,
    openStatistics,
    openAgent,
    paused = false,
    advanced = true,
  }: {
    telemetry: Telemetry;
    liveTelemetry?: Telemetry;
    selected: string | null;
    inspect: (_title: string, _row: RecordData) => void;
    mode?: string;
    paused?: boolean;
    advanced?: boolean;
    openStatistics?: (_agent: string) => void;
    openAgent?: (_agent: string) => void;
    navigate?: (_view: string) => void | Promise<void>;
  } = $props();
  let agents = $derived(instances(telemetry));
  let now = $state(Date.now());
  onMount(() => {
    const timer = setInterval(() => {
      if (!paused && !telemetry.stale) now = Date.now();
    }, 1000);
    return () => clearInterval(timer);
  });
  let recent = $derived(
    telemetry.events.filter(
      (e) => Number.isFinite(e.timestamp) && e.timestamp > now - 60000 && e.timestamp <= now,
    ),
  );
  $effect(() => {
    if (!telemetry.stale && selected && !agents.some((a) => a.instanceId === selected))
      selected = null;
  });
</script>

<div hidden={mode !== 'overview'}>
  <MonitoringSummary
    {telemetry}
    recentCount={telemetry.stale ? null : recent.length}
    {inspect}
    {navigate}
  />
  <ActivityDesk {telemetry} {now} {inspect} {navigate} {openAgent} />
  <Radar
    {telemetry}
    {liveTelemetry}
    {paused}
    bind:selected
    {inspect}
    {openStatistics}
    {openAgent}
  />
  <div class="monitoring-activity">
    <ActivityChart
      events={telemetry.events}
      observedAt={telemetry.lastScan}
      {inspect}
      {paused}
      stale={telemetry.stale}
    />
  </div>
</div>
<div hidden={mode !== 'agents'}><Agents {telemetry} {inspect} {openStatistics} {advanced} /></div>
