const http = require('http')
const fs = require('fs')
const path = require('path')

const PORT = 5000
const studentsFile = path.join(__dirname, 'data', 'students.json')

// Exercises 4 & 6: Basic Node.js HTTP server returning student JSON
const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain' })
    res.end('Welcome to the Student Node.js HTTP Server! Try GET /students or /students/101')
    return
  }

  if (req.url === '/students' && req.method === 'GET') {
    const data = fs.readFileSync(studentsFile, 'utf8')
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(data)
    return
  }

  if (req.url.startsWith('/students/') && req.method === 'GET') {
    const id = Number(req.url.split('/')[2])
    const students = JSON.parse(fs.readFileSync(studentsFile, 'utf8'))
    const found = students.find((s) => s.studentId === id)
    if (found) {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(found))
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: 'Student not found with id: ' + id }))
    }
    return
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' })
  res.end('Not Found')
})

server.listen(PORT, () => {
  console.log(`Node.js Student server running at http://localhost:${PORT}`)
})
