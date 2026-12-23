import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Review } from "../types/Reviews";
import { toTagValue, type GameTag } from "../enum/GameTag";
import { capitalizeFirstLetter } from "../utils/normalizeString";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import { useTranslation } from "react-i18next";
import styles from '../styles/modules/category.module.css';
import Footer from "./Footer";

//Función que da la página de los juegos de X categoría.
export default function CategoryPage() {
  const { tag } = useParams();
  const [reviews, setReviews] = useState<Review[]>([]);
  const { t } = useTranslation() 

  //useEffect para hacer fetch a las reviews y filtrar por la categoría que seleccionaste.
  useEffect(() => {
    fetch("/data/reviews.json")
      .then(res => res.json())
      .then((data: Review[]) => {
        const filtered = data.filter(r => r.tags?.includes(tag as GameTag));
        setReviews(filtered);
      });
  }, [tag]);

  //useEffect para cambiar el title para añadir la categoría.
  useEffect(() => {
    document.title = `Platinum Scope - ${capitalizeFirstLetter(t(`tags.${toTagValue(tag!)}`))}`;
  }, [tag, t])
  

  return (
    <>
    <SearchBar/>
    <main className={styles.mainTagged}>
      <h1>{capitalizeFirstLetter(t('category'))}: {capitalizeFirstLetter(t(`tags.${toTagValue(tag!)}`))}</h1>

      <ul>
        {reviews.map(r => (
          
          <li className={styles.gamesTagged} key={r.id}>
          <Link to={`/review/${r.id}`}>
            <img src={r.imagen} alt={r.titulo} className={styles.gameImage}/>
            {r.titulo}
          </Link>
          </li>
          
        ))}
      </ul>
    </main>
    <Footer/>
    </>
  );
}