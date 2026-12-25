# Natal 2026

Cartão em Next.js com fontes locais e animações em Canvas. Não precisa de banco de dados.

## Rodar localmente

Use Node.js 22 e execute `npm ci` e `npm run dev`. Abra http://localhost:3000.

## Personalizar

- Em `app/page.js`, edite a carta, assinatura e lembrete de aniversário.
- Em `app/greeting.js`, edite os dois recados finais. O nome padrão é Hortencia. Para trocar, defina `NOME_ESPECIAL=Hortencia` com o novo primeiro nome no arquivo local `.env.local` ou nas variáveis do projeto na Vercel. Reinicie o servidor ou faça um novo deploy.
- A comparação usa o primeiro nome, ignora acentos, diferenças de caixa e o H inicial. Qualquer pessoa que digitar o nome poderá abrir o recado especial.
- Em `app/layout.js`, a tag meta de nome segredo é pública para quem inspecionar o HTML. Se o repositório for público, todo o código também fica visível.

## Publicar na Vercel

Envie o projeto para um repositório Git, importe-o como projeto Next.js na Vercel e mantenha as configurações padrão de build. O formulário usa uma Server Action, então mantenha o servidor Next.js habilitado.

## Validar

Execute `npm run build` e depois `npm start -- -p 3018 -H 127.0.0.1`. Em outro terminal, rode `npm test` com o Google Chrome instalado e o nome especial padrão.
