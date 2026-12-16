// Fotografias de cada álbum: uma pasta por projeto em src/assets/galerias/<id do projeto>/.
// Basta pôr lá as fotos (jpg, png ou webp); a ordem é a do nome do ficheiro (01.webp, 02.webp, …).
const ficheiros = import.meta.glob("../assets/galerias/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
});

export const GALERIAS = Object.entries(ficheiros)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .reduce((galerias, [caminho, url]) => {
    const id = caminho.split("/").at(-2);
    (galerias[id] ??= []).push(url);
    return galerias;
  }, {});

/** As fotos de um projeto, ou nada se o álbum ainda não tiver fotos suficientes para uma galeria. */
export const galeriaDe = (id) => (GALERIAS[id]?.length >= 2 ? GALERIAS[id] : null);
