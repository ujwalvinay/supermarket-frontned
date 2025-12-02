import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import styled from 'styled-components'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import api from '../../services/api'

const Container = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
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
  
  .active {
    color: #28a745;
    font-weight: 600;
  }
`

const Layout = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  @media (max-width: 768px) {
    gap: 1rem;
  }
`

const CheckoutForm = styled.div`
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`

const Section = styled.div`
  margin-bottom: 2rem;
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #333;
  }
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    
    a {
      color: #28a745;
      text-decoration: none;
      font-size: 0.875rem;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
`

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  @media (max-width: 768px) {
    margin-bottom: 1rem;
  }
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: #333;
    font-size: 0.9rem;
    
    @media (max-width: 768px) {
      font-size: 0.875rem;
    }
  }
  
  input, textarea, select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 1rem;
    
    @media (max-width: 768px) {
      padding: 0.625rem;
      font-size: 0.9rem;
    }
    
    &:focus {
      border-color: #28a745;
      outline: none;
    }
  }
  
  textarea {
    resize: vertical;
    min-height: 80px;
    
    @media (max-width: 768px) {
      min-height: 60px;
    }
  }
  
  .note {
    font-size: 0.75rem;
    color: #666;
    margin-top: 0.25rem;
  }
`

const RadioGroup = styled.div`
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
  
  label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    font-weight: normal;
    
    input[type="radio"] {
      width: auto;
      margin: 0;
    }
  }
  
  .note {
    font-size: 0.75rem;
    color: #666;
    margin-left: 0.5rem;
  }
`

const TimeSlot = styled.div`
  border: 2px solid ${props => props.selected ? '#28a745' : '#e9ecef'};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    border-color: #28a745;
  }
  
  .time {
    font-weight: 600;
    margin-bottom: 0.25rem;
  }
  
  .description {
    font-size: 0.875rem;
    color: #666;
  }
  
  input[type="radio"] {
    display: none;
  }
