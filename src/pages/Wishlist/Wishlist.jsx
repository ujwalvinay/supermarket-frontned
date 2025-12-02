import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { useWishlist } from '../../context/WishlistContext'
import { useCart } from '../../context/CartContext'
import ProductCard from '../../components/ProductCard/ProductCard'
import { FiTrash2, FiShoppingCart } from 'react-icons/fi'
import { toast } from 'react-toastify'

const Container = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
`

const Header = styled.div`
  margin-bottom: 2rem;
  
  h1 {
    font-size: 2rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
    color: #333;
  }
  
  .breadcrumb {
    color: #666;
    font-size: 0.875rem;
    
    a {
      color: #28a745;
      text-decoration: none;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
`

const ActionsBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  
  .info {
    color: #666;
    font-size: 0.875rem;
  }
  
  .actions {
    display: flex;
    gap: 1rem;
    
    button {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      
      &.clear-btn {
        background: #dc3545;
        color: white;
        
        &:hover {
          background: #c82333;
        }
      }
      
      &.add-all-btn {
        background: #28a745;
        color: white;
        
        &:hover {
          background: #218838;
        }
      }
    }
  }
`

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }
`

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  
  .icon {
    font-size: 4rem;
    color: #ddd;
    margin-bottom: 1rem;
  }
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: #333;
  }
  
  p {
    color: #666;
    margin-bottom: 2rem;
  }
  
  a {
    display: inline-block;
    padding: 0.75rem 2rem;
    background: #28a745;
    color: white;
    text-decoration: none;
    border-radius: 6px;
    font-weight: 600;
    transition: background 0.3s;
    
    &:hover {
      background: #218838;
    }
  }
`

const Wishlist = () => {
  const { wishlistItems, clearWishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  const handleAddAllToCart = () => {
    wishlistItems.forEach((item) => {
      addToCart(item, 1)
    })
    toast.success(`Added ${wishlistItems.length} item(s) to cart`)
  }

  const handleClearWishlist = () => {
    if (window.confirm('Are you sure you want to clear your wishlist?')) {
      clearWishlist()
    }
  }

  return (
    <Container>
      <Header>
        <div className="breadcrumb">
          <Link to="/">Home</Link> {'>'} Wishlist
        </div>
        <h1>My Wishlist</h1>
      </Header>

      {wishlistItems.length === 0 ? (
        <EmptyState>
          <div className="icon">♡</div>
          <h2>Your wishlist is empty</h2>
          <p>Start adding products you love to your wishlist!</p>
          <Link to="/products">Browse Products</Link>
        </EmptyState>
      ) : (
        <>
          <ActionsBar>
            <div className="info">
              {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} in your wishlist
            </div>
            <div className="actions">
              <button className="add-all-btn" onClick={handleAddAllToCart}>
                <FiShoppingCart />
                Add All to Cart
              </button>
              <button className="clear-btn" onClick={handleClearWishlist}>
                <FiTrash2 />
                Clear Wishlist
              </button>
            </div>
          </ActionsBar>

          <ProductsGrid>
            {wishlistItems.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </ProductsGrid>
        </>
      )}
    </Container>
  )
}

export default Wishlist

