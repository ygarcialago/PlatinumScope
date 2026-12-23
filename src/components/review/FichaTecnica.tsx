import type { FichaTecnica, Requisitos } from "../../types/Reviews";
import { requisitoKeys } from "../../types/Reviews";
import styles from '../../styles/modules/reviewComponents/fichaTecnica.module.css'
import { useTranslation } from "react-i18next";

//Type para poder pasarle a esta función la ficha técnica. TODO -> ver si se puede sacar de aquí e importar.
type Props = { ficha?: FichaTecnica };

//Función para poner los datos de la ficha técnica en la review (en su apartado correspondiente).
export function FichaTecnica({ ficha }: Props) {
  if (!ficha) return null;

  const { t } = useTranslation()


  const traducirRequisito = (k: string) =>
    t(requisitoKeys[k as keyof Requisitos] ?? k);

  //Constante que pide los requisitos y forma la lista de estos + el título que le pases.
  const renderRequisitos = (req?: Requisitos, titulo?: string) => {
    if (!req) return null;
    return (
      <>
        <h3>{titulo}</h3>
        <ul>
          {Object.entries(req).map(([k, v]) => v && <li key={k}><strong>{traducirRequisito(k).toUpperCase()}:</strong> {v}</li>)}
        </ul>
      </>
    );
  };

  return (
    <section className={styles.ficha}>
      <h2>{t(`technical_specifications`)}</h2>
      <h3>{t('platforms')}</h3><p>{ficha.plataformas}</p>
      <h3>{t('developer')}</h3><p>{ficha.desarrollador}</p>
      <h3>{t('publisher')}</h3><p>{ficha.editor}</p>
      {renderRequisitos(ficha.requisitos_minimos, t('minimun_requirements'))}
      {renderRequisitos(ficha.requisitos_recomendados, t('recommended_requirements'))}
    </section>
  );
}
