\# 💸 SpendSmart Frontend



An \*\*Angular 21 Single Page Application\*\* for the SpendSmart Personal Finance Management System. Provides a clean, responsive UI to manage expenses, budgets, income, analytics, and notifications — all connected to the SpendSmart microservices backend.



\---



\## 📌 Table of Contents



\- \[Tech Stack](#tech-stack)

\- \[Features](#features)

\- \[Project Structure](#project-structure)

\- \[Prerequisites](#prerequisites)

\- \[Getting Started](#getting-started)

\- \[Environment Configuration](#environment-configuration)

\- \[Backend Services Required](#backend-services-required)

\- \[Branch Strategy](#branch-strategy)

\- \[Author](#author)



\---



\## 🛠️ Tech Stack



| Technology | Purpose |

|---|---|

| \*\*Angular 21\*\* | Core frontend framework |

| \*\*TypeScript 5.9\*\* | Language |

| \*\*RxJS 7.8\*\* | Reactive state \& HTTP handling |

| \*\*Angular SSR\*\* | Server-side rendering |

| \*\*Angular Router\*\* | Client-side routing |

| \*\*Angular Guards\*\* | Route protection |

| \*\*Google OAuth2\*\* | Social login |

| \*\*Prettier\*\* | Code formatting |

| \*\*Vitest\*\* | Unit testing |



\---



\## ✨ Features



\- 🔐 \*\*Authentication\*\* — Login, Register, Google OAuth2

\- 📊 \*\*Dashboard\*\* — Overview of finances at a glance

\- 💸 \*\*Expenses\*\* — Add, view, filter, and manage expenses

\- 💰 \*\*Income\*\* — Track income sources

\- 🗂️ \*\*Categories\*\* — Manage expense \& income categories

\- 📅 \*\*Budgets\*\* — Set and monitor budgets

\- 🔁 \*\*Recurring\*\* — Handle recurring transactions

\- 📈 \*\*Analytics\*\* — Visual reports and spending insights

\- 🔔 \*\*Notifications\*\* — Real-time financial alerts

\- 👤 \*\*Profile\*\* — User profile management

\- 🛡️ \*\*Admin\*\* — Admin panel



\---



\## 📁 Project Structure



```

spendsmart-final/

│

├── src/

│   ├── app/

│   │   ├── core/                  # Core module

│   │   │   ├── config/            # App configuration

│   │   │   ├── guards/            # Route guards (auth)

│   │   │   ├── interceptors/      # HTTP interceptors (JWT)

│   │   │   ├── models/            # TypeScript interfaces/models

│   │   │   ├── services/          # API services

│   │   │   └── utils/             # Utility functions

│   │   │

│   │   ├── layout/                # Layout components

│   │   │   ├── header/

│   │   │   ├── sidebar/

│   │   │   └── main-layout/

│   │   │

│   │   ├── pages/                 # Feature pages

│   │   │   ├── auth/              # Login \& Register

│   │   │   ├── dashboard/         # Main dashboard

│   │   │   ├── expenses/          # Expense management

│   │   │   ├── income/            # Income management

│   │   │   ├── budgets/           # Budget management

│   │   │   ├── categories/        # Category management

│   │   │   ├── recurring/         # Recurring transactions

│   │   │   ├── analytics/         # Analytics \& reports

│   │   │   ├── notifications/     # Notifications

│   │   │   ├── profile/           # User profile

│   │   │   ├── admin/             # Admin panel

│   │   │   └── landing/           # Landing page

│   │   │

│   │   └── shared/                # Shared components

│   │

│   └── environments/              # Environment configs

│

├── public/                        # Static assets

├── angular.json                   # Angular CLI config

├── proxy.conf.json                # Dev proxy config

├── tsconfig.json                  # TypeScript config

└── package.json                   # Dependencies

```



\---



\## ✅ Prerequisites



Make sure you have the following installed:



\- \[ ] Node.js 20+

\- \[ ] npm 10.9+

\- \[ ] Angular CLI 21



Install Angular CLI globally:



```bash

npm install -g @angular/cli@21

```



\---



\## 🚀 Getting Started



\### 1. Clone the Repository



```bash

git clone https://github.com/anuj266/SpendSmart-Frontend.git

cd SpendSmart-Frontend/spendsmart-final

```



\### 2. Install Dependencies



```bash

npm install

```



\### 3. Configure Environment



Update `src/environments/environment.ts` with your backend URLs.



\### 4. Start the Backend First



Make sure all SpendSmart backend services are running. See \[SpendSmart-Backend](https://github.com/anuj266/SpendSmart-Backend).



\### 5. Run the Frontend



```bash

npm start

```



App runs at → \[http://localhost:4200](http://localhost:4200)



\---



\## ⚙️ Environment Configuration



Update `src/environments/environment.ts`:



```typescript

export const environment = {

&#x20; production: false,

&#x20; authServiceUrl: 'http://localhost:8081',

&#x20; expenseServiceUrl: 'http://localhost:8082',

&#x20; incomeServiceUrl: 'http://localhost:8083',

&#x20; analyticsServiceUrl: 'http://localhost:8084',

&#x20; budgetServiceUrl: 'http://localhost:8085',

&#x20; categoryServiceUrl: 'http://localhost:8086',

&#x20; recurringServiceUrl: 'http://localhost:8087',

&#x20; notificationServiceUrl: 'http://localhost:8088',

&#x20; googleClientId: 'YOUR\_GOOGLE\_CLIENT\_ID'

};

```



\---



\## 🔗 Backend Services Required



| Service | Port |

|---|---|

| auth-service | `http://localhost:8081` |

| expense-service | `http://localhost:8082` |

| income-service | `http://localhost:8083` |

| analytics-service | `http://localhost:8084` |

| budget-service | `http://localhost:8085` |

| category-service | `http://localhost:8086` |

| recurring-service | `http://localhost:8087` |

| notification-service | `http://localhost:8088` |



\---



\## 🌿 Branch Strategy



```

main

│

└── dev

&#x20;     │

&#x20;     └── feature/spendsmart-frontend

```



\---



\## 👨‍💻 Author



\*\*Anuj Udaywal\*\*

\- GitHub: \[@anuj266](https://github.com/anuj266)

\- Backend Repo: \[SpendSmart-Backend](https://github.com/anuj266/SpendSmart-Backend)



\---



> ⭐ If you found this project helpful, consider giving it a star on GitHub!

