const os = require('os')
const fs = require('fs')
const path = require('path')

// 1. Node built-in modules
console.log('--- Node Modules ---')
console.log('Platform:', os.platform())
console.log('CPU count:', os.cpus().length)

// 2. Buffers
console.log('--- Buffers ---')
const buf = Buffer.from('Ananya Rao - CSE')
console.log('Buffer:', buf)
console.log('String:', buf.toString())

// 3. File System
console.log('--- File System ---')
const filePath = path.join(__dirname, 'data', 'students.json')
const content = fs.readFileSync(filePath, 'utf8')
console.log('File length (bytes):', content.length)

// 4. Streams
console.log('--- Streams ---')
const readStream = fs.createReadStream(filePath, 'utf8')
readStream.on('data', (chunk) => {
  console.log('Stream chunk received:', chunk.trim())
})
