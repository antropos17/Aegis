<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { t } from '../runtime/i18n';
  import type { SensitiveAlert } from '../runtime/sensitive-alerts';
  import { alertBasename } from '../runtime/sensitive-alerts';
  import AgentLogo from './AgentLogo.svelte';
  import Icon from './Icon.svelte';

  let {
    items,
    evicted,
    journalStatus = 'ready',
    journalLoadError = false,
    journalLoading = false,
    reviewSaveError = false,
    onRetryJournal,
    reviewPending = false,
    onReview,
    onInspect,
    canOpenProcess,
    onOpenProcess,
    onClose,
  }: {
    items: SensitiveAlert[];
    evicted: number;
    journalStatus?: string;
    journalLoadError?: boolean;
    journalLoading?: boolean;
    reviewSaveError?: boolean;
    onRetryJournal?: () => Promise<void>;
    reviewPending?: boolean;
    onReview: (_id: string, _reviewed: boolean) => Promise<boolean>;
    onInspect?: (_item: SensitiveAlert) => void;
    canOpenProcess?: (_item: SensitiveAlert) => boolean;
    onOpenProcess?: (_item: SensitiveAlert) => void;
    onClose: () => void;
  } = $props();
  let filter = $state<'open' | 'all'>('open');
  let query = $state('');
  let search: HTMLInputElement;
  let heading: HTMLHeadingElement;
  let openFilterButton: HTMLButtonElement;
  let retryButton = $state<HTMLButtonElement>();
  let list: HTMLUListElement;
  const openCount = $derived(items.filter((item) => !item.reviewed).length);
  const visible = $derived.by(() => {
    const term = query.trim().toLocaleLowerCase();
    return items.filter(
      ({ reviewed, event }) =>
        (filter === 'all' || !reviewed) &&
        (!term ||
          [event.file, event.agent].some((value) => value?.toLocaleLowerCase().includes(term))),
    );
  });
  function selectFilter(value: 'open' | 'all') {
    filter = value;
    list.scrollTop = 0;
  }
  onMount(() => heading?.focus({ preventScroll: true }));

  function sourceLabel(item: SensitiveAlert): string {
    const { agent, attribution } = item.event;
    if (agent && attribution?.status === 'confirmed')
      return $t('Observed owner: {value0}', { value0: agent });
    if (agent && attribution?.status === 'inferred')
      return $t('Possible source: {value0}', { value0: agent });
    return $t('Source unverified');
  }

  async function review(item: SensitiveAlert): Promise<void> {
    const removedFromView = filter === 'open' && !item.reviewed;
    const index = visible.findIndex((row) => row.id === item.id);
    if (!(await onReview(item.id, !item.reviewed)) || !removedFromView) return;
    await tick();
    const buttons = list.querySelectorAll<HTMLButtonElement>('button[data-review-action]');
    (buttons[Math.min(index, buttons.length - 1)] ?? openFilterButton)?.focus();
  }

  async function retryJournal(): Promise<void> {
    if (journalLoading) return;
    const hadFocus = document.activeElement === retryButton;
    await onRetryJournal?.();
    await tick();
    if (hadFocus && !retryButton?.isConnected && document.activeElement === document.body)
      openFilterButton?.focus();
  }
</script>

<div
  class="alert-center panel"
  role="dialog"
  aria-modal="false"
  aria-label={$t('Sensitive activity review')}
  tabindex="-1"
  onkeydown={(event) => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (query) {
        query = '';
        list.scrollTop = 0;
        search.focus();
      } else onClose();
    }
  }}
