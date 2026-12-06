# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# fazenda-digital

## Transmissão da câmera

A rota `/camera` consome o proxy same-origin `/api/camera-stream`. Assim, o
navegador não precisa acessar diretamente o host do CV nem depende de CORS.
Se a fonte estiver desligada ou ainda não configurada, a página continua
carregando e mostra o estado de sinal indisponível.

No desenvolvimento local, configure em `.env.local` e execute `npm run dev`:

```dotenv
CV_STREAM_URL=http://127.0.0.1:8081/stream.mjpg
```

Na branch temporária `feat/demo-stream-hardcoded`, o Preview usa um endereço
HTTPS de túnel gravado em `vercel.mjs`, apenas para a demonstração. O endereço
é público e temporário: qualquer pessoa com o link pode ver o replay enquanto o
túnel estiver ligado, e o stream para quando o processo do túnel encerrar. Para
uso contínuo, remova esse endereço e configure `CV_STREAM_URL` no ambiente
Preview ou Production da Vercel com a URL HTTPS completa do serviço de CV,
incluindo `/stream.mjpg`. Se a fonte estiver fora do ar, a página informa que o
sinal está indisponível sem afetar as outras rotas. Se a fonte for um replay,
identifique-a como tal na apresentação. Consulte o
[guia do serviço CV](https://github.com/PED-LCN/fazenda-digital-cv/blob/main/docs/TRANSMISSAO_VIDEO.md).
