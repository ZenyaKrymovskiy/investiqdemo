
import { useNavigate } from "react-router-dom";
import type { User } from "../App";

interface HeaderProps {
  user: User;
  logout: () => void;
}

export default function Header({ user, logout }: HeaderProps) {
  const navigate = useNavigate();

  const firstLetter =
    user && user.name && user.name.length > 0
      ? user.name[0].toUpperCase()
      : "?";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="header">
      <img src="" alt="InvestIQ" className="logo" />

      <div className="user-info">
        {user.avatar ? (
          <img src={user.avatar} alt={user.name} className="avatar" />
        ) : (
          <div className="avatar">{firstLetter}</div>
        )}

        <span>{user.name}</span>

        <button onClick={handleLogout}>Вийти</button>
      </div>
    </header>
  );
}
