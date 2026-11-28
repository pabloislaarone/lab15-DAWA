# Lab 15 - Mini Marketplace (Node.js + Next.js)

## Estructura

```
lab15-DAWA/
├── backend-marketplace/            # API REST: Express + Sequelize (MySQL en Railway)
│   ├── src/
│   │   ├── config/                 # database.js, roles.js
│   │   ├── controllers/            # auth, product, category
│   │   ├── middlewares/auth.js     # verifyToken (JWT) y requireRole
│   │   ├── models/                 # Role, User, Category, Product + relaciones (index.js)
│   │   ├── routes/                 # /api/auth, /api/products, /api/categories
│   │   ├── seeders/initialData.js  # roles, categorías y usuarios de prueba
│   │   ├── app.js
│   │   └── server.js
│   ├── seed.sql                    # productos de prueba
│   └── .env.example
└── frontend-marketplace/           # Next.js (App Router + Tailwind)
    ├── src/
    │   ├── actions/                # server actions: auth y productos
    │   ├── app/
    │   │   ├── admin/page.tsx
    │   │   ├── login/page.tsx
    │   │   ├── register/page.tsx
    │   │   ├── products/[id]/page.tsx
    │   │   ├── layout.tsx
    │   │   └── page.tsx            # listado + filtro por categoría
    │   ├── components/
    │   ├── lib/                    # sesión (cookie + JWT), fetch al API
    │   ├── types/
    │   └── proxy.ts                # protección de rutas por rol
    └── .env.example
```

## Cómo iniciar

Backend (puerto 3001):

```bash
cd backend-marketplace
cp .env.example .env      # credenciales de Railway, JWT_SECRET y FRONTEND_URL
npm install
npm run dev
```

Al arrancar crea las tablas, los roles, las categorías y los usuarios de prueba. Luego se puede ejecutar `seed.sql` en Railway para cargar productos.

Frontend (puerto 3000):

```bash
cd frontend-marketplace
cp .env.example .env.local   # API_URL y la misma JWT_SECRET del backend
npm install
npm run dev
```

- http://localhost:3000/login
- http://localhost:3000
- http://localhost:3000/admin
