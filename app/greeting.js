"use server";

function normalize(name) {
  return name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim()
    .split(/\s+/)[0]
    .replace(/^h/, "");
}

export async function greeting(form) {
  const name = String(form.get("name") || "")
    .trim()
    .replace(/\s+/g, " ");
  if (!/^\p{L}[\p{L}\p{M} ’'-]{0,59}$/u.test(name))
    return { error: "Escreve seu nome usando letras, por favor." };
  const special = normalize(process.env.NOME_ESPECIAL || "Hortencia");
  if (special && normalize(name) === special)
    return {
      name,
      special: true,
      message:
        "Muito obrigado por ter sido uma das amizades mais legais que fiz esse ano. Espero que a gente tenha ainda mais momentos juntos em 2027.",
      extra:
        "E se eu pudesse escolher como começar o ano, já sei de quem eu ia querer a companhia. ❤️",
    };
  return {
    name,
    message:
      "Muito obrigado pela sua amizade! Que em 2027 a gente tenha ainda mais histórias pra contar e motivos pra rir juntos.",
  };
}
