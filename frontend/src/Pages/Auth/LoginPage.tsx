import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";
import { useState } from "react";
import type { LoginForm } from "../../types/Auth.types";

import { useAuth } from "../../context/userContext";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { loginHandle } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  async function onSubmit(data: LoginForm) {
    const response = await loginHandle(data);
    if (response === true) {
      navigate("/feed");
    }
  }

  return (
    <div className="bg">
      <Link to="/">
        <button className="back" type="button">
          {"< Назад"}
        </button>
      </Link>

      <div className="registrationForm">
        <header className="header">
          <div className="logoName">
            <img className="logo" src="public/favicon.png" alt="relay." />
            <h1>relay.</h1>
          </div>
          <h1 className="welcome">Йооооу,</h1>
          <h1 className="welcome">мы скучали!</h1>
          <p className="already">
            Впервые здесь? <Link to="/registration">Создать аккаунт</Link>
          </p>
        </header>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="formInput">
            <input
              className="input"
              {...register("email", {
                required: "Почта не может быть пустой",
              })}
              placeholder="email..."
            />
            <input
              type={showPassword ? "text" : "password"}
              className="input password"
              {...register("password", {
                required: "Пароль не может быть пустой",
                minLength: {
                  value: 8,
                  message: "Пароль должен быть больше 8-ми символов",
                },
              })}
              placeholder="password..."
            ></input>
            <p
              className="showPassword"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? "Скрыть пароль" : "Показать пароль"}
            </p>
          </div>
          <div className="formErrors">
            {errors.email && <p className="error">{errors.email.message}</p>}
            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}
          </div>
          <div className="formButtons">
            <button type="submit">Войти</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