>
  <header>
    <div>
      <h2 tabindex="-1" bind:this={heading}>
        <Icon name="bell" />{$t('Sensitive activity review')}
      </h2>
      <p>
        {$t(
          'Recent sensitive observations. Reviewing a row does not isolate a file or block access.',
        )}
      </p>
    </div>
    <button class="close" aria-label={$t('Close alert review')} onclick={onClose}
      ><Icon name="close" /></button
    >
  </header>
  {#if journalLoadError}
    <div class="retention" role="status">
      <p>{$t('Saved alert history could not be loaded. Live alerts remain available.')}</p>
      {#if onRetryJournal}<button
          class="review"
          bind:this={retryButton}
          aria-disabled={journalLoading}
          onclick={retryJournal}>{$t('Retry loading')}</button
        >{/if}
    </div>
  {/if}
  {#if journalStatus === 'corrupt'}
    <p class="retention">
      {$t('Saved alert history was unreadable; review states started fresh.')}
    </p>
  {/if}
  {#if reviewSaveError || journalStatus === 'write-error'}
    <p class="retention">{$t('Alert review could not be saved. Try again.')}</p>
  {/if}
  {#if evicted > 0}
    <p class="retention">
      {$t('{value0} older alerts left this window’s review list.', { value0: evicted })}
    </p>
  {/if}
  <div class="controls">
    <div class="filters" role="group" aria-label={$t('Alert filters')}>
      <button
        bind:this={openFilterButton}
        aria-pressed={filter === 'open'}
        onclick={() => selectFilter('open')}>{$t('Needs review')}</button
      >
      <button aria-pressed={filter === 'all'} onclick={() => selectFilter('all')}
        >{$t('All received')}</button
      >
    </div>
    <label class="search"
      ><Icon name="search" /><input
        type="search"
        bind:this={search}
        bind:value={query}
        oninput={() => (list.scrollTop = 0)}
        placeholder={$t('File or agent')}
        aria-label={$t('File or agent')}
      /></label
    >
  </div>
  <div class="counts" aria-live="polite">
    <strong>{$t('{value0} need review', { value0: openCount })}</strong>
    <span>{$t('{value0} retained alerts', { value0: items.length })}</span>
    {#if query.trim()}<span class="matches">{$t('Search')} · {visible.length}</span>{/if}
  </div>
  <ul bind:this={list}>
    {#each visible as item (item.id)}
      <li class:reviewed={item.reviewed}>
        <div class="record-head">
          <strong>{alertBasename(item.event.file)}</strong>
          <span class="status"
            >{item.reviewed
              ? item.savedReview
                ? $t('Reviewed')
                : $t('Reviewed this session')
              : $t('Needs review')}</span
          >
        </div>
        <p class="source">
          {#if item.event.agent && (item.event.attribution?.status === 'confirmed' || item.event.attribution?.status === 'inferred')}<AgentLogo
              name={item.event.agent}
              size={17}
            />{/if}
          {sourceLabel(item)}{item.event._demo === true ? ` · ${$t('Simulated data')}` : ''}
        </p>
        {#if item.live}<p class="path">{item.event.file}</p>{/if}
        {#if !item.live}<p class="details">
            {$t('Saved summary; full evidence is unavailable in this window.')}
          </p>{/if}
        <p class="details">
          {$t(
            item.event.action === 'holding'
              ? 'Handle present; read not established'
              : item.event.action,
          )}
          {#if Number.isFinite(item.event.timestamp)}
            · {new Date(item.event.timestamp).toLocaleString()}
          {/if}
          {#if item.event.reason}
            · {$t(item.event.reason)}{/if}
        </p>
        <div class="actions">
          {#if onInspect && item.live}
            <button class="review" onclick={() => onInspect(item)}
              ><Icon name="eye" />{$t('Open evidence')}</button
            >
          {/if}
          {#if onOpenProcess && canOpenProcess?.(item)}
            <button class="review" onclick={() => onOpenProcess(item)}
              ><Icon name="adjustments" />{$t('Open process controls')}</button
            >
          {/if}
          <button
            class="review"
            data-review-action
            disabled={reviewPending}
            onclick={() => review(item)}
            ><Icon name={item.reviewed ? 'undo' : 'check'} />{item.reviewed
              ? $t('Return to review')
              : $t('Mark reviewed')}</button
          >
        </div>
      </li>
    {:else}
      <li class="empty">
        <Icon name={query.trim() ? 'search' : items.length ? 'success' : 'bell'} />
        {query.trim()
          ? $t('No matching observations')
          : items.length
            ? $t('No alerts need review in this window.')
            : $t('No sensitive observations received yet.')}
      </li>
    {/each}
  </ul>
</div>

<style>
  .alert-center {
    position: fixed;
    z-index: 92;
    right: 20px;
    bottom: calc(var(--observatory-footer-height, 0px) + 12px);
    width: min(540px, calc(100vw - 32px));
    max-height: min(740px, calc(100dvh - var(--observatory-footer-height, 0px) - 64px));
    display: flex;
    flex-direction: column;
    overflow: auto;
    overscroll-behavior: contain;
    color: var(--ink);
    background: var(--panel);
    border: 1px solid var(--strong-border);
    border-radius: 14px;
    box-shadow:
      0 16px 48px #0003,
      0 2px 6px #0001;
    animation: open-alerts 190ms var(--ease-settle);
  }
  @keyframes open-alerts {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  header,
  .record-head,
  .actions,
  .filters,
  .controls,
  h2,
  .source,
  button,
  .search {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  header,
  .record-head {
    justify-content: space-between;
    align-items: flex-start;
  }
  header {
    padding: 16px 16px 10px;
    gap: 12px;
  }
  h2 {
    margin: 0;
    font-size: calc(17px * var(--ui-scale));
    line-height: 1.35;
    letter-spacing: -0.015em;
  }
  h2 :global(.icon) {
    width: 20px;
    height: 20px;
    color: var(--accent);
  }
  p,
  .status,
  .counts {
    margin: 0;
    font-size: calc(12px * var(--ui-scale));
    color: var(--muted);
    line-height: 1.45;
  }
  header p {
    margin-top: 5px;
  }
  button {
    border: 1px solid transparent;
    border-radius: 7px;
    background: transparent;
    color: var(--muted);
    padding: 5px 9px;
    gap: 6px;
    font: inherit;
    font-size: calc(12px * var(--ui-scale));
    min-height: 30px;
    cursor: pointer;
    justify-content: center;
    transition:
      background-color 130ms ease,
      color 130ms ease,
      border-color 130ms ease;
  }
  button:enabled:hover {
    color: var(--ink);
    background: var(--hover);
  }
  button:enabled:active {
    background: var(--selection);
  }
  button:focus-visible {
    outline: 2px solid var(--focus);
    outline-offset: 1px;
  }
  .close {
    width: 30px;
    flex-shrink: 0;
    padding: 0;
  }
  .retention {
    padding: 6px 16px;
    background: var(--amber-bg);
    color: var(--amber);
  }
  .controls {
    flex-wrap: wrap;
    justify-content: space-between;
    padding: 3px 16px 12px;
  }
  .filters {
    background: var(--bg);
    padding: 3px;
    border-radius: 9px;
    gap: 2px;
    flex-wrap: wrap;
  }
  .filters button[aria-pressed='true'] {
    background: var(--selection);
    color: var(--ink);
    font-weight: 600;
  }
  .search {
    position: relative;
    flex: 1 1 138px;
    color: var(--faint);
    min-width: 0;
  }
  .search :global(.icon) {
    position: absolute;
    left: 10px;
  }
  .alert-center input[type='search'] {
    min-width: 0;
    width: 100%;
    padding: 7px 8px 7px 32px;
    border: 1px solid var(--strong-border);
    border-radius: 8px;
    font: inherit;
    font-size: calc(12px * var(--ui-scale));
    color: var(--ink);
    background: var(--bg);
  }
  .counts {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    padding: 7px 16px;
    background: var(--raised);
    border-block: 1px solid var(--border);
    font-variant-numeric: tabular-nums;
  }
  .matches {
    margin-left: auto;
    color: var(--accent);
  }
  .counts strong {
    font-weight: 600;
    color: var(--ink);
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    overflow-y: auto;
    scrollbar-width: thin;
    min-height: 96px;
    overscroll-behavior: contain;
  }
  li {
    padding: 14px 16px;
    overflow-wrap: anywhere;
    font-size: calc(14px * var(--ui-scale));
  }
  li + li {
    border-top: 1px solid var(--border);
  }
  .record-head {
    align-items: baseline;
  }
  .status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: var(--amber);
    flex-shrink: 0;
    max-width: 50%;
  }
  .status:before {
    content: '';
    border-radius: 50%;
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    background: currentColor;
  }
  .reviewed .status {
    color: var(--green);
  }
  .source {
    margin-block: 5px;
    color: var(--ink);
    gap: 6px;
  }
  .path {
    font-family: var(--mono);
    margin-bottom: 3px;
  }
  .details {
    font-variant-numeric: tabular-nums;
  }
  .actions {
    flex-wrap: wrap;
    margin-top: 10px;
    gap: 4px;
  }
  .actions button {
    border-color: var(--border);
    color: var(--ink);
  }
  .actions [data-review-action] {
    background: var(--accent-bg);
    color: var(--accent);
    margin-left: auto;
    border-color: transparent;
  }
  .actions [data-review-action]:enabled:hover {
    background: var(--selection);
    color: var(--accent);
    border-color: var(--accent);
  }
  .actions [data-review-action]:disabled {
    opacity: 0.65;
    cursor: wait;
  }
  .empty {
    display: grid;
    place-items: center;
    text-align: center;
    color: var(--muted);
    gap: 10px;
    padding: 24px 16px;
  }
  .empty :global(.icon) {
    color: var(--faint);
    width: 26px;
    height: 26px;
  }
  @media (max-width: 620px) {
    .alert-center {
      right: 10px;
      width: calc(100vw - 20px);
    }
    .actions [data-review-action] {
      margin-left: 0;
    }
  }
</style>
