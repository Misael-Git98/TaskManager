import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "../styles/RegisterPage.module.css";

function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { signup, isAuthenticated, errors: registerErrors } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate("/tasks");
  }, [isAuthenticated, navigate]);

  const onSubmit = handleSubmit(async (values) => {
    signup(values);
  });

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        {registerErrors.map((error, i) => (
          <div className={styles.error} key={i}>{error}</div>
        ))}

        <h1 className={styles.title}>Registro</h1>

        <form onSubmit={onSubmit}>
          <input
            className={styles.input}
            type="text"
            {...register("username", { required: true })}
            placeholder="Nombre"
          />
          {errors.username && <p className={styles.error}>Se requiere nombre.</p>}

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
          {errors.password && <p className={styles.error}>Se requiere contraseña.</p>}

          <button className={styles.button} type="Submit">Registrar</button>
        </form>

        <p className={styles.redirect}>
          ¿Ya tienes una cuenta? <Link to="/login">Iniciar sesión</Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
