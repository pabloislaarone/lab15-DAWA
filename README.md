# Lab 15 - Mini Marketplace (Node.js + Next.js)

## Estructura

```
lab15-DAWA/
├── backend-marketplace/        # API REST con Express + Sequelize (MySQL en Railway)
│   ├── src/
│   │   ├── config/database.js
│   │   ├── controllers/product.controller.js
│   │   ├── models/Product.js
│   │   ├── routes/products.js
│   │   ├── app.js
│   │   └── server.js
│   ├── seed.sql                # datos de prueba
│   └── .env.example
└── frontend-marketplace/       # Next.js (App Router + Tailwind)
    ├── src/
    │   ├── app/
    │   │   ├── admin/page.tsx
    │   │   ├── products/[id]/page.tsx
    │   │   ├── layout.tsx
    │   │   └── page.tsx
    │   ├── components/  (Navbar, Footer)
    │   └── types/product.ts
    └── .env.example
```

## Cómo iniciar

Backend (puerto 3001):

```bash
cd backend-marketplace
cp .env.example .env      # completar con las credenciales de Railway
npm install
npm run dev
```

Con el backend levantado una vez (crea la tabla), ejecutar `seed.sql` en la base de Railway.

Frontend (puerto 3000):

```bash
cd frontend-marketplace
npm install
npm run dev
```

- http://localhost:3000
- http://localhost:3000/admin
