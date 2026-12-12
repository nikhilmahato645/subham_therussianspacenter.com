"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import s from "./Home.module.css";

export type JumpOption = { label: string; href: string };

/**
 * A dropdown that takes the visitor to a page or a section of this page.
 * With `button`, it waits for the search button; otherwise it goes on change.
 */
export default function JumpSelect({
  options,
  label,
  placeholder,
  button = false,
  className,
}: {
  options: JumpOption[];
  label: string;
  placeholder: string;
  button?: boolean;
  className?: string;
}) {
  const id = useId();
  const router = useRouter();
  const [value, setValue] = useState("");

  const go = (href: string) => {
    if (!href) return;
    if (href.startsWith("#")) {
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", href);
    } else {
      router.push(href);
    }
  };

  return (
    <form
      className={`${s.jump}${button ? ` ${s.jumpBar}` : ""}${className ? ` ${className}` : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        go(value);
      }}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (!button) go(e.target.value);
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.href} value={o.href}>
            {o.label}
          </option>
        ))}
      </select>
      {button ? (
        <button type="submit" aria-label="Go">
          <Search size={22} aria-hidden="true" />
        </button>
      ) : null}
    </form>
  );
}
