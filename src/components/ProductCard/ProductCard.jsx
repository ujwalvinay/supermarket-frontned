import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { FiHeart, FiShoppingCart } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { toast } from 'react-toastify'

const Card = styled.div`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
`

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  padding-top: 75%;
  overflow: hidden;
  background: #f8f9fa;
  
  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .badge {
    position: absolute;
    top: 10px;
    left: 10px;
    background: #28a745;
    color: white;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: bold;
  }
  
  .wishlist-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    background: white;
    border: none;
    border-radius: 50%;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s;
    
    &:hover {
      background: #f8f9fa;
    }
    
    &.active {
      color: #e91e63;
      background: rgba(233, 30, 99, 0.1);
    }
  }
`

const CardContent = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  
  @media (max-width: 768px) {
    padding: 0.75rem;
  }
`

const ProductName = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #333;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  
  @media (max-width: 768px) {
    font-size: 0.875rem;
    margin-bottom: 0.375rem;
  }
`

const ProductMeta = styled.div`
  font-size: 0.875rem;
  color: #666;
  margin-bottom: 0.5rem;
`

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  
  .tag {
    padding: 0.25rem 0.5rem;
    background: #e8f5e9;
    color: #2e7d32;
    border-radius: 12px;
    font-size: 0.75rem;
  }
`

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-bottom: 0.75rem;
  font-size: 0.875rem;
  color: #666;
  
  .stars {
    color: #ffc107;
  }
`

const PriceSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`

const Price = styled.div`
  .current {
    font-size: 1.25rem;
    font-weight: bold;
    color: #333;
  }
  
  .original {
    font-size: 0.875rem;
    color: #999;
    text-decoration: line-through;
    margin-left: 0.5rem;
  }
  
  .discount {
    font-size: 0.75rem;
    color: #28a745;
    margin-left: 0.5rem;
  }
`

const AddButton = styled.button`
  width: 100%;
  padding: 0.75rem;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background 0.3s;
  margin-top: auto;
  font-size: 0.9rem;
  
  @media (max-width: 768px) {
    padding: 0.625rem;
    font-size: 0.8rem;
    gap: 0.375rem;
  }
  
  &:hover {
    background: #218838;
  }
`

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const inWishlist = isInWishlist(product._id || product.id)
  
  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
  }

  const handleWishlistToggle = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (inWishlist) {
      removeFromWishlist(product._id || product.id)
    } else {
      addToWishlist(product)
    }
  }

  const price = product.salePrice || product.price || 0
  const originalPrice = product.salePrice ? product.price : null
  const discount = originalPrice 
    ? Math.round(((originalPrice - price) / originalPrice) * 100) 
    : null

  return (
    <Card>
      <Link to={`/products/${product._id || product.id}`}>
        <ImageContainer>
          {product.image && (
            <img 
              src={product.image} 
              alt={product.name}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x300?text=No+Image'
              }}
            />
          )}
          {product.isNew && <div className="badge">New</div>}
          {product.isFree && <div className="badge">Free</div>}
          <button 
            className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
            onClick={handleWishlistToggle}
          >
            <FiHeart />
          </button>
        </ImageContainer>
      </Link>
      
      <CardContent>
        <Link to={`/products/${product._id || product.id}`}>
          <ProductName>{product.name}</ProductName>
        </Link>
        
        <ProductMeta>
          {product.category && `${typeof product.category === 'object' ? product.category.name : product.category} · `}
          {product.brand && product.brand}
        </ProductMeta>
        
        {product.tags && product.tags.length > 0 && (
          <Tags>
            {product.tags.slice(0, 2).map((tag, idx) => (
              <span key={idx} className="tag">{tag}</span>
            ))}
          </Tags>
        )}
        
        {product.rating && (
          <Rating>
            <span className="stars">★★★★★</span>
            <span>({product.numReviews || product.reviews || 0} reviews)</span>
          </Rating>
        )}
        
        <PriceSection>
          <Price>
            <span className="current">${price.toFixed(2)}</span>
            {originalPrice && (
              <>
                <span className="original">${originalPrice.toFixed(2)}</span>
                {discount && <span className="discount">-{discount}%</span>}
              </>
            )}
          </Price>
        </PriceSection>
        
        <AddButton onClick={handleAddToCart}>
          <FiShoppingCart />
          Add to cart
        </AddButton>
      </CardContent>
    </Card>
  )
}

export default ProductCard

