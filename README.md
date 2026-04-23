# Super Finti & Picksell - Insider Task

This repository contains the frontend implementations for the "Insider Task" assignment, built using **React** and **Tailwind CSS**. It is organized into a monorepo structure containing three distinct projects.

## Directory Structure

This project consists of three independent frontend applications:

1. **`/LandingPage`**: The high-fidelity, responsive landing page for "Picksell". Features a dark-themed aesthetic, custom CSS floating graphics, and FontAwesome icons.
<br>
<img src="./assets/picksell.png" alt="Picksell Landing Page" width="600"/>

2. **`/Dashboard`**: The "Super Finti" user dashboard. It features a component-based architecture, modern glass-morphism aesthetics, responsive sidebar navigation, transaction tracking, and interactive charts using Lucide React icons.
<br>
<img src="./assets/dashboard.png" alt="Super Finti Dashboard" width="600"/>

3. **`/AuthPage`**: The authentication (Login/Signup) screens associated with the application.
<br>
<img src="./assets/auth.png" alt="Auth Page" width="600"/>

## Technologies Used

* **React 19** (via Vite)
* **Tailwind CSS** (v3.4+)
* **Lucide React** & **FontAwesome** (for scalable iconography)
* **Vanilla CSS** (for custom animations and floating graphics)

## How to Run Locally

Each project is its own Vite application. To run any of them, navigate into the specific folder, install dependencies, and start the development server.

### Example: Running the Dashboard

```bash
# 1. Navigate to the dashboard directory
cd Dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

You can repeat the exact same process for `LandingPage` and `AuthPage`.

## Design Highlights

* **Component-Driven**: Code is cleanly separated into reusable functional components (e.g., `Sidebar.jsx`, `Header.jsx`, `DashboardWidgets.jsx`).
* **Modern UI**: Utilizes advanced Tailwind utilities like `backdrop-blur`, complex gradients, absolute positioning for glow effects, and micro-interactions on hover.
* **Responsive**: Built with flexible layouts that adapt to different screen sizes.

---
*Developed as part of the Insider Task assignment.*
