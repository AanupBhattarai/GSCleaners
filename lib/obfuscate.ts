const EMAIL_USER = "contact";
const EMAIL_DOMAIN = "gscleaners.org";

export const buildEmail = () => `${EMAIL_USER}@${EMAIL_DOMAIN}`;
export const buildMailto = () => `mailto:${buildEmail()}`;

export const PHONE_NUMBERS = {
  primary: "7789287655",
  secondary: "6723892871",
} as const;

export const formatPhone = (digits: string) =>
  `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;

export const buildTel = (digits: string) => `tel:${digits}`;
