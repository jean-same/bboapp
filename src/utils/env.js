const prodHost = "https://portail.boostbilletterie.fr";
const localHost = "https://localhost:8000";

export const isDevelopment = process.env.NODE_ENV === "development";

export const host = !isDevelopment ? prodHost : prodHost;
