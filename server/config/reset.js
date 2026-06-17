import { pool } from './database.js'
import './dotenv.js'
import destinationData from '../data/destinations.js'

const createDestinationsTable = async () => {
  const createTableQuery = `
    DROP TABLE IF EXISTS destinations;

    CREATE TABLE IF NOT EXISTS destinations (
      id SERIAL PRIMARY KEY,
      destination VARCHAR(255) NOT NULL,
      country VARCHAR(255) NOT NULL,
      region VARCHAR(255) NOT NULL,
      image VARCHAR(500) NOT NULL,
      bestSeason VARCHAR(255) NOT NULL,
      knownFor VARCHAR(500) NOT NULL,
      description TEXT NOT NULL
    )
  `

  try {
    await pool.query(createTableQuery)
    console.log('🎉 destinations table created successfully')
  } catch (err) {
    console.error('⚠️ error creating destinations table', err)
  }
}

const seedDestinationsTable = async () => {
  await createDestinationsTable()

  destinationData.forEach((item) => {
    const insertQuery = {
      text: `
        INSERT INTO destinations 
        (destination, country, region, image, bestSeason, knownFor, description)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
      `
    }

    const values = [
      item.destination,
      item.country,
      item.region,
      item.image,
      item.bestSeason,
      item.knownFor,
      item.description
    ]

    pool.query(insertQuery, values, (err, res) => {
      if (err) {
        console.error('⚠️ error inserting destination', err)
        return
      }

      console.log(`✅ ${item.destination} added successfully`)
    })
  })
}

seedDestinationsTable()

