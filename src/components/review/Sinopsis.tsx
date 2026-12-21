import styles from '../../styles/modules/reviewComponents/sinopsis.module.css'

//Type que permite pasar la sinopsis del objeto Review.
type Props = { sinopsis?: string };

//Función que pone la sinopsis en la página de review.
export function Sinopsis({ sinopsis }: Props) {
  if (!sinopsis) return null;

  return (
    <section className={styles.opinionSection}>
      <h2>Sinopsis</h2>
      <p className={styles.sinopsis}>{sinopsis}</p>
    </section>
  );
}