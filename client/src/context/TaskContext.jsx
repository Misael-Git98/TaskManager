import { createContext, useContext, useState } from "react";
import {
  createTaskRequest,
  getTasksRequest,
  deleteTaskRequest,
  getTaskRequest,
  updateTasksRequest,
} from "../api/tasks";
import styles from "../styles/Modal.module.css";

const TaskContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useTasks = () => {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }

  return context;
};

// eslint-disable-next-line react/prop-types
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [modalMessage, setModalMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = (msg) => {
    setModalMessage(msg);
    setIsModalOpen(true);
    setTimeout(() => {
      setIsModalOpen(false);
    }, 2500);
  };

  const getTasks = async () => {
    try {
      const res = await getTasksRequest();
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createTask = async (tasks) => {
    try {
      const res = await createTaskRequest(tasks);
      console.log(res);
      showModal("✅ Tarea creada con éxito");
    } catch (error) {
      console.log(error);
      showModal("❌ Error al crear la tarea");
    }
  };

  const deleteTask = async (id) => {
    try {
      const res = await deleteTaskRequest(id);
      if (res.status === 204)
        setTasks(tasks.filter((tasks) => tasks._id !== id));
      showModal("🗑️ Tarea eliminada correctamente");
    } catch (error) {
      console.log(error);
      showModal("❌ Error al eliminar la tarea");
    }
  };

  const getTask = async (id) => {
    try {
      const res = await getTaskRequest(id);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  const updateTask = async (id, tasks) => {
    try {
      await updateTasksRequest(id, tasks);
      showModal("✏️ Tarea actualizada con éxito");
    } catch (error) {
      console.log(error);
      showModal("❌ Error al actualizar la tarea");
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        createTask,
        getTasks,
        deleteTask,
        getTask,
        updateTask,
        showModal,
      }}
    >
      {children}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <p>{modalMessage}</p>
          </div>
        </div>
      )}
    </TaskContext.Provider>
  );
}
