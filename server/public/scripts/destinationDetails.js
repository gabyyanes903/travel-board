// Get the destination ID from the URL
const getDestinationId = () => {
  const path = window.location.pathname
  const parts = path.split('/')
  return parts[parts.length - 1]
}

// Fetch and render destination details
const renderDestinationDetails = async () => {
  const id = getDestinationId()

  const response = await fetch('/destinations')
  const data = await response.json()

  const destination = data.find(item => item.id == id)

  const container = document.getElementById('destination-details')

  if (!destination) {
    container.innerHTML = `<h2>Destination Not Found</h2>`
    return
  }

  // Build the detail layout
  container.innerHTML = `
    <article class="destination-info">
      <div class="image-container">
        <img src="${destination.image}" alt="${destination.destination}">
      </div>

      <div class="text-container">
        <h2>${destination.destination}</h2>
        <p><strong>Country:</strong> ${destination.country}</p>
        <p><strong>Region:</strong> ${destination.region}</p>
        <p><strong>Best Season:</strong> ${destination.bestSeason}</p>
        <p><strong>Known For:</strong> ${destination.knownFor}</p>
        <p>${destination.description}</p>

        <a href="/" role="button">Back to Home</a>
      </div>
    </article>
  `
}

renderDestinationDetails()