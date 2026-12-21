import { useEffect, useState } from "react";

//Esta función se encarga de cambiar dentro del localStorage el theme. No toca el color de la página, solo el valor que ocupa el data-theme.
export default function useTheme() {
  const [theme, setTheme] = useState("light");

  //useEffect para pillar el tema (claro u oscuro) que el dispositivo tiene guardado.
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      setTheme("dark");
    }
  }, []);

  //Callback para poner en el localStorage del tema al que cambia.
  const toggleTheme = () => {
    if (theme === "dark") {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
      setTheme("light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      setTheme("dark");
    }
  };

  return [theme, toggleTheme];
}
