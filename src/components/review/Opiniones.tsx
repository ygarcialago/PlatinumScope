import type { Opinion } from "../../types/Reviews";
import styles from '../../styles/modules/reviewComponents/opinion.module.css'
import { useTranslation } from "react-i18next";

//Type para que le puedas pasar la opinión del objeto Review a esta función. TODO -> ver si se puede sacar de aquí para hacerlo modular.
type Props = { opinion?: Opinion };

//Función que forma el apartado de Opinión en la página de review.
export function Opiniones({ opinion }: Props) {
  if (!opinion) return null;
  const { t } = useTranslation()

  return (
    <section className={styles.opinionSection}>
      <h2>{t('personal_opinion')}</h2>
      {opinion.historia && <article className={styles.opinionHistoria}><h3>{t('story')}</h3><p>{opinion.historia}</p></article>}
      {opinion.logros && <article className={styles.opinionLogros}><h3>{t('achievements')}</h3><p>{opinion.logros}</p></article>}
      {opinion.mecanicas && <article className={styles.opinionMecanicas}><h3>{t('mechanics')}</h3><p>{opinion.mecanicas}</p></article>}
      {opinion.dlc && <article className={styles.opinionDlc}><h3>{t('dlcs')}</h3><p>{opinion.dlc}</p></article>}
      {opinion.conclusiones && <article className={styles.opinionConclusiones}><h3>{t('conclusion')}</h3><p>{opinion.conclusiones}</p></article>}
    </section>
  );
}
