# Navigation

Projeto React Native (Expo) com foco em navegação utilizando **React Navigation**. O app demonstra três tipos de navegação: Drawer, Bottom Tab e Native Stack.

## Tecnologias

- **Expo** ~54.0.33
- **React Native** 0.81.5
- **React Navigation** 7.x
- **TypeScript** ~5.9.2
- **react-native-gesture-handler**
- **react-native-reanimated**

## Tipos de Navegação

| Tipo             | Arquivo                       | Descrição                        |
| ---------------- | ----------------------------- | -------------------------------- |
| **Drawer**       | `src/routes/DrawerRoutes.tsx` | Menu lateral com ícones e labels |
| **Bottom Tab**   | `src/routes/BottomRoutes.tsx` | Abas na parte inferior           |
| **Native Stack** | `src/routes/StackRoutes.tsx`  | Pilha nativa de telas            |

A rota atualmente ativa no app é a **Drawer** (configurada em `src/routes/index.tsx`).

## Telas

| Tela        | Arquivo               | Descrição                                                        |
| ----------- | --------------------- | ---------------------------------------------------------------- |
| **Home**    | `src/app/Home.tsx`    | Tela inicial com navegação para Product                          |
| **Product** | `src/app/Product.tsx` | Tela de detalhe do produto (recebe `id` opcional como parâmetro) |

## Componentes

- **ButtonIcon** (`src/components/ButtonIcon.tsx`) - Botão com ícone MaterialIcons
- **Header** (`src/components/Header.tsx`) - Container com layout flex row para cabeçalho
- **Title** (`src/components/TItle.tsx`) - Texto estilizado com tamanho 22px e peso 700

## Estrutura

```
src/
├── app/
│   ├── Home.tsx
│   └── Product.tsx
├── components/
│   ├── ButtonIcon.tsx
│   ├── Header.tsx
│   └── TItle.tsx
├── routes/
│   ├── index.tsx
│   ├── DrawerRoutes.tsx
│   ├── BottomRoutes.tsx
│   └── StackRoutes.tsx
├── types/
│   └── navigation.d.ts
```

## Scripts

```bash
npm start        # Inicia o Expo com dev-client
npm run android  # Executa no Android
npm run ios      # Executa no iOS
npm run web      # Inicia no navegador
```

## Tipagem

As rotas são tipadas com parâmetros definidos por interface:

- `DrawerRouteList`: `home` (sem parâmetros) e `product` (com `id?: string`)
- `BottomRouteList`: `home` (sem parâmetros) e `product` (com `id?: string`)
- `StackRoutesList`: `home` (sem parâmetros) e `product` (com `id?: string`)
