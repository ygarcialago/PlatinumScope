import { useEffect, useState } from "react";
import styles from "../../styles/modules/mainPageComponents/StatsComponent.module.css";
import { useTranslation } from "react-i18next";

//Tipo de dato que almacena la info. de stats.json. TODO -> sacar este type de aquí
type Stats = {
    games_completed: number;
    hours_dedicated: number;
};

//Función que muestra las estadísticas totales sobre los platinos (de un .json, nada de API) 
export default function StatsComponent() {
    const [stats, setStats] = useState<Stats | null>(null);
    const { t } = useTranslation()

    //useEffect para leer los datos del json
    useEffect(() => {
        fetch("/data/stats.json")
            .then(res => res.json())
            .then((data: Stats) => setStats(data))
            .catch(err => console.error(err));
    }, []);

    if (!stats) return <p>Cargando stats...</p>;

    return (
        <div className={styles.statsContainer}>
            <h2>{t('stats')}</h2>
            <p>{t('platined_games')}: {stats.games_completed}</p>
            <p>{t('dedicated_hours')}: {stats.hours_dedicated}</p>
        </div>
    );
}