// Versions shown in the specs section. They come from the published :stable
// image itself: ludos writes the version of every package into the manifest,
// which anyone can read. The site is rebuilt after each promotion (pages.yml),
// so nobody has to edit these numbers.
//
// The fallback is a real release, version included, so a failed lookup shows
// older numbers but never wrong ones.
const REGISTRY = 'https://ghcr.io';
const IMAGE = 'lobinuxsoft/yaguareteos';
const IDLE_MS = 60_000;

const fallback = {
  image: '20261225',
  packages: {
    'fedora-release': '45-14',
    'kernel-core': '7.3.9-an01.fc45',
    systemd: '262.2-1.fc45',
    bootc: '1.17.5-1.fc45.ludos',
    'plasma-desktop': '6.8.4-2.fc45',
    'qt6-qtbase': '6.12.1-1.fc45',
    'kf6-kcoreaddons': '6.33.0-2.fc45',
    pipewire: '1.6.12-1.fc45',
    firefox: '162.0.2-1.fc45',
    'mesa-vulkan-drivers': '26.3.1-1.fc45.ludos',
    'nvidia-driver': '620.85.02-1.fc45.ludos',
    gamescope: 'an0.12-1.fc45.ludos',
    mangohud: '0.8.4-1.fc45.ludos',
    hhd: '4.1.12+git.173.g960ebb2ee45d-1.fc45.ludos',
    gcc: '16.2.1-3.fc45',
    python3: '3.15.3-1.fc45',
    nodejs: '22.23.4-5.fc45',
    'dotnet-sdk-10.0': '10.0.116-1.fc45',
    podman: '6.2.1-1.fc45',
    git: '2.98.0-1.fc45',
  } as Record<string, string>,
};

/** Gives up only after a minute without an answer or without new data. */
const fetchJson = async (url: string, headers: Record<string, string> = {}) => {
  const abort = new AbortController();
  let timer = setTimeout(() => abort.abort(), IDLE_MS);
  try {
    const response = await fetch(url, { headers, signal: abort.signal });
    if (!response.ok || !response.body)
      throw new Error(`${url} answered ${response.status}`);
    const decoder = new TextDecoder();
    let text = '';
    for await (const chunk of response.body) {
      clearTimeout(timer);
      timer = setTimeout(() => abort.abort(), IDLE_MS);
      text += decoder.decode(chunk, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    clearTimeout(timer);
  }
};

const readStable = async (): Promise<typeof fallback> => {
  const { token } = await fetchJson(
    `${REGISTRY}/token?scope=repository:${IMAGE}:pull`
  );
  const manifest = await fetchJson(
    `${REGISTRY}/v2/${IMAGE}/manifests/stable`,
    {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.oci.image.manifest.v1+json',
    }
  );
  const { packages } = JSON.parse(
    manifest.annotations['org.anatase.ludos.info']
  );
  const image = manifest.annotations['org.opencontainers.image.version'];
  if (!image || !packages?.['kernel-core'])
    throw new Error('the :stable manifest has no version or package list');
  return { image, packages };
};

const stable = await readStable().catch(error => {
  // `::warning::` makes it stand out in the Actions run.
  console.warn(`::warning::specs: ${error}; showing ${fallback.image}`);
  return fallback;
});

export const stableVersion = stable.image;

/** "7.3.9-an01.fc45" -> "7.3.9", cut to `parts` numbers when given. */
const version = (name: string, parts?: number): string => {
  const upstream = stable.packages[name]?.split('-')[0].split('+')[0] ?? '';
  return parts ? upstream.split('.').slice(0, parts).join('.') : upstream;
};

/**
 * Replaces the {placeholders} of a specs row. Empty when the image no longer
 * has that package, so the row is left out instead of showing a gap.
 */
export const fillSpec = (
  text: string,
  extra: Record<string, string> = {}
): string => {
  const values: Record<string, string> = {
    fedora: version('fedora-release'),
    kernel: version('kernel-core'),
    systemd: version('systemd', 1),
    bootc: version('bootc'),
    plasma: version('plasma-desktop'),
    qt: version('qt6-qtbase'),
    frameworks: version('kf6-kcoreaddons'),
    pipewire: version('pipewire'),
    firefox: version('firefox', 1),
    mesa: version('mesa-vulkan-drivers'),
    nvidia: version('nvidia-driver'),
    gamescope: version('gamescope'),
    mangohud: version('mangohud'),
    hhd: version('hhd'),
    gcc: version('gcc', 2),
    python: version('python3', 2),
    node: version('nodejs', 1),
    dotnet: version('dotnet-sdk-10.0'),
    podman: version('podman'),
    git: version('git'),
    image: stable.image,
    ...extra,
  };
  let complete = true;
  const filled = text.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (!(key in values)) throw new Error(`specs: unknown value {${key}}`);
    if (!values[key]) complete = false;
    return values[key];
  });
  if (!complete) console.warn(`::warning::specs: no data for "${text}"`);
  return complete ? filled : '';
};
