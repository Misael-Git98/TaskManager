import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import styles from "../styles/NavBar.module.css";

function NavBar() {
  const { isAuthenticated, logout, user } = useAuth();

  useEffect(() => {}, [user]);

  return (
    <nav className={styles.navbar}>
      <Link to={isAuthenticated ? "/tasks" : "/"} className={styles.logo}>
        <h1>Tasks Manager</h1>
      </Link>
      <ul className={styles.navLinks}>
        {isAuthenticated ? (
          <>
            <li className={styles.navItem}>Bienvenido {user.username}</li>
            {user?.isAdmin && (
              <li className={styles.navItem}>
                <Link to="/admin/users" className={styles.navLink}>Panel admin</Link>
              </li>
            )}
            <li className={styles.navItem}>
              <Link to="/add-task" className={styles.navLink}>Nueva tarea</Link>
            </li>
            <li className={styles.navItem}>
              <Link to="/me" className={styles.navLink}>Perfil</Link>
            </li>
            <li className={styles.navItem}>
              <Link to="/" onClick={logout} className={styles.navLink}>
                Salir
              </Link>
            </li>
          </>
        ) : (
          <>
            <li className={styles.navItem}>
              <Link to="/login" className={styles.navLink}>Inicio</Link>
            </li>
            <li className={styles.navItem}>
              <Link to="/register" className={styles.navLink}>Registro</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default NavBar;

