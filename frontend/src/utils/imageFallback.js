// Utility for image fallback handling
export const getImageFallback = (imageUrl, itemName = 'CS:GO Skin') => {
  // If image URL exists, return it
  if (imageUrl && imageUrl.startsWith('http')) {
    return imageUrl
  }
  
  // Create a simple SVG placeholder as fallback
  const svgPlaceholder = `data:image/svg+xml,${encodeURIComponent(`
    <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#1a1a1a"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="18" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">${itemName}</text>
    </svg>
  `)}`
  
  return svgPlaceholder
}

export const handleImageError = (e, fallbackName = 'Image') => {
  if (!e.target.src.includes('data:image')) {
    const svgPlaceholder = `data:image/svg+xml,${encodeURIComponent(`
      <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="300" fill="#1a1a1a"/>
        <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="18" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">${fallbackName}</text>
      </svg>
    `)}`
    e.target.src = svgPlaceholder
  }
}

