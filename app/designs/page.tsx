"use client";
import { useState } from "react";
import { options } from "../options";
import { ArrowUpRight, Layers3 } from "lucide-react";
export default function Gallery() {
  const [mobile, setMobile] = useState(false);
  return (
    <main className="gallery">
      <div className="between">
        <strong className="logo">
          <Layers3 />
          Prepverse
        </strong>
        <a href="/">Open student dashboard</a>
      </div>
      <h1>Five ways to practise.</h1>
      <p>
        Open a concept and try it. Use the letters at the top to switch designs.
        All progress shown is sample data.
      </p>
      <div className="previewToggle" role="group" aria-label="Preview size">
        <button aria-pressed={!mobile} onClick={() => setMobile(false)}>
          Desktop
        </button>
        <button aria-pressed={mobile} onClick={() => setMobile(true)}>
          Phone
        </button>
      </div>
      <div className={mobile ? "galleryGrid phones" : "galleryGrid"}>
        {options.map(({ id, name, lead, detail }, i) => (
          <a key={id} href={"/" + id + "/"}>
            <img
              alt={name + (mobile ? " phone" : " desktop") + " preview"}
              src={"/previews/" + id + (mobile ? "-phone" : "") + ".webp"}
              width="1360"
              height="860"
            />
            <div>
              <span className="between">
                <strong>
                  {"ABCDE"[i]} · {name}
                </strong>
                <ArrowUpRight />
              </span>
              <h2>{lead}</h2>
              <p>{detail}</p>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
