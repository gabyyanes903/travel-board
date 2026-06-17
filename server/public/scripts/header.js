// Select the header element
const header = document.querySelector('header')

// Create container
const headerContainer = document.createElement('div')
headerContainer.className = 'header-container'

// Left side container
const headerLeft = document.createElement('div')
headerLeft.className = 'header-left'

// Title
const title = document.createElement('h1')
title.textContent = 'Travel Board'

// Append title to left container
headerLeft.appendChild(title)

// Right side container
const headerRight = document.createElement('div')
headerRight.className = 'header-right'

// Button (we can wire this later)
const button = document.createElement('button')
button.textContent = 'ALL DESTINATIONS'
button.addEventListener('click', () => {
  window.location.href = '/'
})

// Append button to right container
headerRight.appendChild(button)

// Append both sides to header container
headerContainer.appendChild(headerLeft)
headerContainer.appendChild(headerRight)

// Append header container to header element
header.appendChild(headerContainer)