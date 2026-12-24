# 06 - Higher Order Components and Render Props

Demonstrates reusable component logic using **Higher Order Components (HOCs)** and **Render Props**, aligned with the backend `Student` and `Course` models.

## Exercises Covered

- **Exercise 1**: Created [withLogger.jsx](./src/components/withLogger.jsx) HOC to log mount, unmount, and render props.
- **Exercise 2**: Wrapped [StudentList.jsx](./src/components/StudentList.jsx) and [CourseList.jsx](./src/components/CourseList.jsx) using `withLogger`.
- **Exercise 3**: Created [DataProvider.jsx](./src/components/DataProvider.jsx) demonstrating the Render Props pattern (`render={(filtered) => ...}`).
- **Exercise 4**: Comparison table below.

## Run Locally

```bash
cd Hands-On-Lab-Exercises/REACT-JS-HANDS-ON-LAB-EXERCISES/06-HOC-And-Render-Props
npm install
npm run dev
```

## Exercise 4 — Normal Components vs HOCs vs Render Props

| Feature | Normal Components | Higher Order Components (HOC) | Render Props |
| --- | --- | --- | --- |
| **Definition** | Plain function/class returning JSX | Function taking a component and returning a wrapped component | Component taking a function prop (`render`) to decide what to render |
| **Logic Reuse** | Best for reusing UI | Reuses cross-cutting logic (logging, auth) across components | Shares stateful logic while letting parent control UI |
| **Flexibility** | Simple and direct | Wraps component statically | Very flexible UI rendering |
| **Drawbacks** | Duplicated logic if repeated | Extra wrapper layers ("wrapper hell") | Nested callbacks in JSX if overused |
| **Modern Alternative** | Composition | Custom Hooks (`useLogger`) | Custom Hooks |
