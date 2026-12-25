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
  const first = normalize(name);
  if (first === "bruno")
    return {
      name: "Pai",
      special: true,
      family: true,
      message: "Feliz Natal, pai! Queria muito que você estivesse aqui com a gente hoje. Faz falta poder te dar aquele abraço apertado e sentar do seu lado pra conversar sem pressa.",
      extra: "Enquanto esse abraço não chega, fica sabendo que, mesmo de longe, você tá aqui com a gente em pensamento. Tô com saudade. Te amo, pai! ❤️",
    };
  if (first === "dayane")
    return {
      name: "Mãe",
      special: true,
      family: true,
      message: "Feliz Natal, mãe! Peço a Deus que te dê uma vida longa e próspera, com muita saúde, paz e tempo pra realizar tudo o que você sonha.",
      extra: "Quero passar muitos e muitos Natais ao seu lado e poder cuidar de você com o mesmo carinho que você sempre cuidou de mim. Eu te amo muito, mãe! ❤️",
    };
  const special = normalize(process.env.NOME_ESPECIAL || "Hortencia");
  if (special && first === special)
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
    gustavo: first === "gustavo",
    message:
      "Muito obrigado pela sua amizade! Que em 2027 a gente tenha ainda mais histórias pra contar e motivos pra rir juntos.",
  };
}
