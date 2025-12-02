import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import styled from 'styled-components'
import { FiShoppingCart, FiStar, FiMinus, FiPlus, FiHeart } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import ProductCard from '../../components/ProductCard/ProductCard'
import api from '../../services/api'
import { toast } from 'react-toastify'

const Container = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  
  @media (max-width: 768px) {
    margin: 1rem auto;
    padding: 0 0.75rem;
  }
`

const Breadcrumb = styled.div`
  margin-bottom: 1rem;
  color: #666;
  font-size: 0.875rem;
  
  a {
    color: #28a745;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
  
  span {
    margin: 0 0.5rem;
  }
`

const ProductContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    margin-bottom: 2rem;
  }
  
  @media (max-width: 768px) {
    gap: 1.5rem;
    margin-bottom: 1.5rem;
  }
`

const ImageSection = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column-reverse;
    gap: 0.75rem;
  }
  
  .thumbnails {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    
    @media (max-width: 768px) {
      flex-direction: row;
      overflow-x: auto;
      gap: 0.5rem;
      padding-bottom: 0.5rem;
    }
    
    .thumbnail {
      width: 80px;
      height: 80px;
      border-radius: 6px;
      overflow: hidden;
      cursor: pointer;
      border: 2px solid transparent;
      background: #f8f9fa;
      flex-shrink: 0;
      
      @media (max-width: 768px) {
        width: 60px;
        height: 60px;
      }
      
      &.active {
        border-color: #28a745;
      }
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }
  
  .main-image {
    flex: 1;
    border-radius: 8px;
    overflow: hidden;
    background: #f8f9fa;
    position: relative;
    
    img {
      width: 100%;
      height: auto;
      display: block;
    }
    
    .zoom-note {
      position: absolute;
      bottom: 10px;
      left: 10px;
      background: rgba(0, 0, 0, 0.6);
      color: white;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      
      @media (max-width: 768px) {
        display: none;
      }
    }
  }
`

const DetailsSection = styled.div`
  h1 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
    color: #333;
    font-weight: 600;
    
    @media (max-width: 768px) {
      font-size: 1.5rem;
    }
  }
  
  .description {
    color: #666;
    margin-bottom: 1rem;
    font-size: 1rem;
    
    @media (max-width: 768px) {
      font-size: 0.9rem;
    }
  }
  
  .tags {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
    flex-wrap: wrap;
    
    .tag {
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.875rem;
      font-weight: 500;
      
      &.fresh { background: #e8f5e9; color: #2e7d32; }
      &.sale { background: #fff3e0; color: #e65100; }
      &.stock { background: #e3f2fd; color: #1565c0; }
      &.organic { background: #f1f8e9; color: #558b2f; }
    }
  }
  
  .rating {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
    color: #666;
    font-size: 0.875rem;
    
    .stars {
      color: #ffc107;
      font-size: 1rem;
    }
  }
  
  .price-section {
    margin-bottom: 2rem;
    
    @media (max-width: 768px) {
      margin-bottom: 1.5rem;
    }
    
    .current-price {
      font-size: 2rem;
      font-weight: bold;
      color: #333;
      
      @media (max-width: 768px) {
        font-size: 1.5rem;
      }
    }
    
    .original-price {
      font-size: 1.25rem;
      color: #999;
      text-decoration: line-through;
      margin-left: 1rem;
      
      @media (max-width: 768px) {
        font-size: 1rem;
        margin-left: 0.5rem;
      }
    }
    
    .discount {
      color: #28a745;
      margin-left: 1rem;
      font-weight: 600;
      
      @media (max-width: 768px) {
        margin-left: 0.5rem;
        font-size: 0.9rem;
      }
    }
  }
  
  .product-info {
    margin-bottom: 2rem;
    padding: 1.5rem;
    background: #f8f9fa;
    border-radius: 8px;
    
    @media (max-width: 768px) {
      padding: 1rem;
      margin-bottom: 1.5rem;
    }
    
    .info-row {
      display: flex;
      margin-bottom: 0.75rem;
      
      @media (max-width: 768px) {
        flex-direction: column;
        margin-bottom: 1rem;
        gap: 0.25rem;
      }
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .label {
        font-weight: 600;
        width: 120px;
        color: #666;
        flex-shrink: 0;
        
        @media (max-width: 768px) {
          width: 100%;
          font-size: 0.875rem;
        }
      }
      
      .value {
        color: #333;
        
        @media (max-width: 768px) {
          font-size: 0.9rem;
        }
      }
    }
  }
  
  .quantity-section {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
    
    @media (max-width: 768px) {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
    }
    
    label {
      font-weight: 600;
      color: #333;
      
      @media (max-width: 768px) {
        font-size: 0.9rem;
      }
    }
    
    .quantity-controls {
      display: flex;
      align-items: center;
      border: 1px solid #ddd;
      border-radius: 6px;
      overflow: hidden;
      
      @media (max-width: 768px) {
        width: 100%;
        justify-content: center;
      }
      
      button {
        width: 40px;
        height: 40px;
        background: #f8f9fa;
        border: none;
        font-size: 1.25rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #333;
        
        @media (max-width: 768px) {
          width: 44px;
          height: 44px;
          font-size: 1.1rem;
        }
        
        &:hover {
          background: #e9ecef;
        }
      }
      
      input {
        width: 60px;
        height: 40px;
        border: none;
        border-left: 1px solid #ddd;
        border-right: 1px solid #ddd;
        text-align: center;
        font-size: 1rem;
        background: white;
        
        @media (max-width: 768px) {
          width: 80px;
          height: 44px;
          font-size: 1rem;
        }
      }
    }
  }
  
  .action-buttons {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    
    @media (max-width: 768px) {
      flex-direction: column;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
    }
    
    button {
      flex: 1;
      padding: 1rem;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: all 0.3s;
      
      @media (max-width: 768px) {
        padding: 0.875rem;
        font-size: 0.95rem;
        width: 100%;
      }
      
      &.add-cart {
        background: #28a745;
        color: white;
        border: none;
        
        &:hover {
          background: #218838;
        }
      }
      
      &.buy-now {
        background: white;
        color: #28a745;
        border: 2px solid #28a745;
        
        &:hover {
          background: #f8f9fa;
        }
      }
      
      &.wishlist {
        flex: 0 0 auto;
        width: 60px;
        background: white;
        color: #666;
        border: 2px solid #ddd;
        
        @media (max-width: 768px) {
          width: 100%;
          order: -1;
          margin-bottom: 0.5rem;
        }
        
        &:hover {
          background: #f8f9fa;
          border-color: #e91e63;
          color: #e91e63;
        }
        
        &.active {
          background: rgba(233, 30, 99, 0.1);
          border-color: #e91e63;
          color: #e91e63;
        }
      }
    }
  }
  
  .assurances {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
    
    @media (max-width: 768px) {
      gap: 1rem;
      margin-bottom: 1rem;
    }
    
    .assurance {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #666;
      font-size: 0.875rem;
      
      @media (max-width: 768px) {
        font-size: 0.8rem;
        gap: 0.375rem;
      }
      
      span:first-child {
        color: #28a745;
        font-weight: bold;
      }
    }
  }
`

const Tabs = styled.div`
  margin-top: 3rem;
  
  @media (max-width: 768px) {
    margin-top: 2rem;
  }
  
  .tab-buttons {
    display: flex;
    gap: 1rem;
    border-bottom: 2px solid #e9ecef;
    margin-bottom: 2rem;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    -ms-overflow-style: none;
    
    &::-webkit-scrollbar {
      display: none;
    }
    
    @media (max-width: 768px) {
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }
    
    button {
      padding: 1rem 2rem;
      background: none;
      border: none;
      border-bottom: 3px solid transparent;
      font-size: 1rem;
      font-weight: 600;
      color: #666;
      cursor: pointer;
      transition: all 0.3s;
      white-space: nowrap;
      flex-shrink: 0;
      
      @media (max-width: 768px) {
        padding: 0.75rem 1rem;
        font-size: 0.875rem;
      }
      
      &.active {
        color: #28a745;
        border-bottom-color: #28a745;
      }
      
      &:hover {
        color: #28a745;
      }
    }
  }
  
  .tab-content {
    padding: 2rem 0;
    
    @media (max-width: 768px) {
      padding: 1.5rem 0;
    }
  }
`

const TabContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 3rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`

const NutritionTable = styled.table`
  width: 100%;
  margin-top: 1rem;
  border-collapse: collapse;
  
  @media (max-width: 768px) {
    font-size: 0.875rem;
  }
  
  th, td {
    padding: 0.75rem;
    text-align: left;
    border-bottom: 1px solid #e9ecef;
    
    @media (max-width: 768px) {
      padding: 0.5rem;
    }
  }
  
  th {
    font-weight: 600;
    color: #333;
    background: #f8f9fa;
    
    @media (max-width: 768px) {
      font-size: 0.8rem;
    }
  }
`

const SidebarBox = styled.div`
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
    margin-bottom: 1rem;
  }
  
  h3 {
    font-size: 1.1rem;
    margin-bottom: 1rem;
    color: #333;
    
    @media (max-width: 768px) {
      font-size: 1rem;
      margin-bottom: 0.75rem;
    }
  }
  
  .info-item {
    margin-bottom: 0.75rem;
    
    @media (max-width: 768px) {
      margin-bottom: 0.5rem;
    }
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .label {
      font-weight: 600;
      color: #666;
      font-size: 0.875rem;
      
      @media (max-width: 768px) {
        font-size: 0.8rem;
      }
    }
    
    .value {
      color: #333;
      margin-top: 0.25rem;
      
      @media (max-width: 768px) {
        font-size: 0.875rem;
      }
    }
  }
  
  a {
    color: #28a745;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.875rem;
    
    &:hover {
      text-decoration: underline;
    }
  }
`

const ReviewsSection = styled.div`
  .reviews-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    
    .rating-summary {
      .overall-rating {
        font-size: 2rem;
        font-weight: bold;
        color: #333;
      }
      
      .reviews-count {
        color: #666;
        font-size: 0.875rem;
        margin-top: 0.25rem;
      }
    }
  }
  
  .rating-chart {
    margin-bottom: 2rem;
    
    .bar-row {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 0.5rem;
      
      .stars {
        width: 80px;
        font-size: 0.875rem;
        color: #666;
      }
      
      .bar {
        flex: 1;
        height: 20px;
        background: #e9ecef;
        border-radius: 10px;
        overflow: hidden;
        position: relative;
        
        .fill {
          height: 100%;
          background: #ffc107;
          border-radius: 10px;
        }
      }
      
      .count {
        width: 60px;
        text-align: right;
        font-size: 0.875rem;
        color: #666;
      }
    }
  }
  
  .filters {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    
    button {
      padding: 0.5rem 1rem;
      background: white;
      border: 1px solid #ddd;
      border-radius: 20px;
      cursor: pointer;
      font-size: 0.875rem;
      transition: all 0.3s;
      
      &.active {
        background: #28a745;
        color: white;
        border-color: #28a745;
      }
      
      &:hover {
        border-color: #28a745;
      }
    }
  }
  
  .review-item {
    padding: 1.5rem;
    border-bottom: 1px solid #e9ecef;
    
    &:last-child {
      border-bottom: none;
    }
    
    .review-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
      
      .reviewer {
        font-weight: 600;
        color: #333;
      }
      
      .date {
        color: #666;
        font-size: 0.875rem;
      }
    }
    
    .review-text {
      color: #666;
      line-height: 1.6;
    }
  }
  
  .add-review {
    margin-top: 3rem;
    padding: 2rem;
    background: #f8f9fa;
    border-radius: 8px;
    
    h3 {
      margin-bottom: 1.5rem;
      color: #333;
    }
    
    .form-group {
      margin-bottom: 1.5rem;
      
      label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 600;
        color: #333;
      }
      
      input, textarea {
        width: 100%;
        padding: 0.75rem;
        border: 1px solid #ddd;
        border-radius: 6px;
        font-size: 1rem;
        font-family: inherit;
        
        &:focus {
          outline: none;
          border-color: #28a745;
        }
      }
      
      textarea {
        resize: vertical;
        min-height: 100px;
      }
      
      .stars-input {
        display: flex;
        gap: 0.5rem;
        font-size: 1.5rem;
        color: #ffc107;
        cursor: pointer;
      }
    }
    
    button {
      padding: 0.75rem 2rem;
      background: #28a745;
      color: white;
      border: none;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      
      &:hover {
        background: #218838;
      }
    }
  }
`

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  h2 {
    font-size: 1.75rem;
    font-weight: bold;
    color: #333;
  }
  
  a {
    color: #28a745;
    text-decoration: none;
    font-weight: 600;
    
    &:hover {
      text-decoration: underline;
    }
  }
`

const ProductsScroll = styled.div`
  display: flex;
  gap: 1.5rem;
  overflow-x: auto;
  padding-bottom: 1rem;
  
  &::-webkit-scrollbar {
    height: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #28a745;
    border-radius: 4px;
  }
  
  > * {
    flex-shrink: 0;
    width: 250px;
  }
`

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [product, setProduct] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [peopleAlsoBought, setPeopleAlsoBought] = useState([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [activeTab, setActiveTab] = useState('description')
  const [reviewFilter, setReviewFilter] = useState('all')

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    setLoading(true)
    try {
      const response = await api.get(`/products/${id}`)
      const productData = response.data?.data || response.data
      setProduct(productData)
      
      // Fetch related products from same category
      if (productData.category) {
        const categoryId = typeof productData.category === 'object' 
          ? productData.category._id 
          : productData.category
        
        const relatedRes = await api.get(`/products?category=${categoryId}&limit=4`)
        const relatedData = relatedRes.data?.data || relatedRes.data || []
        setRelatedProducts(relatedData.filter(p => p._id !== id).slice(0, 4))
      }
      
      // Fetch "people also bought" - random products
      const alsoBoughtRes = await api.get('/products?limit=4')
      const alsoBoughtData = alsoBoughtRes.data?.data || alsoBoughtRes.data || []
      setPeopleAlsoBought(alsoBoughtData.filter(p => p._id !== id).slice(0, 4))
    } catch (error) {
      console.error('Error fetching product:', error)
      toast.error('Product not found')
      navigate('/products')
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  const handleBuyNow = () => {
    addToCart(product, quantity)
    navigate('/checkout')
  }

  const handleWishlistToggle = () => {
    if (isInWishlist(product._id)) {
      removeFromWishlist(product._id)
    } else {
      addToWishlist(product)
    }
  }

  if (loading) {
    return <Container>Loading...</Container>
  }

  if (!product) {
    return <Container>Product not found</Container>
  }

  const price = product.price || 0
  const originalPrice = product.salePrice ? product.price : null
  const finalPrice = product.salePrice || product.price || 0
  const discount = originalPrice 
    ? Math.round(((originalPrice - finalPrice) / originalPrice) * 100) 
    : null

  const images = product.images || (product.image ? [product.image] : [])
  const categoryName = typeof product.category === 'object' 
    ? product.category.name 
    : product.category || 'Products'

  // Sample reviews data (since backend doesn't have reviews yet)
  const reviews = [
    {
      id: 1,
      name: 'Emma W.',
      rating: 5,
      text: 'Super crisp and sweet, no bruises at all. I order these every week now and they taste like they came straight from the farm.',
      date: '2 days ago'
    },
    {
      id: 2,
      name: 'Jason K.',
      rating: 4,
      text: 'Great flavor and size. One apple is enough for a snack. A couple were slightly softer than I like but still tasty.',
      date: '1 week ago'
    }
  ]

  const ratingDistribution = {
    5: 85,
    4: 10,
    3: 3,
    2: 1,
    1: 1
  }

  return (
    <Container>
      <Breadcrumb>
        <Link to="/">Home</Link>
        {product.category && (
          <>
            <span>{'>'}</span>
            <Link to={`/products?category=${typeof product.category === 'object' ? product.category._id : product.category}`}>
              {categoryName}
            </Link>
          </>
        )}
        <span>{'>'}</span>
        <span>{product.name}</span>
      </Breadcrumb>

      <ProductContainer>
        <ImageSection>
          {images.length > 1 && (
            <div className="thumbnails">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className={`thumbnail ${selectedImage === idx ? 'active' : ''}`}
                  onClick={() => setSelectedImage(idx)}
                >
                  <img 
                    src={img} 
                    alt={`${product.name} ${idx + 1}`}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/80x80?text=No+Image'
                    }}
                  />
                </div>
              ))}
            </div>
          )}
          <div className="main-image">
            {images[selectedImage] ? (
              <>
                <img 
                  src={images[selectedImage]} 
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/600x600?text=No+Image'
                  }}
                />
                <div className="zoom-note">Zoom in for detail when viewing on desktop.</div>
              </>
            ) : (
              <img 
                src="https://via.placeholder.com/600x600?text=No+Image" 
                alt={product.name}
              />
            )}
          </div>
        </ImageSection>

        <DetailsSection>
          <h1>{product.name}</h1>
          <p className="description">{product.description || 'Crisp, juicy apples picked daily from local farms.'}</p>
          
          <div className="tags">
            <span className="tag fresh">Fresh</span>
            {discount && <span className="tag sale">Sale -{discount}%</span>}
            <span className="tag stock">In stock</span>
            {product.organic && <span className="tag organic">Organic</span>}
          </div>

          {product.rating && (
            <div className="rating">
              <span className="stars">★★★★★</span>
              <span>{product.rating} ({product.numReviews || 0} reviews)</span>
            </div>
          )}

          <div className="price-section">
            <span className="current-price">${finalPrice.toFixed(2)}</span>
            {originalPrice && (
              <>
                <span className="original-price">${originalPrice.toFixed(2)}</span>
                {discount && <span className="discount">Save {discount}% incl. all taxes</span>}
              </>
            )}
          </div>

          <div className="product-info">
            {product.weight && (
              <div className="info-row">
                <span className="label">Weight:</span>
                <span className="value">{product.weight}</span>
              </div>
            )}
            {product.sku && (
              <div className="info-row">
                <span className="label">SKU:</span>
                <span className="value">{product.sku}</span>
              </div>
            )}
            <div className="info-row">
              <span className="label">Delivery:</span>
              <span className="value">Today, 5-7 PM</span>
            </div>
            <div className="info-row">
              <span className="label">Category:</span>
              <span className="value">{categoryName}</span>
            </div>
            {product.brand && (
              <div className="info-row">
                <span className="label">Brand:</span>
                <span className="value">{product.brand}</span>
              </div>
            )}
            {product.origin && (
              <div className="info-row">
                <span className="label">Origin:</span>
                <span className="value">{product.origin}</span>
              </div>
            )}
          </div>

          <div className="quantity-section">
            <label>Quantity:</label>
            <div className="quantity-controls">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <FiMinus />
              </button>
              <input 
                type="number" 
                value={quantity} 
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
              />
              <button onClick={() => setQuantity(quantity + 1)}>
                <FiPlus />
              </button>
            </div>
          </div>

          <div className="action-buttons">
            <button className="add-cart" onClick={handleAddToCart}>
              <FiShoppingCart />
              Add to cart
            </button>
            <button className="buy-now" onClick={handleBuyNow}>
              Buy now
            </button>
            <button 
              className={`wishlist ${isInWishlist(product._id) ? 'active' : ''}`}
              onClick={handleWishlistToggle}
              title={isInWishlist(product._id) ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <FiHeart />
            </button>
          </div>

          <div className="assurances">
            <div className="assurance">
              <span>✓</span>
              <span>Free delivery over $25</span>
            </div>
            <div className="assurance">
              <span>✓</span>
              <span>Freshness guaranteed</span>
            </div>
            <div className="assurance">
              <span>✓</span>
              <span>Secure payment</span>
            </div>
          </div>
        </DetailsSection>
      </ProductContainer>

      <Tabs>
        <div className="tab-buttons">
          <button 
            className={activeTab === 'description' ? 'active' : ''}
            onClick={() => setActiveTab('description')}
          >
            Description
          </button>
          <button 
            className={activeTab === 'info' ? 'active' : ''}
            onClick={() => setActiveTab('info')}
          >
            Additional info
          </button>
          <button 
            className={activeTab === 'reviews' ? 'active' : ''}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'description' && (
            <TabContentGrid>
              <div>
                <p style={{ marginBottom: '1.5rem', lineHeight: '1.8', color: '#666' }}>
                  {product.fullDescription || 'Juicy, crunchy and perfectly sweet, Honeycrisp apples are a family favorite for snacking, baking and salads. Our apples are hand-picked at peak ripeness from certified organic orchards, then carefully packed to keep them bruise-free.'}
                </p>
                
                <h3 style={{ marginBottom: '1rem', color: '#333' }}>Nutrition & ingredients</h3>
                <NutritionTable>
                  <thead>
                    <tr>
                      <th>Nutrient</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Serving size</td>
                      <td>1 medium apple (182 g)</td>
                    </tr>
                    <tr>
                      <td>Calories</td>
                      <td>95</td>
                    </tr>
                    <tr>
                      <td>Carbohydrates</td>
                      <td>25 g</td>
                    </tr>
                    <tr>
                      <td>Dietary Fiber</td>
                      <td>4 g</td>
                    </tr>
                    <tr>
                      <td>Sugars</td>
                      <td>19 g</td>
                    </tr>
                    <tr>
                      <td>Ingredients</td>
                      <td>100% organic Honeycrisp apples</td>
                    </tr>
                  </tbody>
                </NutritionTable>
                
                <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: '#333' }}>Storage instructions</h3>
                <p style={{ lineHeight: '1.8', color: '#666' }}>
                  Store apples in the refrigerator crisper drawer for up to 2 weeks. Keep away from strong-smelling foods. For best flavor and crispness, bring to room temperature 10-15 minutes before eating.
                </p>
              </div>
              
              <div>
                <SidebarBox>
                  <h3>Delivery & returns</h3>
                  <div className="info-item">
                    <div className="label">Same-day</div>
                    <div className="value">Order by 3 PM</div>
                  </div>
                  <div className="info-item">
                    <div className="label">Standard</div>
                    <div className="value">Tomorrow, 9 AM - 9 PM</div>
                  </div>
                  <div className="info-item">
                    <div className="label">Returns</div>
                    <div className="value">Within 24 hours if not fresh</div>
                  </div>
                  <div className="info-item">
                    <div className="value" style={{ color: '#28a745', fontWeight: '600' }}>
                      No-contact delivery available
                    </div>
                  </div>
                </SidebarBox>
                
                <SidebarBox>
                  <h3>Seller information</h3>
                  <div className="info-item">
                    <div className="label">Sold by</div>
                    <div className="value">{product.brand || 'Green Valley Farms'}</div>
                  </div>
                  <div className="info-item">
                    <div className="label">Rating</div>
                    <div className="value">4.0 (1.2k reviews)</div>
                  </div>
                  <div className="info-item">
                    <div className="label">Location</div>
                    <div className="value">{product.origin || 'Yakima, WA'}</div>
                  </div>
                  <Link to={`/products?brand=${product.brand || 'green-valley-farms'}`}>
                    View all products
                  </Link>
                </SidebarBox>
              </div>
            </TabContentGrid>
          )}
          
          {activeTab === 'info' && (
            <div>
              <p>Additional product information will be displayed here.</p>
            </div>
          )}
          
          {activeTab === 'reviews' && (
            <ReviewsSection>
              <div className="reviews-header">
                <div className="rating-summary">
                  <div className="overall-rating">{product.rating || 4.7}</div>
                  <div className="reviews-count">
                    {product.numReviews || 178} reviews - 97% would buy again
                  </div>
                </div>
              </div>
              
              <div className="rating-chart">
                {[5, 4, 3, 2, 1].map((stars) => (
                  <div key={stars} className="bar-row">
                    <div className="stars">{stars} stars</div>
                    <div className="bar">
                      <div 
                        className="fill" 
                        style={{ width: `${ratingDistribution[stars] || 0}%` }}
                      ></div>
                    </div>
                    <div className="count">{ratingDistribution[stars] || 0}%</div>
                  </div>
                ))}
              </div>
              
              <div className="filters">
                <button 
                  className={reviewFilter === 'all' ? 'active' : ''}
                  onClick={() => setReviewFilter('all')}
                >
                  All
                </button>
                <button 
                  className={reviewFilter === '5' ? 'active' : ''}
                  onClick={() => setReviewFilter('5')}
                >
                  5 stars
                </button>
                <button 
                  className={reviewFilter === '4' ? 'active' : ''}
                  onClick={() => setReviewFilter('4')}
                >
                  4 stars
                </button>
                <button 
                  className={reviewFilter === 'photos' ? 'active' : ''}
                  onClick={() => setReviewFilter('photos')}
                >
                  With photos
                </button>
                <button 
                  className={reviewFilter === 'recent' ? 'active' : ''}
                  onClick={() => setReviewFilter('recent')}
                >
                  Recent
                </button>
              </div>
              
              <div>
                {reviews.map((review) => (
                  <div key={review.id} className="review-item">
                    <div className="review-header">
                      <div className="reviewer">{review.name}</div>
                      <div className="date">{review.date}</div>
                    </div>
                    <div className="review-text">{review.text}</div>
                  </div>
                ))}
              </div>
              
              <div className="add-review">
                <h3>Add a review</h3>
                <div className="form-group">
                  <label>Your rating</label>
                  <div className="stars-input">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FiStar key={star} />
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label>Review title</label>
                  <input type="text" placeholder="E.g. Super fresh and crunchy" />
                </div>
                <div className="form-group">
                  <label>Your review</label>
                  <textarea placeholder="Share more about taste, freshness and packaging..." />
                </div>
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" placeholder="Enter your name" />
                </div>
                <button>Submit review</button>
              </div>
            </ReviewsSection>
          )}
        </div>
      </Tabs>

      {relatedProducts.length > 0 && (
        <div style={{ marginTop: '4rem' }}>
          <SectionHeader>
            <h2>Related products</h2>
            <Link to={`/products?category=${typeof product.category === 'object' ? product.category._id : product.category}`}>
              View all
            </Link>
          </SectionHeader>
          <ProductsScroll>
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct._id} product={relatedProduct} />
            ))}
          </ProductsScroll>
        </div>
      )}

      {peopleAlsoBought.length > 0 && (
        <div style={{ marginTop: '4rem' }}>
          <SectionHeader>
            <h2>People also bought</h2>
            <Link to="/products">View all</Link>
          </SectionHeader>
          <ProductsScroll>
            {peopleAlsoBought.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </ProductsScroll>
        </div>
      )}
    </Container>
  )
}

export default ProductDetails
