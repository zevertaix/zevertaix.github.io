export type Social = {
  id: "email" | "linkedin" | "github";
  label: string;
  /** Email: the address only. Others: the full URL. null means not set yet, and no link is shown. */
  value: string | null;
};

export const socials: Social[] = [
  { id: "email", label: "Email", value: "vladmagdiuk@gmail.com" },
  { id: "linkedin", label: "LinkedIn", value: "https://www.linkedin.com/in/vlad-mahdiuk-686730216/" },
  { id: "github", label: "GitHub", value: "https://github.com/zevertaix" },
];

export const socialHref = (social: Social) =>
  social.value && (social.id === "email" ? `mailto:${social.value}` : social.value);

export const activeSocials = socials.filter((social) => social.value);
