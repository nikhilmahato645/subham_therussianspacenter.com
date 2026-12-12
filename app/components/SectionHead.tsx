type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** Heading level — H2 by default; the page's single H1 lives in its hero. */
  as?: "h2" | "h3";
};

export default function SectionHead({ eyebrow, title, intro, align = "center", tone = "light", as = "h2" }: Props) {
  const H = as;
  return (
    <div className={`shead shead--${align} shead--${tone}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <H className="shead__title">{title}</H>
      {intro ? <p className="shead__intro">{intro}</p> : null}
    </div>
  );
}
