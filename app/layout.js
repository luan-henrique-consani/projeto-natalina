import "@fontsource/great-vibes/latin.css";
import "@fontsource-variable/cormorant-garamond/index.css";
import "@fontsource-variable/manrope/index.css";
import "./style.css";

export const metadata = {
  title: "Feliz Natal! • 2026",
  description: "Um recadinho de Natal do Luan pra você.",
  other: {
    segredo: "Se você leu isso aqui é porque eu realmente gosto de você.",
  },
};

export default function Layout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
