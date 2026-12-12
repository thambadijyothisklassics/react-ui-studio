import { useEffect, useState } from "react";
import "./App.css";

import HeroSections from "./pages/HeroSections";
import Cards from "./pages/Cards";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Animations from "./pages/Animations";

const pages = [
  {
    id: "heroes",
    title: "Hero Sections",
    Component: HeroSections,
  },
  {
    id: "cards",
    title: "Cards",
    Component: Cards,
  },
  {
    id: "login",
    title: "Login",
    Component: Login,
  },
  {
    id: "registration",
    title: "Registration",
    Component: Registration,
  },
  {
    id: "animations",
    title: "Animations",
    Component: Animations,
  },
];

function currentPage() {
  return (
    pages.find((p) => `#/${p.id}` === location.hash) ??
    pages[0]
  );
}

export default function App() {
  const [page, setPage] = useState(currentPage);

  useEffect(() => {
    const change = () => {
      setPage(currentPage());
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", change);

    return () =>
      window.removeEventListener("hashchange", change);
  }, []);

  const Page = page.Component;

  return (
    <>
      <header className="nav">
        <a className="brand" href="#/heroes">
          <span>✦</span> UI Studio
        </a>

        <nav aria-label="Categories">
          {pages.map((p) => (
            <a
              key={p.id}
              className={page.id === p.id ? "active" : ""}
              aria-current={
                page.id === p.id ? "page" : undefined
              }
              href={`#/${p.id}`}
            >
              {p.title}
            </a>
          ))}
        </nav>
      </header>

      <main className="shell">
        <Page key={page.id} />
      </main>
    </>
  );
}