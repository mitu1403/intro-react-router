
# Intro to React Router

A brief description of what I learn of react router.

## Installation process
- npm create vite@latest
- npm i react-router @react-router/node @react-router/serve isbot react react-dom

To run the project `npm run dev`.

1. Add `createBrowserRouter` to create data routers that manages the application path.
2. Add `RouterProvider` to create Router instance, render the appropriate UI Parameters.


### Usage
In main.jsx file

```bash
const router = createBrowserRouter([
  {
    path: '/',
    element: <div>Hello</div>
  },
  {
    path: '/contact',
    element: <div>Contact us now</div>
  }
])
```
```bash
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  </StrictMode>
);
```


