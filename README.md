# Real Estate Portfolio Manager (React CRUD) 🏠

A lightweight, high-performance real estate management application built with **React** and **Vite**. This project demonstrates the core principles of React, including state management, props drilling, and conditional rendering.

## 🚀 Purpose
The goal of this project is to showcase a pure React implementation of **CRUD** (Create, Read, Update, Delete) operations before integrating with a .NET 8 Web API backend.

## 🛠️ Tech Stack
* **Frontend:** React.js (Functional Components & Hooks)
* **Build Tool:** Vite
* **Language:** JavaScript (ES6+)

## 🏗️ Architecture & Component Logic

The application follows a "Single Source of Truth" pattern where the global state lives in `App.jsx`.

### 1. Data Flow (Props & State)
* **App.jsx:** Manages the main `properties` array. It contains the logic for `add`, `delete`, and `update`.
* **PropertyForm.jsx:** A "Controlled Component" that captures user input and passes new objects up to the parent.
* **PropertyItem.jsx:** Handles the UI for individual listings. It includes a "Toggle State" to switch between **View Mode** and **Edit Mode**.

### 2. CRUD Implementation
* **Create:** Uses the `setProperties` hook with the spread operator `[...properties, newObject]` to maintain immutability.
* **Read:** Uses `.map()` to dynamically render the list of properties.
* **Update:** Uses `.map()` to find a specific ID and merge new changes into the object.
* **Delete:** Uses `.filter()` to remove items by ID.

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Muhash123/CRUD-with-pure-react.git](https://github.com/Muhash123/CRUD-with-pure-react.git)