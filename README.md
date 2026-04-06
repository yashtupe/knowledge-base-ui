# 🚀 Knowledge Base UI (React + Tailwind)

## 📌 Overview

This project is a **responsive front-end application** built using **React** and **Tailwind CSS**, replicating the provided Figma design for a Knowledge Base system.

The application focuses on:

* Pixel-accurate UI implementation
* Clean component-based architecture
* Smooth user interactions

---

## 🎯 Features

### 🖥️ Screen 1: Knowledge Base Dashboard

* Sidebar with navigation (Workspace, Projects, Admin)
* Header with:

  * Workspace selector
  * Global search bar
  * Notification (bell) icon
  * User profile avatar
* Knowledge Base cards with:

  * Title, description, and metadata
  * Hover-ready UI (clean & minimal)
* Top action bar:

  * Search input
  * **+ Create New** button
* Pagination footer:

  * Rows count
  * Page info
  * Navigation buttons (First, Prev, Next, Last)

---

### 🪟 Screen 2: Create New Modal

* Right-side sliding panel
* Form fields:

  * Name (required)
  * Description
  * Vector Store (dropdown)
  * LLM Embedding Model (dropdown)
* Clean layout with proper spacing and labels
* Bottom-right aligned **Create** button

---

## 🧱 Tech Stack

* **Frontend Framework:** React (Vite)
* **Styling:** Tailwind CSS
* **Icons:** Lucide React

---

## 📂 Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx
│   ├── Header.jsx
│   ├── Card.jsx
│   ├── Footer.jsx
│   ├── Modal.jsx
│
├── pages/
│   ├── Home.jsx
│
├── App.jsx
├── main.jsx
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yashtupe/knowledge-base-ui.git
cd knowledge-base-ui
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the development server

```bash
npm run dev
```

### 4️⃣ Open in browser

```
http://localhost:5173/
```

---

## 🎨 Design Details

* **Primary Color:** `#4F46E5`
* **Secondary Color:** `#1E1B4B`
* Focus on:

  * Consistent spacing
  * Typography hierarchy
  * Clean UI alignment

---

## 🧠 Key Implementation Highlights

* Built using **functional components and hooks**
* Reusable components (Sidebar, Header, Card, Modal)
* Clean separation of concerns
* Responsive layout using Flexbox & Grid
* Modal state handled using React `useState`

---

## 📸 Screenshots

> Add your UI screenshots here before submission
![alt text](<image2.png>)
![alt text](<image1.png>)
---

## 🚀 Future Improvements

* Add full responsiveness (mobile/tablet)
* Integrate backend APIs
* Add form validation
* Add animations & transitions
* Improve accessibility (ARIA roles)

---

## 👨‍💻 Author

**Yash Tupe**
M.Tech CSE @ IIIT Delhi

---