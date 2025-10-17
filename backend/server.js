const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const multer = require('multer')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 5000

app.use(cors())
app.use(bodyParser.json())

// Folder to store uploaded images
const uploadFolder = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadFolder)) fs.mkdirSync(uploadFolder)

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadFolder),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
})
const upload = multer({ storage })

// Save table data
app.post('/save-table', (req, res) => {
  const data = req.body
  fs.writeFileSync(path.join(__dirname, 'tableData.json'), JSON.stringify(data, null, 2))
  res.send({ message: 'Data saved successfully' })
})

// Upload image
app.post('/upload-image', upload.single('image'), (req, res) => {
  res.send({ filename: req.file.filename, path: `/uploads/${req.file.filename}` })
})

// Serve uploaded images
app.use('/uploads', express.static(uploadFolder))

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
