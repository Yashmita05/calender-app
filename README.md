#  Interactive Wall Calendar Component

## Overview

This project is a **frontend React/Next.js component** that replicates the aesthetic of a physical wall calendar while adding interactive and modern features.

The component combines **visual design + functionality**, allowing users to:

* Select date ranges
* View a calendar with a hero image
* Add and persist notes
* Experience a responsive UI across devices

---

##  Features

### Wall Calendar Aesthetic

* Clean, modern UI inspired by a physical wall calendar
* Dedicated **hero image section** paired with the calendar
* Balanced layout with spacing, shadows, and rounded corners

---

###  Day Range Selector

* Click once → select **start date**
* Click again → select **end date**
* Visual states:

  * Start & End → Dark blue
  *  In-between → Light blue
*  **Hover Preview (Pro Feature)**:

  * While selecting, hovering over dates previews the range dynamically

---

###  Notes Section

* Users can write notes for the month or selected dates
* Notes are stored using **localStorage**
* Data persists even after page refresh

---

###  Month Navigation

* Navigate between months using:

  *  Prev button
  *  Next button
* Automatically updates year when crossing boundaries

---

### Fully Responsive Design

#### Desktop:

* Side-by-side layout (Image + Calendar)

#### Mobile:

* Stacked layout
* Optimized spacing and font sizes
* Fully touch-friendly interactions

---

##  Tech Stack

* **Next.js (React)**
* **Tailwind CSS**
* **JavaScript (ES6+)**
* **LocalStorage (for persistence)**

---

##  How to Run Locally

1. Clone the repository:

```bash
git clone <your-repo-link>
```

2. Navigate to project folder:

```bash
cd calendar-app
```

3. Install dependencies:

```bash
npm install
```

4. Start development server:

```bash
npm run dev
```

5. Open in browser:

```
http://localhost:3000
```

---

##  Key Functional Logic

### Date Selection

* First click sets `startDate`
* Second click sets `endDate`
* Range is calculated between them

---

### Hover Range Preview

* Uses `hoverDate` state
* Dynamically highlights possible range before final selection

---

### Notes Persistence

* Saved using:

```js
localStorage.setItem("notes", notes);
```

* Loaded on component mount

---

##  UX Enhancements

* Smooth hover effects
* Clear visual hierarchy
* Interactive feedback on selection
* Clean and minimal design

---

##  Project Structure

```
calendar-app/
 ├── app/
 │   ├── page.js
 │   ├── layout.js
 │
 ├── components/
 │   └── Calendar.js
```

---

##  Demo Walkthrough (for video)

Show:

1. Calendar UI and layout
2. Selecting a date range
3. Hover preview effect
4. Writing notes
5. Resizing screen (responsive behavior)

---

## Future Improvements (Optional)

* Real calendar alignment (correct weekday start)
* Notes per date range
* Holiday markers
* Theme switching based on image
* Animations (Framer Motion)

---

## Conclusion

This project demonstrates:

* Strong **UI/UX design skills**
* Clean **component architecture**
* Effective **state management**
* Real-world **interactive behavior**

---

⭐ Built as part of a frontend engineering challenge.

