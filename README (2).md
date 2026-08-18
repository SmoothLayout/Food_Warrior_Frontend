# 🚴‍♂️ FoodWarrior

FoodWarrior is a localized web application designed to streamline food ordering and delivery. Users can browse menus, manage a dynamic shopping cart, authenticate securely with account recovery, and check out seamlessly using the Paystack payment gateway.

## 🔗 Project Links
- **Live Demo Link (GithubI):** https://smoothlayout.github.io/Food_Warrior_Frontend/ 
- **Backend API Link:** https://dashboard.render.com/d/dpg-d9qn54lbedkc73e4rt5g-a
- **Demo Video:** https://www.loom.com/share/f58d910cd79647a2ba5a4d0a5bea04f5

## 🛠️ Features Built
- **Robust Auth Loop:** User registration, password hashing (bcryptjs), secure JWT sessions, login, and security-question profile recovery.
- **Dynamic Cart System:** Real-time state updates for item additions, subtractions, totals, and persistence.
- **Paystack Integration:** Integrated cashout pipeline utilizing Paystack for secure, localized card and bank payments.
- **Cloud Database:** Live PostgreSQL storage infrastructure hosted on Render and managed via Prisma ORM.

## 💻 Tech Stack
- **Frontend:** React, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express.js, Prisma ORM
- **Database:** PostgreSQL (Hosted on Render)
- **Payment Gateway:** Paystack API

## 🚀 Local Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```

2. **Configure Environment Variables:**
   Create a `.env` file in your backend folder:
   ```env
   PORT=5000
   DATABASE_URL="your_postgresql_connection_string"
   JWT_SECRET="your_jwt_signing_secret"
   PAYSTACK_SECRET_KEY="your_paystack_key"
   ```

3. **Install dependencies and start development layers:**
   ```bash
   # In backend directory
   npm install
   npx prisma db push
   npm start

   # In frontend directory
   npm install
   npm run dev
   ```
