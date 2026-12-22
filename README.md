# Kii Farma

Aplicação web para gestão de farmácias, incluindo áreas administrativas e operacionais.

## Tecnologias

- Next.js
- React
- TypeScript
- Tailwind CSS

## Executar localmente

### Pré-requisitos

- Node.js 20 ou superior
- npm

### Instalação

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Comandos disponíveis

```bash
npm run dev      # inicia o ambiente de desenvolvimento
npm run build    # cria a versão de produção
npm run start    # inicia a versão de produção após o build
npm run lint     # executa a verificação de código
```

## Deploy na Vercel

1. Envie o projeto para um repositório Git.
2. Importe o repositório na [Vercel](https://vercel.com).
3. Mantenha as configurações padrão para Next.js.
4. Adicione as variáveis de ambiente necessárias no painel da Vercel, caso existam.
5. Faça o deploy.

As rotas criadas pelo Next.js são publicadas automaticamente pela Vercel e podem ser acessadas diretamente pela URL.

## Variáveis de ambiente

Crie um arquivo `.env.local` para valores usados apenas no seu computador. Esse arquivo não deve ser enviado ao Git.

```env
# EXEMPLO_DE_VARIAVEL=valor
```

