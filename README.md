
# Memorae - Landing Page Redesign (Hackathon Project)

This project is a modern, responsive, and highly-animated landing page for **Memorae**, a "mental operating system" app designed to act as a smart memory assistant.

This website was built as a redesign for a hackathon, focusing on a vibrant, colorful, and gradient-heavy UI. It uses complex animations and a component-based structure to create an engaging, professional user experience.

---

## 🚀 Tech Stack

This project is built with a modern, component-based frontend stack:

* **[React](https://react.dev/)**: The core UI library for building components.
* **[Next.js](https://nextjs.org/)**: Used as the React framework (as indicated by `"use client"` directives and the `app/` router structure).
* **[Tailwind CSS](https://tailwindcss.com/)**: For all utility-first styling, layout, and responsive design.
* **[Framer Motion](https://www.framer.com/motion/)**: For all UI animations, from simple fades to complex interactions like the counting numbers and animated accordions.

---

## 📦 Component Breakdown

This project is broken down into 14 reusable components, all located in the `components/` directory. They are designed to be imported and stacked in `app/page.jsx` in the following order:

### 1. `Navbar.jsx`
A sticky, responsive navigation bar.
* **Features**: Gradient logo text, blurred glassmorphism background (`backdrop-blur-lg`), and a mobile-friendly hamburger menu.

### 2. `Hero.jsx`
The main "above-the-fold" hero section.
* **Features**: Animated background "blobs," a main mascot, and absolutely positioned UI cards (`Reminder`, `Lists`, `Gmail`) that animate into place. It also includes stacked icon buttons (WhatsApp, Telegram) and is fully responsive.

### 3. `TextSection.jsx`
A large-format, scroll-animated text section that highlights the app's philosophy.
* **Features**: Uses `whileInView` to animate paragraphs as they appear. It integrates custom SVG icons (`BrainIcon`, `DocumentIcon`) and colorful gradient text highlights.

### 4. `Stats.jsx`
A dynamic section featuring four key statistics.
* **Features**: Uses Framer Motion's `animate`, `useMotionValue`, and `useTransform` hooks to create a "count-up" animation for each number as it scrolls into view. It also includes a custom, pulsing `AnimatedArrowIcon` that disappears when the count is complete.

### 5. `PhoneDemo.jsx`
A section showcasing an app screenshot on a phone mockup.
* **Features**: Animated, gradient-text tags that "orbit" the phone on desktop and stack neatly on mobile.

### 6. `ChatDemo.jsx`
A 2-column layout demonstrating the app's functionality.
* **Features**: The left side features three animated text boxes, each animating in with a slide. The right side shows a WhatsApp-style chat mockup.

### 7. `Superpowers.jsx`
A dark-themed 4-column grid of feature cards.
* **Features**: Each card has a colorful top border and uses `whileHover` to animate a "lift and scale" effect, making the UI feel interactive.

### 8. `DecompressSection.jsx`
A 2-column informational section.
* **Features**: Uses a light background with a contrasting blue box to separate and highlight key product philosophies. Includes an image container.

### 9. `LogicSection.jsx`
A 2-column informational section, similar to the one above.
* **Features**: Uses a light background with a contrasting pink box to explain the "change of logic" concept.

### 10. `MentalOSSection.jsx`
A simple, dark-themed text section that serves as a powerful vision statement.
* **Features**: Clearly communicates the brand's vision: "We are building a mental operating system."

### 11. `Testimonials.jsx`
A 3-column grid of user testimonials.
* **Features**: Each card is animated to fade and slide in as it enters the viewport. Includes a 5-star rating SVG.

### 12. `PricingSection.jsx`
A dark-themed 3-tier pricing table.
* **Features**: Cleanly displays three pricing options, using a purple border and a "Most Popular" tag to highlight the recommended plan.

### 13. `FAQ.jsx`
A fully interactive and animated accordion-style FAQ.
* **Features**: Uses `useState` to manage which question is open. `AnimatePresence` and `motion.div` are used to smoothly animate the opening/closing of the answer panel and the 180-degree rotation of the chevron icon.

### 14. `Footer.jsx`
A standard, multi-column dark-themed site footer.
* **Features**: Includes navigation links, product links, and a project credit, providing a clean end to the page.
```
