// Category icon mapping
export const getCategoryIcon = (categoryName) => {
  const name = categoryName?.toLowerCase() || ''
  
  const iconMap = {
    'fresh fruits': '🍎',
    'fruits': '🍎',
    'vegetables': '🥬',
    'vegetable': '🥬',
    'bakery': '🍞',
    'bread': '🍞',
    'dairy': '🥛',
    'dairy & eggs': '🥛',
    'eggs': '🥚',
    'snacks': '🍪',
    'snack': '🍪',
    'beverages': '🥤',
    'beverage': '🥤',
    'drinks': '🥤',
    'meat': '🥩',
    'meat & seafood': '🥩',
    'seafood': '🐟',
    'frozen': '🧊',
    'frozen food': '🧊',
    'pantry': '🥫',
    'canned': '🥫',
    'spices': '🌶️',
    'herbs': '🌿',
    'organic': '🌱',
    'breakfast': '🥣',
    'cereal': '🥣',
    'condiments': '🍯',
    'sauces': '🍯',
  }
  
  // Try exact match first
  if (iconMap[name]) {
    return iconMap[name]
  }
  
  // Try partial match
  for (const [key, icon] of Object.entries(iconMap)) {
    if (name.includes(key) || key.includes(name)) {
      return icon
    }
  }
  
  // Default icon
  return '🛒'
}

export const getCategoryColor = (index) => {
  const colors = [
    '#e8f5e9', // green
    '#fff3e0', // orange
    '#f3e5f5', // purple
    '#e1f5fe', // blue
    '#fce4ec', // pink
    '#e0f2f1', // teal
    '#fff9c4', // yellow
    '#f1f8e9', // light green
  ]
  return colors[index % colors.length]
}

