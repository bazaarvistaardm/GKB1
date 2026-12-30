import { createRoot } from "react-dom/client";
import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";
import { menus, type Panel } from "./catalog";
import { Header, Shortcuts } from "./Access";
import { Hero } from "./Hero";
import { Calculator } from "./Calculator";
import { About, Footer } from "./Company";
import "./theme.css";

type Show = (panel: Panel, description?: string) => void;
import { guides } from "./guides";
import { ProductPage, Products } from "./ProductPage";
const guide = guides.find((g) =>
  location.pathname.endsWith("/" + g.slug + ".html"),
);
function App() {
  const [plan, select] = useState(0);
  const [content, setContent] = useState<{
    panel: Panel;
    description?: string;
  }>();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (content) dialog.current?.showModal();
  }, [content]);
  const show: Show = (panel, description) => setContent({ panel, description });
  const [title, ...links] = content?.panel ?? menus.login;
  return (
    <>
      <Header show={show} detail={!!guide} />
      <main>
        {guide ? (
          <ProductPage guide={guide} show={show} />
        ) : (
          <>
            <Hero onSip={() => select(0)} />
            <Shortcuts show={show} />
            <Products />
            <Calculator plan={plan} select={select} />
            <About />
          </>
        )}
      </main>
      <Footer />
      <dialog
        ref={dialog}
        aria-labelledby="title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[min(92%,440px)] rounded-[22px] text-inherit p-8 open:animate-[rise_.25s] backdrop:bg-[#082c25a6] backdrop:backdrop-blur-[5px]"
      >
        <button
          aria-label="Close"
          className="absolute top-[18px] right-[18px] p-1.5"
          onClick={() => dialog.current?.close()}
        >
          <X size={20} />
        </button>
        <h3 id="title">{title}</h3>
        <div
          id="options"
          className="*:flex *:justify-between *:w-full *:py-3.5 *:border-t *:border-line"
        >
          {content?.description && <p>{content.description}</p>}
          {links.map(([label, url]) => (
            <a href={url} key={url} onClick={() => dialog.current?.close()}>
              {label}
              <span>↗</span>
            </a>
          ))}
        </div>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
