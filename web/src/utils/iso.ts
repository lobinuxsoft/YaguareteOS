// Resolved by pages.yml from the newest stable release with a published ISO.
// The fallback only serves local builds and a failed lookup.
const fallbackIsoUrl =
  'https://archive.org/download/yaguareteos-stable-20261019/yaguareteos-20261019-x86_64.iso';

export const isoUrl: string = import.meta.env.PUBLIC_ISO_URL || fallbackIsoUrl;
