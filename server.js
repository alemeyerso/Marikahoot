const http = require("http")
const fs = require("fs")
const path = require("path")

const PORT = process.env.PORT || 3000

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
}

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split("?")[0])
  if (urlPath === "/") urlPath = "/index.html"

  const filePath = path.join(__dirname, urlPath)

  // Prevent path traversal
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403)
    res.end("Forbidden")
    return
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      // Fallback to index.html for unknown routes
      fs.readFile(path.join(__dirname, "index.html"), (err2, data2) => {
        if (err2) {
          res.writeHead(404)
          res.end("Not found")
          return
        }
        res.writeHead(200, { "Content-Type": MIME[".html"] })
        res.end(data2)
      })
      return
    }
    const ext = path.extname(filePath).toLowerCase()
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" })
    res.end(data)
  })
})

server.listen(PORT, () => {
  console.log(`[v0] Marikahoot server running on port ${PORT}`)
})
