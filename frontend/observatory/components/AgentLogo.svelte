<script lang="ts">
  import { logo, invertOnDark } from '../runtime/artwork';
  import Icon from './Icon.svelte';
  let { id = '', name = '', size = 24 }: { id?: string; name?: string; size?: number } = $props();
  let failed = $state<string | null>(null);
  const key = (value: string) => value.trim().toLowerCase().replace(/\s+/g, '-');
  const initials = $derived(
    (name || id)
      .match(/[\p{L}\p{N}]+/gu)
      ?.slice(0, 2)
      .map((word) => Array.from(word)[0])
      .join('')
      .toUpperCase(),
  );
  let src = $derived(logo(key(id)) ?? logo(key(name)));
  let cursor = $derived(src?.endsWith('/cursor.png'));
  function unavailable() {
    failed = src;
  }
</script>

<span
  aria-hidden="true"
  class="agent-mark"
  class:codex={src?.endsWith('/codex.png')}
  style={`--logo-size:${size}px`}
  >{#if cursor && src !== failed}<img
      class="logo-dark"
      onerror={unavailable}
      src="assets/agents/cursor-dark.svg"
      alt=""
      width={size}
      height={size}
    /><img
      class="logo-light"
      onerror={unavailable}
      src="assets/agents/cursor-light.svg"
      alt=""
      width={size}
      height={size}
    />{:else if src && src !== failed}<img
      onerror={unavailable}
      {src}
      class:invert-dark={invertOnDark(src)}
      alt=""
      width={size}
      height={size}
    />{:else if initials}<span class="initials">{initials}</span>{:else}<Icon
      name="agents"
    />{/if}</span
>

<style>
  :global(:root[data-theme^='dark']) .invert-dark {
    filter: invert(1);
  }
  .agent-mark {
    display: inline-flex;
    flex-shrink: 0;
    width: calc(var(--logo-size) * var(--ui-scale));
    height: calc(var(--logo-size) * var(--ui-scale));
    align-items: center;
    justify-content: center;
  }
  .initials {
    width: 100%;
    height: 100%;
    display: grid;
    place-items: center;
    border-radius: 28%;
    background: var(--accent-bg);
    color: var(--accent);
    font-size: calc(var(--logo-size) * var(--ui-scale) * 0.48);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1;
  }
  .codex img {
    transform: translate(-4%, -4%) scale(1.06);
  }
  img {
    object-fit: contain;
    max-width: 100%;
    max-height: 100%;
  }
</style>
