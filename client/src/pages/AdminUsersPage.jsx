import { useEffect, useState } from "react";
import { getAllUsersRequest, deleteUserRequest } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import styles from "../styles/AdminUsersPage.module.css";
import DeleteModal from "../components/DeleteModal";


function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const { user } = useAuth();

  const [modalOpen, setModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await getAllUsersRequest();
        setUsers(res.data);
      } catch (error) {
        console.error("Error al obtener usuarios:", error.response?.data || error);
      }
    };

    if (user?.isAdmin) fetchUsers();
  }, [user]);

  const openDeleteModal = (user) => {
    setUserToDelete(user);
    setModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteUserRequest(userToDelete._id);
      setUsers(users.filter((u) => u._id !== userToDelete._id));
      setModalOpen(false);
      setUserToDelete(null);
    } catch (error) {
      console.error("Error al eliminar usuario:", error.response?.data || error);
    }
  };

  const cancelDelete = () => {
    setModalOpen(false);
    setUserToDelete(null);
  };

  if (!user?.isAdmin) {
    return <h1 className={styles.denied}>Acceso denegado</h1>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Administración de usuarios</h1>
      {users.length === 0 ? (
        <p className={styles.noUsers}>No hay usuarios registrados.</p>
      ) : (
        <ul className={styles.userList}>
          {users.map((u) => (
            <li key={u._id} className={styles.userCard}>
              <p>
                <strong>{u.username}</strong> — {u.email}
              </p>
              <button onClick={() =>openDeleteModal(u)} className={styles.deleteButton}>
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
      {modalOpen && userToDelete && (
        <DeleteModal
          username={userToDelete.username}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}

export default AdminUsersPage;
