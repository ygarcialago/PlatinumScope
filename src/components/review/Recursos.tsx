import type { Recurso, EnlaceCompra } from "../../types/Reviews";
import styles from '../../styles/modules/reviewComponents/recursos.module.css'
import { useTranslation } from "react-i18next";


//Función que hace las cards de los recursos. Pide los recursos del objeto Review del que se forma.
export function Recursos({ recursos }: { recursos?: Recurso[] }) {
  if (!recursos || recursos.length === 0) return null;
  const { t } = useTranslation()
  return (
    <section className={styles.recursos}>
      <h2>{t('resources')}</h2>

      <div className={styles.recursosContenedor}>
        {/*Recorre todos los recursos y les pone un número*/}
        {recursos.map((r, i) => (
          //El article es para forma el prqueño fondo en el que se apoya el iframe/OpenGraph del recurso.
          <article className={styles.recursoCard} key={i}>
            {/*Si el tipo es vídeo y tiene enlace forma el iframe*/}
            {r.tipo === "video" && r.enlace ? (
              // ---- VIDEO ----
              <iframe

                src={`https://www.youtube.com/embed/${new URL(r.enlace).pathname.split("/").pop()}`}
                title={r.titulo || "Video"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              // ---- ARTÍCULO / OPENGRAPH ----
              <div className={styles.articuloPreview}>
                {r.imagen && (
                  <img
                    src={r.imagen}
                    alt={r.titulo || "Imagen del artículo"}
                  />
                )}

                {r.titulo && <h3>{r.titulo}</h3>}

                {r.snippet && <p>{r.snippet}</p>}

                <a
                  href={r.enlace}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Leer artículo completo
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

//Función que forma el apartado de enlaces de compra con el objeto de EnlaceCompra del objeto Review del que se forma la review. TODO -> sacarlo de aquí para hacerlo modular 
export function EnlacesCompra({ enlaces }: { enlaces?: EnlaceCompra[] }) {
  if (!enlaces || enlaces.length === 0) return null;
  const { t } = useTranslation()
  return (
    <section className={styles.enlaces}>
      <h2>{t('to_buy')}</h2>
      <ul className={styles.enlacesLista}>
        {/*Recorre los enlaces y hace un li por cada uno.*/}
        {enlaces.map((e, i) => (
          <li key={i}><a href={e.enlace} target="_blank" rel="noopener noreferrer">{e.plataforma}</a></li>
        ))}
      </ul>
    </section>
  );
}
