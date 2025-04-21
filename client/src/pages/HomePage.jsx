import styles from '../styles/Home.module.css';
import illustration from '../assets/taskImage2.png'; // reemplazá por el path real

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.textSection}>
        <h1>
          Gestioná tus <span>tareas</span> de forma eficiente y ordenada.
        </h1>
      </div>
      <div className={styles.imageSection}>
        <img src={illustration} alt="Ilustración de organización" />
      </div>
    </div>
  );
}
