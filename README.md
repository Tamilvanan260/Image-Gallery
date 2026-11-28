# Dynamic Image Gallery - React (Week 7 Project)

A beginner-friendly Dynamic Image Gallery built with React.

---

## 📌 Project Structure

```text
image-gallery/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── ImageCard.js      <-- Reusable Child Component (displays individual card)
│   ├── App.js                <-- Parent Component (holds image data and maps over it)
│   ├── App.css               <-- Simple responsive CSS styling (Grid layout)
│   └── index.js              <-- Entry point that renders App
├── package.json
└── README.md
```

---

## 🚀 How to Run the Project

1. Open your terminal in this project folder:
   ```bash
   cd image-gallery
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to view the gallery.

---

## 💡 How It Meets All Project Requirements

1. **Reusable `ImageCard` Component**:
   - Located in [ImageCard.js](file:///d:/EMC/Week-7/image-gallery/src/components/ImageCard.js). It takes `props` (`imageUrl`, `title`, and `description`) and renders each card cleanly.

2. **Array of Objects**:
   - Defined in [App.js](file:///d:/EMC/Week-7/image-gallery/src/App.js) under the variable `images`. Each object has an `id`, `imageUrl`, `title`, and `description`.

3. **Rendering with `.map()`**:
   - Inside [App.js](file:///d:/EMC/Week-7/image-gallery/src/App.js), `images.map((image) => ...)` is used to loop over the array and dynamically create `<ImageCard />` elements.

4. **Passing Props**:
   - Image data is passed from `App.js` (parent) to `ImageCard.js` (child) using attributes like `imageUrl={image.imageUrl}`, `title={image.title}`, and `description={image.description}`.

5. **Separation of Components**:
   - The child component is placed in its own folder `src/components/` separate from `App.js`.

6. **Responsive CSS Grid**:
   - Styled in [App.css](file:///d:/EMC/Week-7/image-gallery/src/App.css) using `display: grid` with `repeat(auto-fit, minmax(280px, 1fr))` so it automatically fits on laptops, tablets, and mobile screens.

7. **React Fragments**:
   - Used `<React.Fragment>` to wrap JSX without adding unnecessary `<div>` elements to the DOM.
