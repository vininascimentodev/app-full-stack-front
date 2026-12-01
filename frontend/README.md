# StockUp Mobile — Frontend

Aplicativo mobile de controle de estoque feito com React Native, Expo, TypeScript e Expo Router. O app consome a API REST do StockUp Backend.

## Requisitos
- Node.js 18+
- Expo Go instalado no celular (ou emulador Android/iOS)
- Backend StockUp em execução

## Instalação e execução
1. Clone este repositório e entre na pasta `frontend`.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie `.env` a partir de `.env.example` e configure `EXPO_PUBLIC_API_URL`:
   - Android Emulator: `http://10.0.2.2:3000/api`
   - iOS Simulator: `http://localhost:3000/api`
   - Celular físico: `http://IP_LOCAL_DO_SEU_COMPUTADOR:3000/api` (celular e PC na mesma rede Wi-Fi)
4. Inicie Expo:
   ```bash
   npx expo start
   ```
5. Leia o QR Code pelo Expo Go ou escolha `a` (Android) / `i` (iOS simulator).

## Recursos
- Dashboard com valor estimado, quantidade de produtos/unidades e alerta de estoque baixo.
- Pesquisa por nome, descrição ou categoria.
- Criar, editar e excluir produto (CRUD completo).
- Formulário com validação básica e confirmação antes de excluir.
- Atualização da lista após alterações e pull-to-refresh.

## Dica para demonstração
Deixe o backend ligado, abra o aplicativo, cadastre um produto, edite a quantidade/preço, pesquise pelo produto e exclua-o para demonstrar as quatro operações CRUD.
