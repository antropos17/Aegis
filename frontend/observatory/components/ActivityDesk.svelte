<script lang="ts">
  import { t } from '../runtime/i18n';
  import { instances, type Telemetry, type RecordData } from '../runtime/host';
  import { isScopedProcess } from '../runtime/agent-scope';
  import { radarGroups, riskBand } from '../runtime/radar';
  import { activityBins, activityTimeLabel } from '../runtime/activity';
  import { describeObservation } from '../../../src/shared/observation-display.js';
  import AgentLogo from './AgentLogo.svelte';
  import Icon from './Icon.svelte';
  import ResourceIcon from './ResourceIcon.svelte';

  let {
    telemetry,
    now,
    inspect,
    navigate,
    openAgent,
  }: {
    telemetry: Telemetry;
    now: number;
    inspect: (_title: string, _row: RecordData) => void;
    navigate?: (_view: string) => void | Promise<void>;
    openAgent?: (_agent: string) => void;
  } = $props();

  let limit = $state(20);
  let minutes = $state(5);
  let sensitive = $state(false);
  let choice = $state('');
  let query = $state('');
  let log: HTMLDivElement;
  let search: HTMLInputElement;
  let viewportWidth = $state(0);
  const binCount = $derived(viewportWidth >= 900 && viewportWidth < 1070 ? 24 : 48);
  const groups = $derived(radarGroups(instances(telemetry)));
  const end = $derived(now + 1);
  const recent = $derived(
    telemetry.events.filter((e) => e.timestamp >= end - minutes * 60000 && e.timestamp < end),
  );
  const lanes = $derived.by(() => {
    const byInstance: Record<string, typeof recent> = Object.create(null);
    for (const event of recent) {
      if (!event.instanceId || event.selfAccess || event.attribution?.status === 'unattributed')
        continue;
      (byInstance[event.instanceId] ??= []).push(event);
    }
    return groups.map((group) => {
      const reliable = group.members.every(isScopedProcess);
      const events = group.members.flatMap((member) =>
        isScopedProcess(member) && member.instanceId ? (byInstance[member.instanceId] ?? []) : [],
      );
      const bins = activityBins(events, end, minutes * 60000, binCount);
      return { group, events, bins, reliable };
    });
  });
  const peak = $derived(
    lanes.reduce((max, lane) => Math.max(max, ...lane.bins.map((bin) => bin.events.length)), 1),
  );
  const active = $derived(lanes.find((lane) => lane.group.key === choice));
  const matches = $derived.by(() => {
    const q = query.trim().toLocaleLowerCase();
    return (choice ? (active?.events ?? []) : recent)
      .filter(
        (event) =>
          (!sensitive || event.sensitive) &&
          (!q ||
            [event.file, event.agent, event.reason].some(
              (value) => typeof value === 'string' && value.toLocaleLowerCase().includes(q),
            )),
      )
      .sort((a, b) => b.timestamp - a.timestamp);
  });
  function restartList() {
    limit = 20;
    log.scrollTop = 0;
  }
  function reset() {
    choice = '';
    sensitive = false;
    query = '';
    restartList();
    search.focus({ preventScroll: true });
  }
</script>

<svelte:window bind:innerWidth={viewportWidth} />

