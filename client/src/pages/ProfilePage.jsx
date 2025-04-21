import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import styles from "../styles/ProfilePage.module.css";

const CLOUD_NAME = "dgr8lqyzt";
const UPLOAD_PRESET = "profile_upload";

const ProfilePage = () => {
  const { user, token } = useAuth();
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, setValue } = useForm();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = res.data;
        setValue("username", data.username);
        setValue("email", data.email);
        setValue("image", data.image);
        setPreview(data.image);
      } catch (error) {
        console.error("Error cargando perfil:", error);
      }
    };

    fetchProfile();
  }, [token, setValue]);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );
      const data = await res.json();
      setValue("image", data.secure_url);
      setPreview(data.secure_url);
    } catch (error) {
      console.error("Error subiendo imagen:", error);
    }
  };

  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      const res = await axios.put("/me", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Perfil actualizado:", res.data);
      navigate("/tasks")
    } catch (error) {
      console.error("Error actualizando perfil:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <Navigate to="/login" />;

  return (
    <div className={styles.profileContainer}>
      <h2 className={styles.title}>Mi Perfil</h2>
  
      <div className={styles.profileImage}>
        <img src={preview} alt="Perfil" className={styles.avatar} />
      </div>
  
      <form onSubmit={handleSubmit(onSubmit)} className={styles.profileForm}>
        <div className={styles.formGroup}>
          <label>Imagen de perfil:</label>
          <input type="file" onChange={handleImageChange} />
        </div>
  
        <div className={styles.formGroup}>
          <label>Nombre:</label>
          <input type="text" {...register("username")} />
        </div>
  
        <div className={styles.formGroup}>
          <label>Email:</label>
          <input type="email" {...register("email")} />
        </div>
  
        <input type="hidden" {...register("image")} />
  
        <button type="submit" disabled={loading} className={styles.submitButton}>
          {loading ? "Guardando..." : "Guardar cambios"}
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;
