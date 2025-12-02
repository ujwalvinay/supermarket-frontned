import { Link, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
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
`

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  h1 {
    font-size: 2rem;
    font-weight: bold;
    
    @media (max-width: 768px) {
      font-size: 1.5rem;
    }
  }
  
  .clear-cart {
    color: #dc3545;
    cursor: pointer;
    text-decoration: underline;
    font-size: 0.9rem;
    
    @media (max-width: 768px) {
      font-size: 0.875rem;
    }
    
    &:hover {
      color: #c82333;
    }
  }
`

const CartLayout = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`

const CartItems = styled.div`
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`

const CartItem = styled.div`
  display: grid;
  grid-template-columns: 150px 1fr auto;
  gap: 1.5rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid #e9ecef;
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 80px 1fr;
    gap: 0.75rem;
    padding: 1rem 0;
    position: relative;
  }
`

const ItemImage = styled.div`
  img {
    width: 100%;
    height: auto;
    border-radius: 8px;
    background: #f8f9fa;
  }
`

const ItemDetails = styled.div`
  h3 {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    color: #333;
    
    @media (max-width: 768px) {
      font-size: 1rem;
      margin-bottom: 0.375rem;
    }
  }
  
  .meta {
    color: #666;
    font-size: 0.875rem;
    margin-bottom: 0.5rem;
    
    @media (max-width: 768px) {
      font-size: 0.8rem;
      margin-bottom: 0.375rem;
    }
  }
  
  .tags {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
    flex-wrap: wrap;
    
    @media (max-width: 768px) {
      margin-bottom: 0.5rem;
    }
    
    .tag {
      padding: 0.25rem 0.5rem;
      background: #e8f5e9;
      color: #2e7d32;
      border-radius: 12px;
      font-size: 0.75rem;
      
      @media (max-width: 768px) {
        font-size: 0.7rem;
        padding: 0.2rem 0.4rem;
      }
    }
  }
  
  .note {
    font-size: 0.875rem;
    color: #666;
    font-style: italic;
    
    @media (max-width: 768px) {
      font-size: 0.8rem;
    }
  }
`

const ItemActions = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  
  @media (max-width: 768px) {
    grid-column: 1 / -1;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.75rem;
    padding-top: 0.75rem;
    border-top: 1px solid #e9ecef;
  }
  
  .quantity-controls {
    display: flex;
    align-items: center;
    border: 1px solid #ddd;
    border-radius: 6px;
    margin-bottom: 1rem;
    
    @media (max-width: 768px) {
      margin-bottom: 0;
      order: 1;
    }
    
    button {
      width: 32px;
      height: 32px;
      background: #f8f9fa;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      
      @media (max-width: 768px) {
        width: 36px;
        height: 36px;
      }
      
      &:hover {
        background: #e9ecef;
      }
    }
    
    input {
      width: 50px;
      height: 32px;
      border: none;
      text-align: center;
      font-size: 1rem;
      
      @media (max-width: 768px) {
        width: 60px;
        height: 36px;
        font-size: 0.9rem;
      }
    }
  }
  
  .price {
    font-size: 1.25rem;
    font-weight: bold;
    color: #333;
    margin-bottom: 1rem;
    
    @media (max-width: 768px) {
      font-size: 1.1rem;
      margin-bottom: 0;
      order: 2;
    }
  }
  
  .actions {
    display: flex;
    gap: 1rem;
    
    @media (max-width: 768px) {
      order: 3;
    }
    
    button {
      background: none;
      border: none;
      color: #666;
      cursor: pointer;
      font-size: 0.875rem;
      text-decoration: underline;
      
      @media (max-width: 768px) {
        font-size: 0.8rem;
      }
      
      &:hover {
        color: #28a745;
      }
      
      &.remove {
        color: #dc3545;
        
        &:hover {
          color: #c82333;
        }
      }
    }
  }
`

