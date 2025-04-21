import { useEffect } from "react";
import { useTasks } from "../context/TaskContext";
import TaskCard from "../components/TaskCard";
import styles from "../styles/TaskPage.module.css";

function TaskPage() {
  const { getTasks, tasks } = useTasks();

  useEffect(() => {
    getTasks();
  }, []);

  if (tasks.length === 0)
    return <h1 className={styles.noTasksMessage}>No hay tareas</h1>;

  return (
    <div className={styles.taskPage}>
      {tasks.map((task) => (
        <TaskCard tasks={task} key={task._id} />
      ))}
    </div>
  );
}

export default TaskPage;
