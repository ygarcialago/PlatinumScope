import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Review, ReviewContent, ReviewIndex } from "../../types/Reviews";
import { FichaTecnica } from "./FichaTecnica";
import { Opiniones } from "./Opiniones";
import { Recursos } from "./Recursos";
import { EnlacesCompra } from "./Recursos";
import { Sinopsis } from "./Sinopsis";
import { TagsSection } from "./Tags";
import SearchBar from "../SearchBar";
import '../../styles/general/review.css'
import Footer from "../Footer";
import { useTranslation } from "react-i18next";

//Función que montar y organiza toda la página que hace la review a X juego.
export default function ReviewPage() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage
  const [loading, isLoading] = useState<boolean>(true);
  const [review, setReview] = useState<Review | null>(null);

  //useEffect para sacar todas las reviews, buscar el id y, si lo encuentra, montar la página con los datos para hacer la review y cambiar el título de la pestaña.
  /*
  useEffect(() => {
    fetch("/data/reviews.json")
      .then(res => res.json())
      .then((data: Review[]) => {
        const found = data.find(r => r.id === id);
        setReview(found || null);
        if (found) document.title = `PlatinumScope - ${found.titulo}`;
      })
      .catch(err => console.error(err));
  }, [id]);

  if (!review) return <p>Review no encontrada.</p>;
*/

  useEffect(() => {
    let cancelado = false;
    isLoading(true);

    const cargar = async () => {
      const index: ReviewIndex[] = await (await fetch("/data/reviews.json")).json();
      const base = index.find(r => r.id === id);
      if (!base) {
        if (!cancelado) setReview(null);
        return;
      }

      const ruta = lang?.startsWith("en") && base.en_review ? base.en_review : base.es_review;
      const contenido: ReviewContent = await (await fetch(ruta)).json();
      if (cancelado) return;

      setReview({ ...base, ...contenido });
      document.title = `PlatinumScope - ${base.titulo}`;
    };

    cargar()
      .catch(err => {
        console.error(err);
        if (!cancelado) setReview(null);
      })
      .finally(() => {
        if (!cancelado) isLoading(false);
      });

    return () => { cancelado = true; };
  }, [id, lang]);

  if (loading) return <p>{t("loading")}</p>;
  if (!review) return <p>{t("review_not_found")}</p>;

  return (
    <>
      <SearchBar />

      <img src={review.gameplay_imagen} alt={review.titulo} className="gameImage" />

      <main className="review-container">
        <h1 className="titulo">{review.titulo}</h1>

        {review.imagen && (
          <section className="imagen-section">
            <img className="imagen" src={review.imagen} alt={review.titulo} />
          </section>
        )}

        <FichaTecnica ficha={review.ficha_tecnica} />
        <TagsSection tags={review.tags} />
        <Sinopsis sinopsis={review.ficha_tecnica?.sinopsis} />
        <Opiniones opinion={review.opinion} />
        <Recursos recursos={review.recursos} />
        <EnlacesCompra enlaces={review.enlaces_compra} />
        {review.ai_translation && <p>{t('ai_translation_warning')}</p>}
      </main>
      <Footer />
    </>
  );
}
