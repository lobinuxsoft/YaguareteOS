// Navegación en español (locale por defecto).
//
// Los links internos son anchors bare (`#id`) para que el navegador conserve
// el path actual — con el slash inicial saltaríamos a la raíz del sitio y
// perderíamos el prefijo /YaguareteOS.

const navBarLinks = [
  { name: 'Qué incluye', url: '#includes' },
  { name: 'Ficha técnica', url: '#specs' },
  { name: 'Para quién', url: '#audience' },
  { name: 'Descargar', url: '#variants' },
  { name: 'Preguntas', url: '#faq' },
];

const footerLinks = [
  {
    section: 'Proyecto',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/lobinuxsoft/YaguareteOS',
      },
      {
        name: 'Releases',
        url: 'https://github.com/lobinuxsoft/YaguareteOS/releases',
      },
      {
        name: 'README',
        url: 'https://github.com/lobinuxsoft/YaguareteOS#readme',
      },
    ],
  },
  {
    section: 'Upstream',
    links: [
      { name: 'Anatase', url: 'https://github.com/anatase-org/anatase' },
      { name: 'ludos', url: 'https://github.com/anatase-org/ludos' },
      {
        name: 'Fedora Atomic',
        url: 'https://fedoraproject.org/atomic-desktops/',
      },
      { name: 'bootc', url: 'https://github.com/containers/bootc' },
    ],
  },
];

// FooterSection.astro hard-references las keys de abajo; las cuentas sociales
// placeholder que apuntaban al repo del proyecto eran engañosas y se
// eliminaron. Mantenemos la shape pero los canales no usados son null para
// que el footer los pueda saltar en vez de renderizar links muertos.
const projectUrl = 'https://github.com/lobinuxsoft/YaguareteOS';
const socialLinks = {
  github: projectUrl,
  facebook: null,
  x: null,
  google: null,
  slack: null,
};

export default {
  navBarLinks,
  footerLinks,
  socialLinks,
};
