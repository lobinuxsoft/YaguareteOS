import type { Translations } from './types';

const en: Translations = {
  meta: {
    pageTitle: 'YaguareteOS — Linux for gaming and development',
    ogTitle: 'YaguareteOS — Linux for gaming and development',
    description:
      'YaguareteOS is an Argentine Linux distribution with KDE Plasma, for handhelds, desktops and laptops. One image, with what you need to play and code already installed, and a way back if an update fails.',
  },
  hero: {
    titlePrefix: 'Yaguarete',
    titleSuffix: 'OS',
    subTitle:
      'Linux for gaming and development, on your handheld and on your PC. What you need is already installed, and if an update goes wrong, you go back to the previous one.',
    badge: 'ISO available',
    primaryBtn: 'Download the ISO',
    secondaryBtn: "See what's included",
    facts: [
      { label: 'Desktop', value: 'KDE Plasma 6' },
      { label: 'Base', value: 'Fedora 45, atomic' },
      { label: 'Graphics', value: 'AMD, Intel and NVIDIA' },
      { label: 'Price', value: 'Free, AGPLv3' },
    ],
  },
  includes: {
    title: "What's included",
    subTitle: 'Ready from the first boot, no forum guides needed.',
    groups: [
      {
        title: 'Games',
        svg: 'rocket',
        items: [
          { name: 'Steam', detail: 'installed from the first-boot assistant' },
          { name: 'Epic Games Launcher', detail: 'installed from Discover' },
          { name: 'Gamemode', detail: 'gamescope and Steam in full screen' },
          {
            name: 'HHD',
            detail: "the handheld's controller, power (TDP) and lights",
          },
          { name: 'MangoHud', detail: 'FPS, temperatures and power on screen' },
        ],
      },
      {
        title: 'Desktop',
        svg: 'dashboard',
        items: [
          { name: 'Firefox', detail: 'web browser' },
          {
            name: 'Dolphin, Ark and Filelight',
            detail: 'files, archives and disk usage',
          },
          {
            name: 'Okular, Gwenview and Kate',
            detail: 'documents, images and text',
          },
          { name: 'Discover', detail: 'app store, with Flathub' },
          { name: 'KDE Connect', detail: 'link with your phone' },
        ],
      },
      {
        title: 'Development',
        svg: 'tools',
        items: [
          { name: 'VS Code', detail: 'editor' },
          {
            name: 'GCC, Python, Node.js and .NET 10',
            detail: 'to build and code',
          },
          {
            name: 'Git, Git LFS and Podman',
            detail: 'versions and containers',
          },
          {
            name: 'kitty and zsh',
            detail: 'terminal, with the FiraCode font',
          },
          {
            name: 'Spaces',
            detail: 'Arch, Fedora, Ubuntu or Kali packages in the terminal',
          },
        ],
      },
      {
        title: 'AI assistants',
        svg: 'sparks',
        note: 'Each service asks for its own account. The desktop apps download by themselves once you are online.',
        items: [
          { name: 'Claude', detail: 'desktop app and Claude Code' },
          {
            name: 'Qwen Code',
            detail: 'app and terminal; works with local models',
          },
          { name: 'Antigravity', detail: 'editor and terminal' },
          {
            name: 'ArtCraft Launcher',
            detail: 'art, audio and 3D programs an agent can use',
          },
        ],
      },
      {
        title: 'Made by us',
        svg: 'puzzle',
        items: [
          {
            name: 'Ñandutí',
            detail: 'animated shader wallpapers, inspired by Shadertoy',
            url: 'https://github.com/lobinuxsoft/nanduti',
          },
          {
            name: 'Yryvu',
            detail: 'Git client',
            url: 'https://github.com/lobinuxsoft/yryvu',
          },
          {
            name: 'Tatu',
            detail: 'sorts your Steam backlog',
            url: 'https://github.com/lobinuxsoft/tatu',
          },
          {
            name: 'Video memory',
            detail:
              "how much RAM the integrated GPU takes, from the handheld's panel",
          },
          {
            name: 'Gamemode display',
            detail: 'choose which screen it opens on',
          },
        ],
      },
      {
        title: 'One command away',
        svg: 'arrowRight',
        note: 'Set up with ujust, for example: ujust yaguarete-setup-shell.',
        items: [
          {
            name: 'Ready-made terminal',
            detail: 'zsh, Powerlevel10k and kitty already set up',
          },
          {
            name: 'Local AI',
            detail: 'a model on your own machine, for VS Code',
          },
        ],
      },
    ],
  },
  specs: {
    title: 'Specs',
    subTitle: 'What stable version {image} ships.',
    isoNote:
      'The ISO is {iso}, with some versions older than these. Opening "Update System" takes you to {image}.',
    groups: [
      {
        title: 'Requirements',
        svg: 'checkCircle',
        rows: [
          { label: 'Processor', value: '64-bit AMD or Intel (x86_64)' },
          { label: 'Boot', value: 'UEFI, with Secure Boot turned off' },
          {
            label: 'Graphics',
            value: 'AMD, Intel, or NVIDIA from GTX 16 and RTX 20',
          },
          { label: 'RAM and disk', value: '4 GB and 40 GB, per Fedora' },
          { label: 'USB drive', value: 'Larger than the ISO ({isoSize})' },
        ],
        note: "The 4 GB and 40 GB are the general recommendation of Fedora, our base. We haven't measured a minimum of our own yet, and games ask for more.",
        link: {
          name: "Fedora's recommendation",
          url: 'https://fedoraproject.org/kde/download/',
        },
      },
      {
        title: 'System',
        svg: 'frame',
        rows: [
          { label: 'Base', value: 'Fedora {fedora}, atomic' },
          { label: 'Kernel', value: 'Linux {kernel}' },
          { label: 'Image', value: 'bootc {bootc}, read-only' },
          { label: 'systemd', value: '{systemd}' },
          { label: 'Disk', value: 'Btrfs, compressed with zstd' },
          { label: 'Extra memory', value: 'zram, up to 16 GB' },
        ],
      },
      {
        title: 'Graphics and games',
        svg: 'rocket',
        rows: [
          { label: 'AMD and Intel', value: 'Mesa {mesa}' },
          { label: 'NVIDIA', value: 'Driver {nvidia}' },
          { label: 'gamescope', value: '{gamescope}' },
          { label: 'MangoHud', value: '{mangohud}' },
          { label: 'HHD', value: '{hhd}' },
        ],
      },
      {
        title: 'Desktop',
        svg: 'dashboard',
        rows: [
          { label: 'KDE Plasma', value: '{plasma}, on Wayland' },
          { label: 'Qt', value: '{qt}' },
          { label: 'KDE Frameworks', value: '{frameworks}' },
          { label: 'Sound', value: 'PipeWire {pipewire}' },
          { label: 'Firefox', value: '{firefox}' },
        ],
      },
      {
        title: 'Development',
        svg: 'tools',
        rows: [
          { label: 'GCC', value: '{gcc}' },
          { label: 'Python', value: '{python}' },
          { label: 'Node.js', value: '{node}' },
          { label: '.NET SDK', value: '{dotnet}' },
          { label: 'Podman', value: '{podman}' },
          { label: 'Git', value: '{git}' },
        ],
      },
      {
        title: 'Handhelds',
        svg: 'puzzle',
        rows: [
          { label: 'Lenovo', value: 'Legion Go, Go S and Go 2' },
          { label: 'ASUS', value: 'ROG Ally and Xbox Ally' },
          { label: 'OneXPlayer', value: 'F1, X1, G1, 2 and Mini' },
          { label: 'GPD', value: 'Win 4, Win Mini and Win Max 2' },
          { label: 'MSI', value: 'Claw' },
          { label: 'AYANEO', value: '3, 2, Air, Kun, Slide and more' },
        ],
        note: "These are the devices HHD, the controller software, handles. We haven't tried them all, and some lack the gyro, the lights or power control.",
        link: {
          name: 'Full list from HHD',
          url: 'https://github.com/hhd-dev/hhd#readme',
        },
      },
    ],
  },
  stack: {
    title: 'Hard to break',
    subTitle:
      'The system is one complete image that is swapped as a whole. No update is ever left half installed.',
    features: [
      {
        heading: 'A way back',
        content:
          'The previous version stays on the disk. If something fails, open "Roll Back System" and reboot.',
        svg: 'frame',
      },
      {
        heading: 'You choose when',
        content:
          '"Update System" updates the system and the Flatpak apps, and asks before rebooting.',
        svg: 'house',
      },
      {
        heading: 'Signed image',
        content:
          'Every stable version is signed with our key, and installed systems check it before updating.',
        svg: 'verified',
      },
      {
        heading: 'Three sessions',
        content:
          'Plasma desktop, Plasma Mobile for touch screens, and Gamemode. Pick one on the login screen.',
        svg: 'groups',
      },
    ],
  },
  audience: {
    title: "Who it's for",
    cards: [
      {
        title: 'If you play',
        intro: 'On a handheld or plugged into the TV.',
        points: [
          'Controller, power and lights are adjusted without leaving the game',
          'Video memory is changed from the panel, no trip to the BIOS',
          "It's the same image as on the desktop: plug in a monitor and you have a PC",
        ],
        note: 'To be honest: many Windows games run with Proton, but some with anti-cheat do not. Check ProtonDB before you move.',
      },
      {
        title: 'If you code or create',
        intro: 'With the tools in place and the base system untouched.',
        points: [
          'Compilers, containers and an editor from day one',
          'Packages from other distributions go in Spaces, away from the system',
          'Claude Code works on your real system, with your terminal and your tools',
        ],
        note: 'To be honest: the system is read-only and dnf is not used. Apps come from Flatpak, and tools from Spaces or containers.',
      },
    ],
  },
  download: {
    title: 'Download',
    subTitle:
      'One ISO for handhelds, desktops, laptops and living-room PCs. No variants to choose from.',
    versionLabel: 'Version',
    sizeLabel: 'Size',
    dateLabel: 'Date',
    archLabel: 'Machine',
    button: 'Download the ISO',
    releases: "See what's new in each version",
    updateNote:
      'The ISO is not rebuilt for every version. After installing, open "Update System" to get the latest one.',
    steps: [
      {
        title: 'Check the download',
        content:
          'The result has to match the SHA-256 above. On Windows, use Get-FileHash in PowerShell.',
        code: 'sha256sum yaguareteos-*.iso',
      },
      {
        title: 'Write it to a USB drive',
        content:
          'With Fedora Media Writer or balenaEtcher, on Windows or Linux. Everything on the drive is erased.',
      },
      {
        title: 'Boot and install',
        content:
          'Turn the machine on with the drive plugged in and pick it in the boot menu, with Secure Boot turned off in the BIOS. Back up your files before installing.',
      },
    ],
    rebaseTitle: 'Already on a bootc system?',
    rebaseText:
      'Switch images without reinstalling, then reboot. The previous system is kept so you can go back.',
    keyLink: 'Public signing key',
  },
  faq: {
    title: 'Frequently asked questions',
    subTitle: 'What to know before installing.',
    items: [
      {
        question: 'Do my Windows programs work?',
        answer:
          "They don't install as they are. Many games run in Steam with Proton, and several programs have a Linux version or an alternative in Discover. Check the ones you can't give up before you move.",
      },
      {
        question: 'Do I need another version for NVIDIA?',
        answer:
          "No. It's a single image and the NVIDIA driver is already included. It covers GTX 16, RTX 20 and newer cards. NVIDIA left GTX 10 and older cards out of this driver.",
      },
      {
        question: 'What is the video memory setting?',
        answer:
          'On machines with integrated AMD graphics, the GPU uses part of the RAM. If the firmware allows it, you choose how much from the HHD panel and the system reboots to apply it. Only the sizes the firmware itself offers are shown.',
      },
      {
        question: 'How do I install programs if the system is read-only?',
        answer:
          'Apps come from Discover, which uses Flatpak. Terminal tools come from Spaces: type arch, fedora, ubuntu or kali and use the packages of that distribution.',
      },
      {
        question: 'How is it different from Anatase?',
        answer:
          'YaguareteOS is a fork of Anatase and uses its build system. We add our own apps, the HHD plugins for video memory and display, the development and AI tools, and an Argentine identity. We publish and sign our own images.',
      },
      {
        question: 'Which channels are there?',
        answer:
          'Two. :stable is the one installed systems follow. :test gets every change first and is for people who want to try things and report back.',
      },
    ],
  },
};

export default en;
