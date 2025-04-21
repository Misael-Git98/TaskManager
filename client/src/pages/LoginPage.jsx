import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import styles from "../styles/LoginPage.module.css";

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { signin, errors: signinErrors, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const onSubmit = handleSubmit((data) => {
    signin(data);
  });

  useEffect(() => {
    if (isAuthenticated) navigate("/tasks");
  }, [isAuthenticated]);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        {signinErrors.map((error, i) => (
          <div className={styles.error} key={i}>{error}</div>
        ))}

        <h1 className={styles.title}>Iniciar sesión</h1>

        <form onSubmit={onSubmit}>
          <input
            className={styles.input}
            type="email"
            {...register("email", { required: true })}
            placeholder="Email"
          />
          {errors.email && <p className={styles.error}>Se requiere email.</p>}

          <input
            className={styles.input}
            type="password"
            {...register("password", { required: true })}
            placeholder="Contraseña"
          />
          {errors.password && (
            <p className={styles.error}>Se requiere contraseña.</p>
          )}

          <button className={styles.button} type="Submit">Iniciar</button>
        </form>

        <p className={styles.redirect}>
          ¿No tienes una cuenta? <Link to="/register">Registrar</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
