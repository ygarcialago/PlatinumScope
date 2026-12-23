import { Link } from 'react-router-dom';
import { toTagValue, type GameTag } from '../../enum/GameTag';
import styles from '../../styles/modules/reviewComponents/tags.module.css'
import { useTranslation } from 'react-i18next';

//Type para que se le puedan pasar las categorías a las que pertenece X juego al que se le hace review. TODO -> sacarlo de aquí y hacerlo + modular.
type Props = { tags: GameTag[] };

//Función que forma el apartado de Tags (de categorías) de un juego al que se le hace review.
export function TagsSection(tags: Props) {
    const { t } = useTranslation()

    return (
        <section className={styles.tagsSection}>
            <h3>Tags: </h3>

            <div className={styles.tagsContainer}>
                {/*Recorre todas las tags y permite acceder a su página de categoría al clicar en ella.*/}
                {tags.tags.map(tag => (
                    <span key={tag} className={styles.tag}>
                        <Link className={styles.link} to={`/category/${tag}`}>
                            {(t(`tags.${toTagValue(tag)}`)).toUpperCase()}
                        </Link>
                    </span>
                ))}
            </div>
        </section>
    );
}
