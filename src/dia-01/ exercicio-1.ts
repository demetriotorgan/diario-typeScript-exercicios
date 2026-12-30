//Instalando e configurando typescript em um novo projeto
//1.Iniciarndo um novo projeto: npm init -y
//2. Instalando as três peças: npm install -D typescript tsx @types/node
//3. Criando o tsconfig.json: npx tsc --init
//4. Configuraçõa mínima:
// {
//   "compilerOptions": {
//     "target": "ES2022",
//     "module": "NodeNext",
//     "moduleResolution": "NodeNext",
//     "strict": true,
//     "esModuleInterop": true,
//     "skipLibCheck": true,
//     "forceConsistentCasingInFileNames": true,
//     "outDir": "dist",
//     "rootDir": "src"
//   },
//   "include": ["src"]
// }

//5.Configurando o package.json
// "type": "module",
// "scripts": {
//   "typecheck": "tsc --noEmit",
//   "build": "tsc"
// }

//6. Iniciar um arquivo typescript: npx tsx src/dia-05/previsao-1.ts
//7. Configurar o package.json em modo dev: npx tsx watch src/dia-05/previsao-1.ts
//8. Iniciar em modo dev: npx tsx watch src/dia-05/previsao-1.ts
//9. Obs: Configurando a checagem de tipo: tsc --noEmit
//10 Obs: O tsx executa sem verificar; o typecheck verifica sem executar