`

const PaymentMethod = styled.div`
  border: 2px solid ${props => props.selected ? '#28a745' : '#e9ecef'};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    border-color: #28a745;
  }
  
  label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    font-weight: 600;
    margin-bottom: 0;
  }
  
  input[type="radio"] {
    display: none;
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
  
  @media (max-width: 768px) {
    font-size: 1.25rem;
    margin-bottom: 1rem;
  }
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
      font-size: 1.5rem;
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

const PlaceOrderButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.3s;
  
  &:hover {
    background: #218838;
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart()
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    phone: user?.phone || '',
    zipCode: user?.address?.zipCode || '',
    state: user?.address?.state || 'NY',
    country: user?.address?.country || 'USA',
    additionalDirections: '',
    addressType: 'home',
    deliveryTime: 'today-5-7',
    paymentMethod: 'cod'
  })

  const [loading, setLoading] = useState(false)

  // Update form data when user data is loaded
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.name || prev.fullName,
        street: user.address?.street || prev.street,
        city: user.address?.city || prev.city,
        phone: user.phone || prev.phone,
        zipCode: user.address?.zipCode || prev.zipCode,
        state: user.address?.state || prev.state || 'NY',
        country: user.address?.country || prev.country || 'USA'
      }))
    }
  }, [user])

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart')
    }
  }, [cartItems.length, navigate])

  if (cartItems.length === 0) {
    return null
  }

  const deliveryFee = getCartTotal() > 25 ? 0 : 2.99
  const serviceFee = 1.49
  const tax = getCartTotal() * 0.096
  const total = getCartTotal() + deliveryFee + serviceFee + tax

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Transform cart items to orderItems format expected by backend
      const orderItems = cartItems.map(item => ({
        product: item._id || item.id,
        quantity: item.quantity,
        price: item.salePrice || item.price || 0
      }))

      // Prepare shipping address (backend expects: street, city, state, zipCode, country)
      const orderData = {
        orderItems: orderItems,
        shippingAddress: {
          street: formData.street,
          city: formData.city,
          state: formData.state || 'NY',
          zipCode: formData.zipCode,
          country: formData.country || 'USA'
        },
        paymentMethod: 'cash', // Cash on delivery
        taxPrice: tax,
        shippingPrice: deliveryFee,
        totalPrice: total
      }

      const response = await api.post('/orders', orderData)
      const orderId = response.data?.data?._id || response.data?._id || response.data?.id
      
      // Clear cart after successful order
      clearCart()
      
      // Navigate to order confirmation page
      navigate(`/order-confirmation?orderId=${orderId}`)
    } catch (error) {
      console.error('Error placing order:', error)
      const errorMessage = error.response?.data?.message || error.response?.data?.error || 'Failed to place order. Please try again.'
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const timeSlots = [
    { id: 'today-5-7', time: 'Today • 5-7 PM', desc: 'Fastest • Free over $25' },
    { id: 'today-7-9', time: 'Today • 7-9 PM', desc: 'Evening delivery' },
    { id: 'tomorrow-9-11', time: 'Tomorrow • 9-11 AM', desc: 'Start-of-day slot' },
    { id: 'schedule', time: 'Schedule later', desc: 'Pick date & time after payment' }
  ]

  return (
    <Container>
      <Breadcrumb>
        <Link to="/">Home</Link> {'>'} 
        <Link to="/cart">Cart</Link> {'>'} 
        <span className="active">Checkout</span> {'>'} Confirmation
      </Breadcrumb>

      <h1 style={{ marginBottom: '0.5rem' }}>Checkout</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Securely complete your order in a few steps.
      </p>

      <form onSubmit={handleSubmit}>
        <Layout>
          <div>
            <CheckoutForm>
              <Section>
                <div className="section-header">
                  <h2>Delivery address</h2>
                  {user?.address?.street && (
                    <span style={{ fontSize: '0.875rem', color: '#28a745' }}>
                      ✓ Using saved address
                    </span>
                  )}
                </div>
                <FormGroup>
                  <label>Full name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="E.g. Emma Wilson"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>Street & house number</label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    placeholder="Apartment, floor, door code..."
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="New York"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>ZIP code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    placeholder="10011"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>Phone number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="E.g. +1 555 123 4567"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>Additional directions (optional)</label>
                  <textarea
                    name="additionalDirections"
                    value={formData.additionalDirections}
                    onChange={handleChange}
                    placeholder="Leave at door, call on arrival..."
                  />
                </FormGroup>
                <RadioGroup>
                  <label>
                    <input
                      type="radio"
                      name="addressType"
                      value="home"
                      checked={formData.addressType === 'home'}
                      onChange={handleChange}
                    />
                    Home
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="addressType"
                      value="office"
                      checked={formData.addressType === 'office'}
                      onChange={handleChange}
                    />
                    Office
                    <span className="note">Used to personalize delivery slots.</span>
                  </label>
                </RadioGroup>
              </Section>

              <Section>
                <h2>Delivery time</h2>
                <p style={{ marginBottom: '1rem', color: '#666' }}>
                  Choose a convenient time slot.
                </p>
                {timeSlots.map((slot) => (
                  <TimeSlot
                    key={slot.id}
                    selected={formData.deliveryTime === slot.id}
                    onClick={() => setFormData({ ...formData, deliveryTime: slot.id })}
                  >
                    <input
                      type="radio"
                      name="deliveryTime"
                      value={slot.id}
                      checked={formData.deliveryTime === slot.id}
                      onChange={handleChange}
                    />
                    <div className="time">{slot.time}</div>
                    <div className="description">{slot.desc}</div>
                  </TimeSlot>
                ))}
                <p style={{ fontSize: '0.875rem', color: '#666', marginTop: '1rem' }}>
                  No-contact delivery available. Your driver will leave the order at your door.
                </p>
              </Section>

              <Section>
                <div className="section-header">
                  <h2>Payment method</h2>
                  <span style={{ fontSize: '0.875rem', color: '#666' }}>
                    Pay when your order arrives.
                  </span>
                </div>
                <PaymentMethod
                  selected={formData.paymentMethod === 'cod'}
                  onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                >
                  <label>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleChange}
                    />
                    Cash on delivery
                  </label>
                  <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#666', marginLeft: '1.5rem' }}>
                    Pay with cash when your order is delivered. Exact change is appreciated.
                  </p>
                </PaymentMethod>
              </Section>
            </CheckoutForm>
          </div>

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

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ padding: '0.5rem 1rem', background: '#e8f5e9', borderRadius: '12px', fontSize: '0.875rem', color: '#2e7d32' }}>
                Freshness guaranteed
              </div>
              {getCartTotal() > 25 && (
                <div style={{ padding: '0.5rem 1rem', background: '#fff3e0', borderRadius: '12px', fontSize: '0.875rem', color: '#e65100' }}>
                  Free delivery over $25
                </div>
              )}
            </div>

            <CostBreakdown>
              <div className="row">
                <span>Items subtotal</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="row">
                <span>Delivery fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="row">
                <span>Service fee</span>
                <span>${serviceFee.toFixed(2)}</span>
              </div>
              <div className="row">
                <span>Taxes</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </CostBreakdown>

            <p style={{ fontSize: '0.75rem', color: '#666', marginBottom: '1.5rem' }}>
              Prices include all applicable taxes. You'll see the final total before placing your order.
            </p>

            <PromoCode>
              <h3>
                Promo code
                <span className="optional">(Optional)</span>
              </h3>
              <div className="input-group">
                <input type="text" placeholder="Enter code" />
                <button type="button">Apply</button>
              </div>
              <p className="note">One discount code can be applied per order.</p>
            </PromoCode>

            <PlaceOrderButton type="submit" disabled={loading}>
              {loading ? 'Placing order...' : `Place order • $${total.toFixed(2)}`}
            </PlaceOrderButton>

            <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '1rem', textAlign: 'center' }}>
              By placing your order, you agree to our Terms of Service and Privacy Policy.
            </p>
          </OrderSummary>
        </Layout>
      </form>
    </Container>
  )
}

export default Checkout

