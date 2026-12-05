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

A rota `/camera` exibe os quadros MJPEG do CV. No desenvolvimento local,
configure a variável abaixo em `.env.local` e execute `npm run dev`.

```dotenv
VITE_CV_STREAM_URL=http://127.0.0.1:8081/stream.mjpg
```

Na Vercel, defina `VITE_CV_STREAM_URL` para o ambiente Preview ou Production
com a URL HTTPS completa do serviço de CV, incluindo `/stream.mjpg`. Faça um
novo deploy após alterar o valor. Abra a URL direta no navegador antes de
testar a página. Se a fonte for um replay, identifique-a como tal na apresentação.
A variável é pública e deve conter somente o endereço. Consulte o
[guia do serviço CV](https://github.com/PED-LCN/fazenda-digital-cv/blob/feat/streaming-mjpeg/docs/TRANSMISSAO_VIDEO.md).
