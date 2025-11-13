React + Vite

Yeh project React ko Vite ke saath chalane ka ek simple aur fast setup deta hai. Isme HMR (Hot Module Replacement) already included hota hai, jisse development time me changes turant browser me dikh jaate hain. Saath hi basic ESLint rules bhi pehle se set hote hain.

Available Plugins (React ke liye)

Vite React use karne ke liye do official plugins provide karta hai:

@vitejs/plugin-react
Yeh plugin Babel use karta hai (ya phir oxc, agar aap Rolldown bundler use kar rahe ho). Iske through Fast Refresh support milta hai.

@vitejs/plugin-react-swc
Yeh version SWC compiler use karta hai jo kaafi fast hai, especially JavaScript/TypeScript ke liye.

React Compiler

Is template me React Compiler by default enable nahi hota, kyunki kabhi-kabhi yeh build aur dev performance ko slow kar sakta hai.
Agar tumhe React Compiler use karna ho, toh is guide ko follow kar sakti ho:
https://react.dev/learn/react-compiler/installation

ESLint Ko Expand Karna

Agar aap production-level application bana rahi ho, toh humesha suggest kiya jata hai ki TypeScript + stronger ESLint rules ka setup use karo.
Iske liye aap React + TypeScript template dekh sakti ho:
https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts