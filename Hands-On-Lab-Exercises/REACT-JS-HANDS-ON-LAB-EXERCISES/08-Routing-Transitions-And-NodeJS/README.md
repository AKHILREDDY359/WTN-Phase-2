# 08 - Routing Transitions and Node.js

Combines nested/dynamic React Router navigation with Node.js core concepts and a basic `http` server returning student JSON aligned with the backend `Student` model.

## Exercises Covered

- **Exercise 1**: Nested routing (`/students` layout with `<Outlet />`) in [react-routing/src/App.jsx](./react-routing/src/App.jsx).
- **Exercise 2**: Dynamic routing (`/students/:id`) using `useParams()` in [StudentDetail.jsx](./react-routing/src/pages/StudentDetail.jsx).
- **Exercise 3**: Page navigation using `Link` and `useNavigate()`.
- **Exercise 4 & 6**: Node.js `http` server in [nodejs-basics/server.js](./nodejs-basics/server.js) returning student JSON (`GET /students`, `GET /students/101`).
- **Exercise 5 — Core Node.js Concepts** (demo in [basics-demo.js](./nodejs-basics/basics-demo.js)):
  - **Node modules**: reusable built-in (`http`, `fs`, `path`, `os`) or custom files loaded with `require()`.
  - **npm**: Node Package Manager used to install and manage packages (`package.json`, `npm install`).
  - **Buffers**: fixed-size binary data containers (`Buffer.from(...)`) used for raw I/O.
  - **Streams**: reading/writing data in chunks (`fs.createReadStream(...)`) instead of loading entire files into memory.
  - **File system (`fs`)**: reading and writing files asynchronously or synchronously (`fs.readFileSync(...)`).

## Run Locally

```bash
# React nested & dynamic routing app
cd react-routing && npm install && npm run dev

# Node.js core concepts demo
node nodejs-basics/basics-demo.js

# Node.js student JSON HTTP server (http://localhost:5000/students)
node nodejs-basics/server.js
```