const OrderSummary = styled.div`
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: fit-content;
  position: sticky;
  top: 100px;
  
  @media (max-width: 968px) {
    position: static;
  }
  
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`

const SummaryTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
`

const SummaryItems = styled.div`
  margin-bottom: 1.5rem;
  
  .item {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.75rem;
    font-size: 0.875rem;
    
    .name {
      color: #666;
    }
    
    .price {
      color: #333;
      font-weight: 600;
    }
  }
`

const PromoBadges = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  
  .badge {
    padding: 0.5rem 1rem;
    border-radius: 12px;
    font-size: 0.875rem;
    
    &.green {
      background: #e8f5e9;
      color: #2e7d32;
    }
    
    &.orange {
      background: #fff3e0;
      color: #e65100;
    }
  }
`

const CostBreakdown = styled.div`
  border-top: 1px solid #e9ecef;
  padding-top: 1rem;
  margin-bottom: 1.5rem;
  
  .row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.75rem;
    font-size: 0.875rem;
    
    &.total {
      font-size: 1.25rem;
      font-weight: bold;
      color: #333;
      border-top: 2px solid #e9ecef;
      padding-top: 0.75rem;
      margin-top: 0.75rem;
    }
  }
`

const PromoCode = styled.div`
  margin-bottom: 1.5rem;
  
  h3 {
    font-size: 1rem;
    margin-bottom: 0.75rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    
    .optional {
      font-size: 0.75rem;
      color: #666;
      font-weight: normal;
    }
  }
  
  .input-group {
    display: flex;
    gap: 0.5rem;
    
    input {
      flex: 1;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 6px;
    }
    
    button {
      padding: 0.75rem 1.5rem;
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
  
  .note {
    font-size: 0.75rem;
    color: #666;
    margin-top: 0.5rem;
  }
`

const CheckoutButton = styled(Link)`
  display: block;
  width: 100%;
  padding: 1rem;
  background: #28a745;
  color: white;
  text-align: center;
  border-radius: 6px;
  font-weight: 600;
  font-size: 1.1rem;
  text-decoration: none;
  transition: background 0.3s;
  
  &:hover {
    background: #218838;
  }
`

const EmptyCart = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  
  h2 {
    margin-bottom: 1rem;
    color: #333;
  }
  
  p {
    color: #666;
    margin-bottom: 2rem;
  }
  
  a {
    display: inline-block;
    padding: 1rem 2rem;
    background: #28a745;
    color: white;
    border-radius: 6px;
    text-decoration: none;
    font-weight: 600;
    
    &:hover {
      background: #218838;
    }
  }
