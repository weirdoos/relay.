import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import "./Auth.css";
import { useState } from "react";
import type { RegistrationForm } from "../../types/Auth.types";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  //const [isAcceptedCookie, setIsAcceptedCookie] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationForm>();

  const onSubmit = (data: RegistrationForm) => {
    console.log(data);
  };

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
          <h1 className="welcome">добро пожаловать!</h1>
          <p className="already">
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </p>
        </header>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="formInput">
            <input
              className="input"
              {...register("username", {
                required: "Имя не может быть пустым",
              })}
              placeholder="username..."
            />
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
            />

            <p
              className="showPassword"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? "Скрыть пароль" : "Показать пароль"}
            </p>
          </div>
          <div className="formErrors">
            {errors.username && (
              <p className="error">{errors.username.message}</p>
            )}
            {errors.email && <p className="error">{errors.email.message}</p>}
            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}
          </div>
          <div className="formButtons">
            <button type="submit">Создать аккаунт</button>
          </div>

          <div className="formPolitic">
            <p>
              Нажимая кнопку <strong>создать аккаунт</strong> вы соглашаетесь с
              политикой конфиденциальности{" "}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
