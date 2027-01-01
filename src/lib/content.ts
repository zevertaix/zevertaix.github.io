import { profile } from "@/data/profile";

/** A detail that still has to be written. Replace todo("...") with a plain string. */
export type Todo = { todo: string };
export type Editable = string | Todo;

export const todo = (hint: string): Todo => ({ todo: hint });

/** Drops unwritten items when profile.showPlaceholders is off. */
export const visible = (items: Editable[]) =>
  profile.showPlaceholders ? items : items.filter((item) => typeof item === "string");