`

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, getCartTotal } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const deliveryFee = getCartTotal() > 25 ? 0 : 2.99
  const serviceFee = 1.49
  const tax = getCartTotal() * 0.096
  const total = getCartTotal() + deliveryFee + serviceFee + tax

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart()
    }
  }

  if (cartItems.length === 0) {
    return (
      <Container>
        <Breadcrumb>
          <Link to="/">Home</Link> {'>'} Cart
        </Breadcrumb>
        <EmptyCart>
          <h2>Your cart is empty</h2>
          <p>Add some items to your cart to get started!</p>
          <Link to="/products">Continue Shopping</Link>
        </EmptyCart>
      </Container>
    )
  }

  return (
    <Container>
      <Breadcrumb>
        <Link to="/">Home</Link> {'>'} Cart
      </Breadcrumb>

      <Header>
        <div>
          <h1>Your cart</h1>
          <p style={{ color: '#666', marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Review your items before proceeding to checkout.
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ color: '#666', fontSize: '0.9rem' }}>{cartItems.length} items · Estimated total: ${total.toFixed(2)}</span>
        </div>
      </Header>

      <CartLayout>
        <CartItems>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2>Items in your cart</h2>
            <button className="clear-cart" onClick={handleClearCart}>
              Clear cart
            </button>
          </div>

          {cartItems.map((item) => {
            const price = item.salePrice || item.price || 0
            const itemTotal = price * item.quantity

            return (
              <CartItem key={item._id}>
                <ItemImage>
                  <img 
                    src={item.image || 'https://via.placeholder.com/150x150?text=No+Image'} 
                    alt={item.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/150x150?text=No+Image'
                    }}
                  />
                </ItemImage>

                <ItemDetails>
                  <h3>{item.name}</h3>
                  <div className="meta">
                    {item.category && `${typeof item.category === 'object' ? item.category.name : item.category} · `}
                    {item.brand && item.brand}
                  </div>
                  {item.tags && item.tags.length > 0 && (
                    <div className="tags">
                      {item.tags.slice(0, 2).map((tag, idx) => (
                        <span key={idx} className="tag">{tag}</span>
                      ))}
                    </div>
                  )}
                  {item.note && <div className="note">{item.note}</div>}
                </ItemDetails>

                <ItemActions>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>
                      <FiMinus />
                    </button>
                    <input 
                      type="number" 
                      value={item.quantity} 
                      onChange={(e) => updateQuantity(item._id, Math.max(1, parseInt(e.target.value) || 1))}
                      min="1"
                    />
                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>
                      <FiPlus />
                    </button>
                  </div>
                  <div className="price">${itemTotal.toFixed(2)}</div>
                  <div className="actions">
                    <button onClick={() => removeFromCart(item._id)} className="remove">
                      <FiTrash2 /> Remove
                    </button>
                  </div>
                </ItemActions>
              </CartItem>
            )
          })}

          <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>Delivery preferences</h3>
            <p style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.5rem' }}>
              You can update these later at checkout.
            </p>
            <p style={{ fontSize: '0.875rem', color: '#333' }}>
              Standard delivery to 10011. No-contact delivery available. Average delivery in 45-60 minutes.
            </p>
          </div>
        </CartItems>

        <OrderSummary>
          <SummaryTitle>Order summary</SummaryTitle>

          <SummaryItems>
            {cartItems.map((item) => {
              const price = item.salePrice || item.price || 0
              return (
                <div key={item._id} className="item">
                  <span className="name">{item.name} x{item.quantity}</span>
                  <span className="price">${(price * item.quantity).toFixed(2)}</span>
                </div>
              )
            })}
          </SummaryItems>

          <PromoBadges>
            <div className="badge green">Freshness guaranteed</div>
            {getCartTotal() > 25 && <div className="badge orange">Free delivery over $25</div>}
          </PromoBadges>

          <CostBreakdown>
            <div className="row">
              <span>Items subtotal</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            <div className="row">
              <span>Estimated delivery</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="row">
              <span>Service fee</span>
              <span>${serviceFee.toFixed(2)}</span>
            </div>
            <div className="row">
              <span>Estimated tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="row total">
              <span>Estimated total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </CostBreakdown>

          <p style={{ fontSize: '0.75rem', color: '#666', marginBottom: '1.5rem' }}>
            Final amounts may update based on delivery time and applied discounts at checkout.
          </p>

          <PromoCode>
            <h3>
              Add promo or gift card
              <span className="optional">(Optional)</span>
            </h3>
            <div className="input-group">
              <input type="text" placeholder="Enter code" />
              <button>Apply</button>
            </div>
            <p className="note">Discounts are applied before you place your order.</p>
          </PromoCode>

          <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>Secure checkout</h3>
            <p style={{ fontSize: '0.875rem', color: '#666' }}>
              You'll choose delivery slot and payment method next.
            </p>
          </div>

          <CheckoutButton 
            to={isAuthenticated ? "/checkout" : "/login?redirect=/checkout"}
            onClick={(e) => {
              if (!isAuthenticated) {
                e.preventDefault()
                toast.info('Please login to proceed to checkout')
                navigate('/login?redirect=/checkout')
              }
            }}
          >
            Go to checkout
          </CheckoutButton>
        </OrderSummary>
      </CartLayout>
    </Container>
  )
}

export default Cart