<section class="desk" aria-label={$t('Activity')}>
  <div class="streams">
    <div class="desk-head">
      <h2>{$t('Activity')}</h2>
      <div class="switcher" role="group" aria-label={$t('Activity') + ' · ' + $t('Chart period')}>
        {#each [1, 5, 15] as duration (duration)}
          <button
            aria-pressed={duration === minutes}
            onclick={() => {
              minutes = duration;
              restartList();
            }}>{$t(duration + ' min')}</button
          >
        {/each}
      </div>
    </div>
    <div class="lane labels">
      <span>{$t('Agents')}</span>
      <div class="axis">
        {#each [1, 0.5, 0] as part (part)}<time
            >{activityTimeLabel(now - part * minutes * 60000, true)}</time
          >{/each}
      </div>
      <span>{$t('Events')}</span><span>{$t('Risk')}</span>
    </div>
    <div class="streams-list">
      {#each lanes as lane (lane.group.key)}
        {@const group = lane.group}
        <button
          class="lane agent-lane"
          aria-label={group.name +
            ' · ' +
            $t('Events') +
            ' ' +
            (lane.reliable ? lane.events.length : '—') +
            ' · ' +
            $t('Risk') +
            ' ' +
            (lane.reliable ? group.risk : '—')}
          aria-pressed={choice === group.key}
          onclick={() => {
            choice = choice === group.key ? '' : group.key;
            restartList();
          }}
        >
          <span class="product"
            ><AgentLogo id={group.key} name={group.name} size={23} /><strong>{group.name}</strong
            ></span
          >
          <span class="trace" style:--bins={binCount} aria-hidden="true">
            {#each lane.bins as bin, i (i)}
              <i
                title={activityTimeLabel(bin.start, true) +
                  ' – ' +
                  activityTimeLabel(bin.end, true) +
                  ' · ' +
                  $t('Events') +
                  ' ' +
                  bin.events.length}
                class:marked={bin.events.some((e) => e.sensitive)}
                class:filled={bin.events.length > 0}
                style:height={bin.events.length
                  ? 8 + (16 * bin.events.length) / peak + 'px'
                  : '3px'}
              ></i>
            {/each}
          </span>
          <span>{lane.reliable ? lane.events.length : '—'}</span>
          <b class={lane.reliable ? riskBand(group.risk) : ''}>{lane.reliable ? group.risk : '—'}</b
          >
        </button>
      {:else}
        <p class="empty">
          {$t(
            !telemetry.ready
              ? 'Waiting for observed agents'
              : telemetry.stale
                ? 'No agents in retained population.'
                : 'No observed agents.',
          )}
        </p>
      {/each}
    </div>
    <div class="key">
      <span>{$t(telemetry.stale ? 'Last snapshot' : 'File observations')}</span>
      <span>{$t('Sensitive events')}</span>
      {#if active && openAgent}
        <button class="text-button" onclick={() => active && openAgent?.(active.group.key)}
          >{$t('Open agent')}<Icon name="chevron" /></button
        >
      {/if}
    </div>
  </div>
  <div class="inbox">
    <div class="desk-head">
      <h2>
        {active?.group.name || choice || $t('Recent events')}
        <small
          >{choice && !active
            ? '—'
            : telemetry.ready || matches.length
              ? matches.length
              : '—'}</small
        >
      </h2>
      <button class="text-button" onclick={() => navigate?.('events')}
        >{$t('All events')}<Icon name="chevron" /></button
      >
    </div>
    <div class="tools">
      <label
        ><Icon name="search" /><input
          type="search"
          bind:this={search}
          bind:value={query}
          aria-keyshortcuts="Control+F Meta+F"
          oninput={restartList}
          onkeydown={(event) => {
            if (event.key === 'Escape' && !event.isComposing && query) {
              event.preventDefault();
              query = '';
              restartList();
            }
          }}
          aria-label={$t('Recent events') + ' · ' + $t('Search')}
          placeholder={$t('Search')}
        /></label
      >
      <button
        class="sensitive"
        title={$t('Sensitive events')}
        aria-pressed={sensitive}
        onclick={() => {
          sensitive = !sensitive;
          restartList();
        }}>{$t('Sensitive')}</button
      >
      <button
        disabled={!choice && !sensitive && !query}
        class="clear"
        aria-label={$t('Reset filters')}
        title={$t('Reset filters')}
        onclick={reset}><Icon name="refresh" /></button
      >
    </div>
    <div class="log" bind:this={log}>
      {#each matches.slice(0, limit) as event (event)}
        {@const row = event as unknown as RecordData}
        {@const info = describeObservation(row)}
        <button
          class="entry"
          title={[info.path, $t(event.action), $t(info.hint)].filter(Boolean).join(' · ')}
          onclick={() => inspect('File observations', row)}
        >
          <ResourceIcon {row} compact />
          <span
            ><strong>{info.resource}</strong><small
              >{info.actor || $t('Actor not recorded')} · {$t(info.hint || event.action)}</small
            ></span
          >
          {#if event.sensitive}<span class="signal" role="img" aria-label={$t('Sensitive events')}
              ><Icon name="fileAlert" /></span
            >{/if}
          <time>{activityTimeLabel(event.timestamp, true)}</time>
          <Icon name="chevron" />
        </button>
      {:else}
        <p class="empty">
          {$t(
            choice && !active
              ? 'Not currently observed'
              : !telemetry.ready
                ? 'Waiting for reliable agent observations.'
                : 'No matching observations',
          )}
        </p>
      {/each}
      {#if matches.length > limit}
        <button class="text-button more" onclick={() => (limit += 20)}
          >{$t('Show more entries')}</button
        >
      {/if}
    </div>
  </div>
</section>

<style>
  .more {
    margin: 8px auto;
    padding: 8px;
  }
  .desk {
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(320px, 1fr);
    gap: 16px;
    margin-bottom: 16px;
    font-size: calc(13px * var(--ui-scale));
    font-variant-numeric: tabular-nums;
  }
  .streams,
  .inbox {
    min-width: 0;
    border-radius: var(--surface-radius);
    border: 1px solid var(--border);
    background: var(--panel);
    padding: 0 16px 10px;
  }
  .desk-head,
  .tools,
  .key,
  .switcher,
  .product,
  .axis,
  .text-button,
  .entry,
  .tools label {
    display: flex;
    align-items: center;
    gap: 9px;
    min-width: 0;
  }
  .desk-head {
    justify-content: space-between;
    min-height: 56px;
    gap: 6px;
    flex-wrap: wrap;
    padding-block: 6px;
  }
  h2 {
    font-size: calc(16px * var(--ui-scale));
    letter-spacing: -0.02em;
    overflow-wrap: anywhere;
  }
  h2 small {
    color: var(--faint);
    margin-left: 5px;
  }
  .switcher {
    background: var(--bg);
    border-radius: 7px;
    padding: 3px;
    gap: 2px;
  }
  button {
    background: none;
    border: 0;
    color: var(--ink);
    font: inherit;
    cursor: pointer;
  }
  .switcher button,
  .tools button {
    font-size: calc(12px * var(--ui-scale));
    padding: 5px 10px;
    color: var(--muted);
    border-radius: 5px;
  }
  .switcher button[aria-pressed='true'] {
    background: var(--selection);
    color: var(--ink);
  }
  button:hover {
    background: var(--hover);
  }
  .streams-list,
  .log {
    overflow: auto;
    scrollbar-width: thin;
    max-height: calc(238px * var(--ui-scale));
  }
  .lane {
    display: grid;
    grid-template-columns: minmax(112px, 1fr) minmax(80px, 2fr) minmax(54px, 0.45fr) minmax(
        40px,
        0.34fr
      );
    align-items: center;
    gap: 10px;
    width: 100%;
    text-align: right;
    padding: 0 6px;
  }
  .labels {
    color: var(--faint);
    min-height: 34px;
    font-size: calc(11px * var(--ui-scale));
    overflow-wrap: anywhere;
  }
  .labels span:first-child {
    text-align: left;
  }
  .axis {
    justify-content: space-between;
  }
  .agent-lane {
    min-height: calc(55px * var(--ui-scale));
    border-top: 1px solid var(--border);
  }
  .agent-lane[aria-pressed='true'] {
    background: var(--accent-bg);
    box-shadow: inset 3px 0 var(--accent);
  }
  .agent-lane b {
    color: var(--muted);
    border-radius: 5px;
    padding: 3px 6px;
    min-width: 30px;
    text-align: center;
    justify-self: end;
  }
  .agent-lane .low {
    color: var(--green);
    background: var(--green-bg);
  }
  .agent-lane .medium {
    background: var(--amber-bg);
    color: var(--amber);
  }
  .agent-lane .high {
    background: var(--red-bg);
    color: var(--red);
  }
  .product {
    text-align: left;
    overflow-wrap: anywhere;
  }
  .trace {
    display: grid;
    grid-template-columns: repeat(var(--bins), 1fr);
    gap: clamp(1px, 0.18vw, 4px);
    align-items: center;
    min-width: 0;
  }
  .trace i {
    border-radius: 3px;
    background: var(--strong-border);
  }
  .trace .filled,
  .key span:before {
    background: var(--desk-mark);
  }
  .trace .marked,
  .key span:nth-child(2):before {
    background: var(--amber);
  }
  .key {
    gap: 16px;
    min-height: 38px;
    border-top: 1px solid var(--border);
    flex-wrap: wrap;
    padding: 8px 4px 0;
    color: var(--muted);
    font-size: calc(11px * var(--ui-scale));
  }
  .key span:before {
    content: '';
    display: inline-block;
    width: 8px;
    height: 8px;
    margin-right: 6px;
    border-radius: 2px;
  }
  .text-button {
    color: var(--accent);
    font-size: calc(12px * var(--ui-scale));
    gap: 4px;
    margin-left: auto;
  }
  .tools {
    margin-bottom: 8px;
    display: grid;
    gap: 6px;
    grid-template-columns: minmax(0, 1fr) fit-content(48%) 32px;
  }
  .tools .clear {
    display: grid;
    padding: 0;
    place-items: center;
  }
  .tools .clear:disabled {
    cursor: default;
    opacity: 0.42;
  }
  .tools label {
    position: relative;
    color: var(--faint);
  }
  .tools label :global(.icon) {
    pointer-events: none;
    position: absolute;
    left: 10px;
  }
  .desk .tools input[type='search'] {
    width: 100%;
    min-width: 0;
    padding: 5px 8px 5px 32px;
    min-height: 32px;
    border-radius: 6px;
    border: 1px solid var(--strong-border);
    background: var(--bg);
    font-size: calc(12px * var(--ui-scale));
  }
  .tools button {
    min-height: 32px;
    border: 1px solid var(--strong-border);
  }
  .tools .sensitive {
    overflow-wrap: anywhere;
  }
  .tools .sensitive::before {
    display: inline-block;
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 2px;
    margin-right: 6px;
    background: var(--amber);
  }
  .tools .sensitive[aria-pressed='true'] {
    color: var(--amber);
    background: var(--amber-bg);
    border-color: var(--amber);
  }
  .inbox .log {
    max-height: calc(266px * var(--ui-scale));
  }
  .entry {
    width: 100%;
    border-bottom: 1px solid var(--border);
    padding: 8px 4px;
    text-align: left;
    min-height: calc(52px * var(--ui-scale));
  }
  .entry > span:not(.signal) {
    grid-template-columns: minmax(0, 1fr);
    display: grid;
    gap: 2px;
    min-width: 0;
    flex: 1;
  }
  .entry strong,
  .entry small {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .entry time,
  .entry small,
  .entry :global(.icon) {
    color: var(--faint);
    font-size: calc(11px * var(--ui-scale));
  }
  .entry .signal :global(.icon) {
    width: 16px;
    height: 16px;
    color: var(--amber);
  }
  .signal {
    display: grid;
    place-items: center;
    height: 20px;
    color: var(--amber);
    background: var(--amber-bg);
    border-radius: 5px;
    width: 20px;
    flex-shrink: 0;
  }
  .empty {
    min-height: 100px;
    color: var(--muted);
    padding: 30px 10px;
    text-align: center;
  }
  .entry:focus-visible,
  .agent-lane:focus-visible {
    outline-offset: -3px;
  }
  @media (min-width: 900px) and (max-width: 1160px) {
    .desk {
      grid-template-columns: minmax(0, 1.25fr) minmax(304px, 1fr);
    }
    .lane {
      grid-template-columns: minmax(96px, 1fr) minmax(80px, 1.1fr) 50px 40px;
      gap: 5px;
      padding: 0 2px;
    }
    .trace {
      gap: 1px;
    }
    .product {
      gap: 5px;
    }
    .key {
      gap: 8px;
    }
    .streams,
    .inbox {
      padding: 0 10px 8px;
    }
    .tools button,
    .switcher button {
      padding-inline: 6px;
    }
    .entry {
      gap: 6px;
    }
  }
  @media (max-height: 700px) {
    .desk-head {
      min-height: 46px;
    }
    .agent-lane,
    .entry {
      min-height: 44px;
    }
    .inbox .log {
      max-height: 222px;
    }
    .streams-list {
      max-height: 208px;
    }
    .labels {
      min-height: 30px;
    }
  }
  @media (max-width: 899px) {
    .desk {
      grid-template-columns: minmax(0, 1fr);
    }
    .agent-lane {
      min-height: 44px;
    }
  }
  @media (max-width: 1250px) {
    .axis time:nth-child(2) {
      display: none;
    }
  }
  @media (max-width: 650px) {
    .lane {
      grid-template-columns: 1fr 56px 42px;
    }
    .trace,
    .axis {
      display: none;
    }
  }
</style>
