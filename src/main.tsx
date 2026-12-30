import { createRoot } from "react-dom/client";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { menus, products, type Panel } from "./catalog";
import { Header, Shortcuts } from "./Access";
import { Hero } from "./Hero";
import { Calculator } from "./Calculator";
import { About, Footer } from "./Company";
import "./theme.css";

type Show = (panel: Panel, description?: string) => void;
function Products({ show }: { show: Show }) {
  return (
    <section id="products" className="wrap section-pad">
      <div className="label">Our products</div>
      <h2>Ways to invest and protect</h2>
      <div
        id="cards"
        className="grid grid-cols-5 gap-4 max-[1101px]:grid-cols-3 max-[741px]:grid-cols-2 max-[741px]:gap-2.5"
      >
        {products.map(([name, Icon, description, key]) => (
          <button
            key={name}
            className="border border-line rounded-[18px] flex-wrap p-[22px] text-left font-[750] hover:bg-[#eef9f3] hover:-translate-y-1 max-[741px]:p-3.5 max-[741px]:text-[14px]"
            onClick={() => {
              const [, ...links] = key ? menus[key] : ([name] as Panel);
              show(
                [name, ...links, ["Contact GKB Capital", "#contact"]],
                description,
              );
            }}
          >
            <Icon className="tile-icon" strokeWidth={1.8} />
            <ArrowUpRight size={20} className="ml-auto text-[#488071]" />
            <span className="w-full mt-3">{name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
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
      <Header show={show} />
      <main>
        <Hero onSip={() => select(0)} />
        <Shortcuts show={show} />
        <Products show={show} />
        <Calculator plan={plan} select={select} />
        <About />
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
