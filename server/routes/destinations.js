import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import destinationData from '../data/destinations.js'

// Convert module URL → file path
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = express.Router()

// GET all destinations
router.get('/', (req, res) => {
  res.status(200).json(destinationData)
})

// GET detail page (HTML)
router.get('/:destinationId', (req, res) => {
  res
    .status(200)
    .sendFile(path.resolve(__dirname, '../public/destination.html'))
})

export default router