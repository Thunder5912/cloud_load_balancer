# ☁️ Cloud Resource Load Balancer


A **cloud resource load balancer simulation** built using **HTML, CSS, and JavaScript**.
This mini project visually demonstrates how a **random load balancing algorithm** distributes incoming client requests across multiple servers.

🎯 **Live Application:**
👉 [https://cloud-load-balancer.vercel.app/](https://cloud-load-balancer.vercel.app/)

---

## 🌐 Overview

In real-world cloud systems, load balancers evenly distribute traffic to prevent server overload and ensure high availability.
This project provides a **visual simulation** of that process — each request is randomly assigned to one of the available servers.

### ✨ Features

* Randomized request distribution algorithm
* Real-time request logging and live counters
* Start/Stop control for simulation
* Glassmorphism-inspired dark theme
* Responsive design for desktop & mobile

---

## 🧩 Example Output

```
Request #1 → Server 2
Request #2 → Server 4
Request #3 → Server 1
Request #4 → Server 3
...
```

Each request is displayed in real time and visually assigned to one of the server boxes.

---

## 🛠️ Tech Stack

| Component                | Description                          |
| ------------------------ | ------------------------------------ |
| **HTML5**                | Structure of the web interface       |
| **CSS3**                 | Dark modern theme and animations     |
| **JavaScript (Vanilla)** | Core logic for random load balancing |

---

## 📁 Folder Structure

```
cloud-load-balancer/
├── index.html     # Main web page
├── style.css      # Styling and animations
├── script.js      # Random load balancing logic
└── README.md      # Project documentation
```

---

## 🚀 Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/cloud-load-balancer.git
   ```
2. Open `index.html` in your browser.
   That’s it! 🖥️

---

## 🌈 Deployment (Vercel)

This project is deployed using **Vercel** for free hosting.
You can deploy your own fork easily:

1. Push your repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Import Project**
3. Select your GitHub repository
4. Click **Deploy** 🚀
5. Done! Your project will be live with an HTTPS link.

---

## 🧠 Concept Behind Load Balancing

A **load balancer** distributes incoming client requests among several servers to:

* Improve performance
* Prevent single-server overload
* Increase fault tolerance

In this simulation, the **Random Load Balancing Algorithm** is used:

```js
selectedServer = Math.floor(Math.random() * totalServers);
```

Each request is assigned randomly, simulating unpredictable but fair load distribution.

---

## 🖋️ Author

**Ajay Prabu RK**
📧 Contact: via [GitHub Issues](https://github.com/yourusername/cloud-load-balancer/issues)

---

⭐ If you found this project useful, please **star the repository** to support my work!
