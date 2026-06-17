import express from 'express'
import './config/dotenv.js'
import destinationsRouter from './routes/destinations.js'

const app = express()

// Serve static files from server/public
app.use('/public', express.static('./public'))
app.use('/scripts', express.static('./public/scripts'))

// Root route
app.get('/', (req, res) => {
  res
    .status(200)
    .send('<h1 style="text-align: center; margin-top: 50px;">Travel Board API</h1>')
})

app.use('/destinations', destinationsRouter)


app.use((req, res) => {
  res.status(404).sendFile('404.html', { root: './public' })
})


// Start server
const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`)
})