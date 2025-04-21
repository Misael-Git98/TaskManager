import { useForm } from "react-hook-form";
import { useTasks } from "../context/TaskContext";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import styles from "../styles/TaskFormPage.module.css";

dayjs.extend(utc);

function TaskFormPage() {
  const { register, handleSubmit, setValue } = useForm();
  const { createTask, getTask, updateTask } = useTasks();
  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    async function loadTask() {
      if (params.id) {
        const task = await getTask(params.id);
        setValue("title", task.title);
        setValue("description", task.description);
        setValue("date", dayjs(task.date).utc().format("YYYY-MM-DD"));
        setValue("completed", task.completed);
      }
    }
    loadTask();
  }, [getTask, params.id, setValue]);

  const onSubmit = handleSubmit((data) => {
    const dataValid = {
      ...data,
      completed: data.completed || false,
      date: data.date ? dayjs.utc(data.date).format() : dayjs.utc().format(),
    };

    if (params.id) {
      updateTask(params.id, dataValid);
    } else {
      createTask(dataValid);
    }

    navigate("/tasks");
  });

  return (
    <div className={styles.bodyContainer}>
      <div className={styles.formContainer}>
        <form onSubmit={onSubmit} className={styles.form}>
          <label htmlFor="title">Título</label>
          <input
            type="text"
            placeholder="Título"
            {...register("title")}
            className={styles.input}
            autoFocus
          />

          <label htmlFor="description">Descripción</label>
          <textarea
            rows="3"
            placeholder="Descripción"
            {...register("description")}
            className={styles.textarea}
          ></textarea>

          <label htmlFor="date">Fecha</label>
          <input type="date" {...register("date")} className={styles.input} />

          <div className={styles.checkboxContainer}>
            <input type="checkbox" {...register("completed")} id="completed" />
            <label htmlFor="completed">¿Completada?</label>
          </div>

          <button className={styles.button}>Guardar</button>
        </form>
      </div>
    </div>
  );
}

export default TaskFormPage;
