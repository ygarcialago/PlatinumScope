import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "../../styles/modules/mainPageComponents/CategorySection.module.css";
import type { Review } from "../../types/Reviews";
import { capitalizeFirstLetter } from "../../utils/normalizeString";
import { toTagValue } from "../../enum/GameTag";

//Función que forma la sección de las categorías en la página principal. 
export default function CategorySection() {
    const [availableCategories, setAvailableCategories] = useState<string[]>([]);

    //Saca del json todas las categorías que se usan para formar las filas de categorías
    useEffect(() => {
        fetch("/data/reviews.json")
            .then(res => res.json())
            .then((data: Review[]) => {

                const categoriesSet = new Set<string>();

                data.forEach(review => {
                    review.tags?.forEach(tag => categoriesSet.add(tag));
                });

                setAvailableCategories(Array.from(categoriesSet));
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Categorías</h1>

            <section className={styles.grid}>
                {availableCategories.sort().map((cat) => (
                    <Link
                        key={cat}
                        to={`/category/${cat}`}
                        className={styles.tag}
                    >
                        {/*Cambia el guión bajo por un espacio y lo pone en mayúsculas.*/}
                        {/*{cat.replace(/_/g, " ").toUpperCase()}*/}
                        {capitalizeFirstLetter(toTagValue(cat.replaceAll(/_/g, " ").toLowerCase()))}
                    </Link>
                ))}
            </section>
        </div>
    );
}