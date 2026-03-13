# AI Writer SaaS - Frontend Client

A high-performance, modern React-based single-page application (SPA) that provides a secure and intuitive user experience for an AI-driven SaaS platform. This project demonstrates professional software engineering practices, clean architecture, and advanced state management.

## 🚀 Key Features

- **Secure Authentication**: Integrated with Azure AD (MSAL) for enterprise-grade security.
- **Clean Architecture**: Clear separation between Presentation, Application, and Infrastructure layers.
- **Nested Routing & Layouts**: Robust navigation structure using React Router with shared persistent layouts.
- **Dynamic UI**: Responsive and accessible design powered by Tailwind CSS 4 and fluid animations.
- **Global State Management**: Centralized store with Zustand, featuring hydration, shallow comparison optimization, and modular stores.
- **Form Validation**: Type-safe schema validation using Zod.
- **API Integration**: Encapsulated service layer using Axios for reliable backend communication.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Routing**: [React Router 7](https://reactrouter.com/)
- **Validation**: [Zod](https://zod.dev/)
- **Icons**: Iconsax
- **HTTP Client**: [Axios](https://axios-http.com/)

## 🏗️ Architecture

The project follows a **Clean Architecture** pattern to ensure maintainability and scalability:

- **Presentation Layer (`/src/presentation`)**: UI components and page-specific logic.
- **Application Layer (`/src/stores`)**: State management logic and business rules.
- **Infrastructure Layer (`/src/server`)**: External services, API clients, and data persistence.
- **Shared Components (`/src/components`)**: Reusable UI primitives and global layout structures.

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Bun](https://bun.sh/) (Recommended) or npm/yarn

### Installation

```bash
bun install
```

### Development

```bash
bun run dev
```

### Build

```bash
bun run build
```

---

*This project was developed with a focus on code quality, performance, and modern engineering standards.*
