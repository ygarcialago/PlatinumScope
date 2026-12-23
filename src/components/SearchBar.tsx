import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Fuse from "fuse.js";
import type { Review } from "../types/Reviews";
import ThemeToggle from "./ThemeToggle";
import styles from '../styles/modules/searchBar.module.css'
import { toTagValue, type GameTag } from "../enum/GameTag";
import { capitalizeFirstLetter } from "../utils/normalizeString";
import { useTranslation } from "react-i18next";

//Función para formar la barra común de todas las páginas. Tiene el título, el desplegable de las categorías, la searchBar en sí y el botón de modo oscuro.
//También tiene todas las funcionalidades (buscar, mandar al inicio, etc...). TODO -> hacerlo más modular y exportar las funciones.
export default function SearchBar() {
  const { tag } = useParams<{ tag?: string }>();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Review[]>([]);
  const [fuse, setFuse] = useState<Fuse<Review> | null>(null);
  const [allReviews] = useState<Review[]>([]);
  const [category, setCategory] = useState<GameTag | "">("");
  const [availableCategories, setAvailableCategories] = useState<string[]>([]);

  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  //Hace fetch de todas las reviews, luego, usando la clase Review, busca la key título y, con una ofuscación máxima de 0.4, muestra las reviews.
  useEffect(() => {
    fetch("/data/reviews.json")
      .then(res => res.json())
      .then((data: Review[]) => {
        setFuse(new Fuse(data, {
          keys: ["titulo"],
          threshold: 0.4,
          ignoreLocation: true,
        }));
        //Filtra las categorías de las barra de búsqueda.
        const categoriesSet = new Set<string>();
        data.forEach(review => {
          review.tags?.forEach(tag => categoriesSet.add(tag));
        });
        setAvailableCategories(["", ...Array.from(categoriesSet)]);
      })
      .catch(err => console.error("Error cargando JSON:", err));
  }, []);

  //Limpia la barra de búsqueda al entrar en la página.
  useEffect(() => {
    setQuery("");
    setResults([]);
  }, [location.pathname]);

  //useEffect para las búsquedas de la barra.
  useEffect(() => {
    if (!fuse) return;

    let matches: Review[];

    if (query) {
      matches = fuse.search(query).map(m => m.item);
    } else {
      
      matches = allReviews;

      if (category) {
        matches = matches.filter(r => r.tags?.includes(category));
      }
    }

    setResults(matches);
  }, [query, category, fuse, allReviews]);

  //Muestra las opciones de categorías disponibles. 
  useEffect(() => {
    if (!tag || availableCategories.length === 0) return;

    if (availableCategories.includes(tag)) {
      setCategory(tag as GameTag);
    }
  }, [tag, availableCategories]);

  return (
    <section className={styles.barraBuscador}>
      <div className={styles.barraContenido}>
        <Link className={styles.link} to={'/'} onClick={() => document.title = 'PlatinumScope'}>
          <h2 className={styles.tituloBuscador}>PlatinumScope - Reviews de platinos</h2>
        </Link>
        <select
        //Select de las categorías. 
          className={styles.categorySelect}
          value={category}
          onChange={(e) => {
            const value = e.target.value as GameTag | "";
            setCategory(value);
            if (value) navigate(`/category/${value}`);
          }}
        >
          {/*Filtro de las categorías.*/}
          {availableCategories.sort().map(cat => {
            if (tag && cat === "") return null;
            return <option key={cat} value={cat}>
              {(capitalizeFirstLetter(t(`tags.${toTagValue(cat)}`, {defaultValue : t('categories')})))}
              </option>;
          })}
        </select>
        <div className={styles.buscadorContenedor}>
          <input
            type="text"
            className={styles.buscador}
            placeholder="Buscar reviews"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {/*Lista de los resultados de la búsqueda.*/}
          <ul className={`resultados ${results.length ? "visible" : ""}`}>
            {/*Filtro de la búsqueda.*/}
            {results.map(r => (
              <li key={r.id}>
                {r.id !== "0" ? (
                  <Link to={`/review/${r.id}`}>{r.titulo}</Link>
                ) : r.titulo}
              </li>
            ))}
          </ul>
        </div>
        <ThemeToggle />
      </div>
    </section>
  );
}
