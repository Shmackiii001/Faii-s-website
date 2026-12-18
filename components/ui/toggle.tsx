"use client";
import React, { useEffect, useState } from "react";

function Toggle() {
  const [theme, setTheme] = useState<string>("");

  useEffect(() => {
    let th = localStorage.getItem("theme");
    if (!th) return;

    document.documentElement.classList.add(th);
  }, []);

  useEffect(() => {
     let th = localStorage.getItem("theme");

    if (theme == "") {
      return;
    }
    if (theme == "system") {
      localStorage.removeItem("theme");
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.remove("light");
      return;
    }
    if (theme == "dark") {
      localStorage.theme = "dark";
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      return;
    }
    if (theme == "light") {
      localStorage.theme = "light";

      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      return;
    }
  }, [theme]);
  return (
    <div>
      <select
        className="thm  text-black w-30"
        name="theme"
        id="them"
        onChange={(e) => {
          setTheme(e.target.value);
        }}
      >
        <option value="light">light</option>
        <option value="dark">dark</option>
        <option value="system">system</option>
      </select>
    </div>
  );
}

export default Toggle;
