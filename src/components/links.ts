/** True only for a usable http(s) link, so empty/placeholder values never become broken buttons. */
export const isLink = (v: string | null | undefined): v is string => !!v && /^https?:\/\//i.test(v.trim());
