export function useRouter() {
  return {
    push(href: string) { navigate(href, false); },
    replace(href: string) { navigate(href, true); },
    back() { window.history.back(); },
    refresh() { window.location.reload(); },
  };
}

function navigate(href: string, replace: boolean) {
  const url = new URL(href, window.location.href);
  const hash = `#${url.pathname}${url.search}`;
  if (replace) {
    window.history.replaceState(null, "", hash);
    // replaceState does not emit hashchange, so notify the static shell once.
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    return;
  }
  // Assigning location.hash emits hashchange itself. A manual event here would
  // make shared route effects run twice in the packaged Demo.
  window.location.hash = hash;
}

export function useSearchParams(): URLSearchParams {
  const raw = window.location.hash.slice(1);
  const query = raw.includes("?") ? raw.slice(raw.indexOf("?") + 1) : "";
  return new URLSearchParams(query);
}

export function usePathname(): string {
  return window.location.hash.slice(1).split("?")[0] || "/";
}
