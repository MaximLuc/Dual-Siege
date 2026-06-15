import { BookOpen, Home, Layers, LogIn, Shield, Skull, UserPlus } from "lucide-react";
import { NavLink } from "react-router-dom";

const mainNavItems = [
  { to: "/", label: "Главная", icon: Home },
  { to: "/how-to-play", label: "Как играть", icon: BookOpen },
  { to: "/catalog?type=towers", label: "Башни", icon: Shield },
  { to: "/catalog?type=monsters", label: "Монстры", icon: Skull },
  { to: "/collection", label: "Коллекция", icon: Layers },
];

const authNavItems = [
  { to: "/login", label: "Войти", icon: LogIn },
  { to: "/register", label: "Регистрация", icon: UserPlus },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__crest">DS</div>
        <div>
          <p className="sidebar__eyebrow">Collection Hub</p>
          <h1>Dual Siege</h1>
        </div>
      </div>

      <nav className="sidebar__nav" aria-label="Главное меню">
        {mainNavItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              isActive ? "sidebar__link sidebar__link--active" : "sidebar__link"
            }
          >
            <item.icon size={22} strokeWidth={1.8} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <nav className="sidebar__auth" aria-label="Авторизация">
        {authNavItems.map((item) => (
          <NavLink key={item.label} to={item.to} className="sidebar__link sidebar__link--muted">
            <item.icon size={21} strokeWidth={1.8} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
