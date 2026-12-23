import { useTranslation } from 'react-i18next';
import styles from '../styles/modules/Footer.module.css'

//Footer común en todas las páginas.
function Footer() {
  const { t } = useTranslation()
  return (
    <footer className={styles.footer}>
      <p>© Copyright - PlatinumScope</p>
      <p>
        {t('footer_text')}
      </p>
    </footer>
  );
}

export default Footer;
