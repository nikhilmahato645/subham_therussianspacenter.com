import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Img from "./Img";
import type { AreaLink } from "../lib/location";

export default function AreaGrid({ areas }: { areas: AreaLink[] }) {
  return (
    <div className="areas">
      {areas.map((a) => (
        <Link key={a.path} href={a.path} className="area">
          <div className="area__img">
            <Img name={a.image} alt={`${a.label} — The Russian Spa Center`} sizes="(max-width: 640px) 100vw, 33vw" />
          </div>
          <div className="area__body">
            <span className="area__meta">{a.meta}</span>
            <h3>
              {a.label} <ArrowUpRight size={18} aria-hidden="true" />
            </h3>
            <p>{a.teaser}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
