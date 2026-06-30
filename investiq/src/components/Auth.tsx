
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "../App";

interface AuthProps {
  setUser: (user: User) => void;
}

export default function Auth({ setUser }: AuthProps) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<User>({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    setUser(formData);
    navigate("/home");
  };

  const handleRegister = (e?: React.MouseEvent) => {
    setUser(formData);
    navigate("/home");
  };

  return (
    <div className="auth-container">
      <h2>Авторизація</h2>

      <p>Ви можете авторизуватися за допомогою акаунта Google</p>

      <button type="button" className="google-btn">
        Google
      </button>

      <p>
      Або увійти за допомогою ел. пошти та праолю після реєстрації
      </p>

      <form onSubmit={handleLogin}>
        <div className="input-group">
          <label>Електронна пошта</label>

          <input
            name="email"
            type="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Пароль</label>

          <input
            name="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="buttons">
          <button type="submit">УВІЙТИ</button>

          <button type="button" onClick={handleRegister}>
            РЕЄСТРАЦІЯ
          </button>
        </div>
      </form>
    </div>
    
  );
}
