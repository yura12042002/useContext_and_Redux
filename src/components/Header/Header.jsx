import React from "react";
import { NavLink } from "react-router-dom";
import style from "../Header/Header.module.scss";
import clsx from "clsx";
import { useTheme } from "../../hooks/useTheme";
import { useLang } from "../../hooks/useLanguege";
const Header = () => {
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang } = useLang();

  return (
    <header className={clsx(style.header, theme)}>
      <NavLink className={`${style.decoration} ${theme}`}>Demo App</NavLink>
      <nav>
        <ul className={clsx(style.decoration, style.size)}>
          <li className={style.size}>
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                clsx(style.decoration, theme, isActive ? style.active : "")
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/profile"}
              className={({ isActive }) =>
                clsx(style.decoration, theme, isActive ? style.active : "")
              }
            >
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/settings"}
              className={({ isActive }) =>
                clsx(style.decoration, theme, isActive ? style.active : "")
              }
            >
              Settings
            </NavLink>
          </li>
        </ul>
      </nav>
      <div>
        <select style={{ fontSize: '20px' }} value={lang} onChange={(e) => toggleLang(e.target.value)}>
          <option value={'en'}>EN</option>
          <option value={'ru'}>RU</option>
        </select>
        <button onClick={toggleTheme} style={{ fontSize: '20px' }}> {theme} </button>
      </div>
    </header>
  );
};

export default Header;


// - `select` языка передаёт значение в `toggleLang`, но `toggleLang` не принимает параметры.
// - Логика языка не синхронизирована с i18n.