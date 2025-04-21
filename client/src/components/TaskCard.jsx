import { useTasks } from "../context/TaskContext";
import { Link } from "react-router-dom";
import days from "dayjs";
import utc from "dayjs/plugin/utc";
import styles from "../styles/TaskCard.module.css";
days.extend(utc);

function TaskCard({ tasks }) {
  const { deleteTask } = useTasks();
  const completed = tasks.completed === true;

  return (
    <div className={`${styles.taskCard} ${completed ? styles.completed : ""}`}>
      <header className={styles.taskHeader}>
        <h3 className={styles.taskTitle}>{tasks.title}</h3>
        <div className={styles.taskActions}>
          <button
            onClick={() => deleteTask(tasks._id)}
            className={styles.deleteBtn}
          >
            Eliminar
          </button>
          <Link to={`/task/${tasks._id}`} className={styles.editLink}>
            Editar
          </Link>
        </div>
      </header>
      <p className={styles.taskDescription}>{tasks.description}</p>
      <div className={styles.taskFooter}>
        <span>{completed ? "✔ Completada" : "⏳ Pendiente"}</span>
        <span>{days(tasks.date).utc().format("DD/MM/YYYY")}</span>
      </div>
    </div>
  );
}

export default TaskCard;

