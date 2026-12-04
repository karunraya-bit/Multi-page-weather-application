
import { useEffect, useState } from "react";

import { Routes, Route, Link } from "react-router";

import Navbar from "./Navbar.jsx";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";

import "./App.css";

function App() {

  // Retrieve the previously selected theme.
  const [theme, setTheme] = useState(() => {

    const savedTheme = localStorage.getItem("weather-theme");

    return savedTheme === "dark" ? "dark" : "light";

  });

  // Save the selected theme.
  useEffect(() => {

    localStorage.setItem("weather-theme", theme);

  }, [theme]);

  // Switch between Dark and Light themes.
  const toggleTheme = () => {

    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );

  };

  return (

    <div className="app-shell" data-theme={theme}>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="page-shell">

        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="*"
            element={

              <section className="content-card">

                <h1>Page Not Found</h1>

                <Link to="/">
                  Return to Home
                </Link>

              </section>

            }
          />

        </Routes>

      </main>

    </div>

  );

}

export default App;
