export type Paso = { nombre: string; href: string };

/** La ruta de navegación como `BreadcrumbList` de schema.org. */
export const datosRuta = (pasos: Paso[], sitio: URL | undefined) => ({
  '@type': 'BreadcrumbList',
  itemListElement: pasos.map(({ nombre, href }, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: nombre,
    item: new URL(href, sitio).href,
  })),
});
