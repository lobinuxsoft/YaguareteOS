import type { Translations } from './types';

const es: Translations = {
  meta: {
    pageTitle: 'YaguareteOS — Linux para jugar y desarrollar',
    ogTitle: 'YaguareteOS — Linux para jugar y desarrollar',
    description:
      'YaguareteOS es una distribución Linux argentina con KDE Plasma, para consolas portátiles, PC y notebooks. Una sola imagen, con lo necesario para jugar y programar ya instalado, y vuelta atrás si una actualización falla.',
  },
  hero: {
    titlePrefix: 'Yaguarete',
    titleSuffix: 'OS',
    subTitle:
      'Linux para jugar y desarrollar, en la consola portátil y en la PC. Viene con lo necesario ya instalado, y si una actualización sale mal, volvés a la anterior.',
    badge: 'ISO disponible',
    primaryBtn: 'Descargar la ISO',
    secondaryBtn: 'Ver qué incluye',
    facts: [
      { label: 'Escritorio', value: 'KDE Plasma 6' },
      { label: 'Base', value: 'Fedora 45 atómica' },
      { label: 'Placas de video', value: 'AMD, Intel y NVIDIA' },
      { label: 'Precio', value: 'Gratis, AGPLv3' },
    ],
  },
  includes: {
    title: 'Qué viene incluido',
    subTitle: 'Listo desde el primer arranque, sin seguir guías de foro.',
    groups: [
      {
        title: 'Juegos',
        svg: 'rocket',
        items: [
          { name: 'Steam', detail: 'se instala desde el asistente inicial' },
          {
            name: 'Epic Games Launcher',
            detail: 'se instala desde Discover',
          },
          {
            name: 'Modo juego',
            detail: 'gamescope y Steam a pantalla completa',
          },
          { name: 'HHD', detail: 'mando, consumo (TDP) y luces de la consola' },
          {
            name: 'MangoHud',
            detail: 'FPS, temperaturas y consumo en pantalla',
          },
        ],
      },
      {
        title: 'Escritorio',
        svg: 'dashboard',
        items: [
          { name: 'Firefox', detail: 'navegador' },
          {
            name: 'Dolphin, Ark y Filelight',
            detail: 'archivos, comprimidos y espacio en disco',
          },
          {
            name: 'Okular, Gwenview y Kate',
            detail: 'documentos, imágenes y texto',
          },
          { name: 'Discover', detail: 'tienda de aplicaciones, con Flathub' },
          { name: 'KDE Connect', detail: 'enlace con el teléfono' },
        ],
      },
      {
        title: 'Desarrollo',
        svg: 'tools',
        items: [
          { name: 'VS Code', detail: 'editor' },
          {
            name: 'GCC, Python, Node.js y .NET 10',
            detail: 'para compilar y programar',
          },
          { name: 'Git, Git LFS y Podman', detail: 'versiones y contenedores' },
          {
            name: 'kitty y zsh',
            detail: 'terminal, con la fuente FiraCode',
          },
          {
            name: 'Spaces',
            detail: 'paquetes de Arch, Fedora, Ubuntu o Kali en la terminal',
          },
        ],
      },
      {
        title: 'Asistentes de IA',
        svg: 'sparks',
        note: 'Cada servicio pide su propia cuenta. Las aplicaciones de escritorio se bajan solas al conectarte.',
        items: [
          { name: 'Claude', detail: 'aplicación de escritorio y Claude Code' },
          {
            name: 'Qwen Code',
            detail: 'aplicación y terminal; sirve con modelos locales',
          },
          { name: 'Antigravity', detail: 'editor y terminal' },
          {
            name: 'ArtCraft Launcher',
            detail: 'programas de arte, audio y 3D que un agente puede usar',
          },
        ],
      },
      {
        title: 'Hecho por nosotros',
        svg: 'puzzle',
        items: [
          {
            name: 'Ñandutí',
            detail: 'fondos animados con shaders, inspirado en Shadertoy',
            url: 'https://github.com/lobinuxsoft/nanduti',
          },
          {
            name: 'Yryvu',
            detail: 'cliente de Git',
            url: 'https://github.com/lobinuxsoft/yryvu',
          },
          {
            name: 'Tatu',
            detail: 'organiza tus juegos pendientes de Steam',
            url: 'https://github.com/lobinuxsoft/tatu',
          },
          {
            name: 'Memoria de video',
            detail:
              'cuánta RAM usa la placa integrada, desde el panel de la consola',
          },
          {
            name: 'Monitor del modo juego',
            detail: 'elegís en qué pantalla se abre',
          },
        ],
      },
      {
        title: 'A un comando',
        svg: 'arrowRight',
        note: 'Se activan con ujust, por ejemplo: ujust yaguarete-setup-shell.',
        items: [
          {
            name: 'Terminal lista',
            detail: 'zsh, Powerlevel10k y kitty ya configurados',
          },
          { name: 'IA local', detail: 'un modelo en tu equipo, para VS Code' },
        ],
      },
    ],
  },
  specs: {
    title: 'Ficha técnica',
    subTitle: 'Lo que trae la versión estable {image}.',
    isoNote:
      'La ISO es la {iso}, con algunas versiones anteriores a estas. Al abrir «Update System» quedás en la {image}.',
    groups: [
      {
        title: 'Requisitos',
        svg: 'checkCircle',
        rows: [
          { label: 'Procesador', value: 'AMD o Intel de 64 bits (x86_64)' },
          { label: 'Arranque', value: 'UEFI, con Secure Boot desactivado' },
          {
            label: 'Placa de video',
            value: 'AMD, Intel, o NVIDIA desde GTX 16 y RTX 20',
          },
          { label: 'RAM y disco', value: '4 GB y 40 GB, según Fedora' },
          { label: 'Pendrive', value: 'Más grande que la ISO ({isoSize})' },
        ],
        note: 'Los 4 GB y 40 GB son la recomendación general de Fedora, nuestra base. Todavía no medimos un mínimo propio, y los juegos piden más.',
        link: {
          name: 'Recomendación de Fedora',
          url: 'https://fedoraproject.org/kde/download/',
        },
      },
      {
        title: 'Sistema',
        svg: 'frame',
        rows: [
          { label: 'Base', value: 'Fedora {fedora} atómica' },
          { label: 'Kernel', value: 'Linux {kernel}' },
          { label: 'Imagen', value: 'bootc {bootc}, solo lectura' },
          { label: 'systemd', value: '{systemd}' },
          { label: 'Disco', value: 'Btrfs, comprimido con zstd' },
          { label: 'Memoria extra', value: 'zram, hasta 16 GB' },
        ],
      },
      {
        title: 'Video y juegos',
        svg: 'rocket',
        rows: [
          { label: 'AMD e Intel', value: 'Mesa {mesa}' },
          { label: 'NVIDIA', value: 'Controlador {nvidia}' },
          { label: 'gamescope', value: '{gamescope}' },
          { label: 'MangoHud', value: '{mangohud}' },
          { label: 'HHD', value: '{hhd}' },
        ],
      },
      {
        title: 'Escritorio',
        svg: 'dashboard',
        rows: [
          { label: 'KDE Plasma', value: '{plasma}, en Wayland' },
          { label: 'Qt', value: '{qt}' },
          { label: 'KDE Frameworks', value: '{frameworks}' },
          { label: 'Sonido', value: 'PipeWire {pipewire}' },
          { label: 'Firefox', value: '{firefox}' },
        ],
      },
      {
        title: 'Desarrollo',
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
        title: 'Consolas portátiles',
        svg: 'puzzle',
        rows: [
          { label: 'Lenovo', value: 'Legion Go, Go S y Go 2' },
          { label: 'ASUS', value: 'ROG Ally y Xbox Ally' },
          { label: 'OneXPlayer', value: 'F1, X1, G1, 2 y Mini' },
          { label: 'GPD', value: 'Win 4, Win Mini y Win Max 2' },
          { label: 'MSI', value: 'Claw' },
          { label: 'AYANEO', value: '3, 2, Air, Kun, Slide y más' },
        ],
        note: 'Son equipos que maneja HHD, el programa de los controles. No los probamos todos, y en algunos falta el giroscopio, las luces o el consumo.',
        link: {
          name: 'Lista completa de HHD',
          url: 'https://github.com/hhd-dev/hhd#readme',
        },
      },
    ],
  },
  stack: {
    title: 'Difícil de romper',
    subTitle:
      'El sistema es una imagen completa que se cambia entera. No quedan actualizaciones a medio instalar.',
    features: [
      {
        heading: 'Vuelta atrás',
        content:
          'La versión anterior queda guardada en el disco. Si algo falla, abrís «Roll Back System» y reiniciás.',
        svg: 'frame',
      },
      {
        heading: 'Vos decidís cuándo',
        content:
          '«Update System» actualiza el sistema y las aplicaciones Flatpak, y pregunta antes de reiniciar.',
        svg: 'house',
      },
      {
        heading: 'Imagen firmada',
        content:
          'Cada versión estable se firma con nuestra clave, y los equipos instalados la comprueban antes de actualizar.',
        svg: 'verified',
      },
      {
        heading: 'Tres sesiones',
        content:
          'Escritorio Plasma, Plasma Mobile para pantallas táctiles y modo juego. Elegís cuál en la pantalla de inicio.',
        svg: 'groups',
      },
    ],
  },
  audience: {
    title: 'Para quién es',
    cards: [
      {
        title: 'Si querés jugar',
        intro: 'En una consola portátil o conectado a la tele.',
        points: [
          'El mando, el consumo y las luces se ajustan sin salir del juego',
          'La memoria de video se cambia desde el panel, sin entrar al BIOS',
          'Es la misma imagen que en el escritorio: enchufás un monitor y tenés una PC',
        ],
        note: 'Lo honesto: muchos juegos de Windows andan con Proton, pero algunos con anti-cheat no. Fijate en ProtonDB antes de mudarte.',
      },
      {
        title: 'Si programás o creás',
        intro: 'Con las herramientas puestas y el sistema base intacto.',
        points: [
          'Compiladores, contenedores y editor desde el primer día',
          'Los paquetes de otras distribuciones van en Spaces, sin tocar el sistema',
          'Claude Code trabaja sobre tu sistema real, con tu terminal y tus herramientas',
        ],
        note: 'Lo honesto: el sistema es de solo lectura y no se usa dnf. Las aplicaciones van por Flatpak y las herramientas por Spaces o contenedores.',
      },
    ],
  },
  download: {
    title: 'Descargar',
    subTitle:
      'Una sola ISO para consola portátil, PC, notebook y PC para la tele. No hay variantes que elegir.',
    versionLabel: 'Versión',
    sizeLabel: 'Tamaño',
    dateLabel: 'Fecha',
    archLabel: 'Equipo',
    button: 'Descargar la ISO',
    releases: 'Ver las novedades de cada versión',
    updateNote:
      'La ISO no se rehace en cada versión. Después de instalar, abrí «Update System» para pasar a la última.',
    steps: [
      {
        title: 'Comprobá la descarga',
        content:
          'El resultado tiene que coincidir con el SHA-256 de arriba. En Windows, usá Get-FileHash en PowerShell.',
        code: 'sha256sum yaguareteos-*.iso',
      },
      {
        title: 'Grabala en un pendrive',
        content:
          'Con Fedora Media Writer o balenaEtcher, en Windows o en Linux. Se borra todo lo que tenga el pendrive.',
      },
      {
        title: 'Arrancá e instalá',
        content:
          'Encendé el equipo con el pendrive puesto y elegilo en el menú de arranque, con Secure Boot desactivado en el BIOS. Antes de instalar, hacé una copia de tus archivos.',
      },
    ],
    rebaseTitle: '¿Ya usás un sistema bootc?',
    rebaseText:
      'Cambiá de imagen sin reinstalar y reiniciá. El sistema anterior queda guardado para volver.',
    keyLink: 'Clave pública de la firma',
  },
  faq: {
    title: 'Preguntas frecuentes',
    subTitle: 'Lo que conviene saber antes de instalar.',
    items: [
      {
        question: '¿Funcionan mis programas de Windows?',
        answer:
          'No se instalan tal cual. Muchos juegos andan en Steam con Proton, y varios programas tienen versión para Linux o una alternativa en Discover. Revisá los que no podés dejar antes de mudarte.',
      },
      {
        question: '¿Necesito otra versión para NVIDIA?',
        answer:
          'No. Es una sola imagen y el controlador de NVIDIA ya viene incluido. Sirve para las GTX 16, las RTX 20 y las más nuevas. NVIDIA dejó afuera de este controlador a las GTX 10 y anteriores.',
      },
      {
        question: '¿Qué es el ajuste de memoria de video?',
        answer:
          'En los equipos con gráficos integrados AMD, la placa usa parte de la RAM. Si el firmware lo permite, elegís cuánta desde el panel de HHD y el sistema reinicia para aplicarlo. Solo aparecen los tamaños que ofrece el propio firmware.',
      },
      {
        question: '¿Cómo instalo programas si el sistema es de solo lectura?',
        answer:
          'Las aplicaciones, desde Discover, que usa Flatpak. Las herramientas de terminal, con Spaces: escribís arch, fedora, ubuntu o kali y usás los paquetes de esa distribución.',
      },
      {
        question: '¿En qué se diferencia de Anatase?',
        answer:
          'YaguareteOS es un fork de Anatase y usa su sistema de construcción. Le sumamos nuestras aplicaciones, los complementos de HHD para memoria de video y monitor, las herramientas de desarrollo y de IA, y una identidad argentina. Publicamos y firmamos nuestras propias imágenes.',
      },
      {
        question: '¿Qué canales hay?',
        answer:
          'Dos. :stable es el que siguen los equipos instalados. :test recibe cada cambio primero y es para quien quiera probar y avisar.',
      },
    ],
  },
};

export default es;
