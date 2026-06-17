const requestedUrl = window.location.href.split('/').pop()


// Fetch and render all destinations
const renderDestinations = async () => {
  const response = await fetch('/destinations')
  const data = await response.json()

  const mainContent = document.getElementById('main-content')

  if (!data) {
    const message = document.createElement('h2')
    message.textContent = 'No Destinations Available 😞'
    mainContent.appendChild(message)
    return
  }

  data.map(destination => {
    // Card container
    const card = document.createElement('div')
    card.classList.add('card')

    // Top image container
    const topContainer = document.createElement('div')
    topContainer.classList.add('top-container')
    topContainer.style.backgroundImage = `url(${destination.image})`

    // Bottom text container
    const bottomContainer = document.createElement('div')
    bottomContainer.classList.add('bottom-container')

    // Destination name
    const name = document.createElement('h3')
    name.textContent = destination.destination
    bottomContainer.appendChild(name)

    // Country
    const country = document.createElement('p')
    country.textContent = 'Country: ' + destination.country
    bottomContainer.appendChild(country)

    // Region
    const region = document.createElement('p')
    region.textContent = 'Region: ' + destination.region
    bottomContainer.appendChild(region)

    // Read More link
    const link = document.createElement('a')
    link.textContent = 'Read More >'
    link.setAttribute('role', 'button')
    link.href = `/destinations/${destination.id}`
    bottomContainer.appendChild(link)

    // Append containers to card
    card.appendChild(topContainer)
    card.appendChild(bottomContainer)

    // Append card to main content
    mainContent.appendChild(card)
  })
}


if (requestedUrl && requestedUrl !== '') {
  window.location.href = '/404.html'
} else {
  // Call the function
  renderDestinations()
}

