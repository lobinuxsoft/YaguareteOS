// Resolved by pages.yml from the newest stable release with a published ISO.
// The fallback only serves local builds and a failed lookup. The three values
// go together: a size or checksum from another ISO would be worse than none.
const fallback = {
  url: 'https://archive.org/download/yaguareteos-stable-20261126/yaguareteos-20261126-x86_64.iso',
  bytes: 7533090816,
  sha256: '7002c07abb1b6e6c4ea4aac8b7f13a96686a5a74c8dead280b0eff7ddc54d151',
};

const resolved = import.meta.env.PUBLIC_ISO_URL
  ? {
      url: String(import.meta.env.PUBLIC_ISO_URL),
      bytes: Number(import.meta.env.PUBLIC_ISO_BYTES) || 0,
      sha256: String(import.meta.env.PUBLIC_ISO_SHA256 ?? ''),
    }
  : fallback;

export const iso = {
  ...resolved,
  file: resolved.url.split('/').pop() ?? '',
  version: resolved.url.match(/yaguareteos-(\d{8}(?:-\d+)?)-/)?.[1] ?? '',
};

/** "7,5 GB" / "7.5 GB", empty when the size is unknown. */
export const isoSize = (locale: string): string =>
  iso.bytes
    ? `${(iso.bytes / 1e9).toLocaleString(locale, { maximumFractionDigits: 1 })} GB`
    : '';

/** Release date from the version, in the page's language. */
export const isoDate = (locale: string): string => {
  const m = iso.version.match(/^(\d{4})(\d{2})(\d{2})/);
  return m
    ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).toLocaleDateString(locale, {
        dateStyle: 'long',
        timeZone: 'UTC',
      })
    : '';
};
