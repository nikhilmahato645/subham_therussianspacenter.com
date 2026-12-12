import Breadcrumb from "./Breadcrumb";

type Props = { crumb: string; eyebrow?: string; title: React.ReactNode; lead?: string; children?: React.ReactNode };

/** Compact dark hero for inner pages (about, contact, legal). */
export default function PageHero({ crumb, eyebrow, title, lead, children }: Props) {
  return (
    <section className="hero page-hero">
      <div className="container">
        <Breadcrumb items={[{ name: crumb }]} />
        {eyebrow ? (
          <p className="hero__pill page-hero__pill">
            <span className="dot" /> {eyebrow}
          </p>
        ) : null}
        <h1>{title}</h1>
        {lead ? <p className="hero__lead">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}
