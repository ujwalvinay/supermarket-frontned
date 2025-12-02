import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import styled from 'styled-components'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import api from '../../services/api'

const Container = styled.div`
  max-width: 1000px;
  margin: 2rem auto;
  padding: 0 1rem;
`

const Header = styled.div`
  margin-bottom: 2rem;
  
  h1 {
    font-size: 2rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
  }
`

const Tabs = styled.div`
  display: flex;
  gap: 1rem;
  border-bottom: 2px solid #e9ecef;
  margin-bottom: 2rem;
  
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
    
    &.active {
      color: #28a745;
      border-bottom-color: #28a745;
    }
    
    &:hover {
      color: #28a745;
    }
  }
`

const Card = styled.div`
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

const FormGroup = styled.div`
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
    
    &:focus {
      border-color: #28a745;
      outline: none;
    }
  }
  
  textarea {
    resize: vertical;
    min-height: 100px;
  }
`

const Button = styled.button`
  padding: 0.75rem 2rem;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  
  &:hover {
    background: #218838;
  }
  
  &.danger {
    background: #dc3545;
    
    &:hover {
      background: #c82333;
    }
  }
`

const OrderList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const OrderItem = styled.div`
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 1.5rem;
  
  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    
    .order-id {
      font-weight: 600;
      color: #333;
    }
    
    .order-date {
      color: #666;
      font-size: 0.875rem;
    }
  }
  
  .order-status {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 1rem;
    
    &.pending {
      background: #fff3cd;
      color: #856404;
    }
    
    &.processing {
      background: #d1ecf1;
      color: #0c5460;
    }
    
    &.shipped {
      background: #d4edda;
      color: #155724;
    }
    
    &.delivered {
      background: #d1ecf1;
      color: #0c5460;
    }
  }
  
  .order-items {
    margin-bottom: 1rem;
    
    .item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
      font-size: 0.875rem;
    }
  }
  
  .order-total {
    font-size: 1.25rem;
    font-weight: bold;
    color: #333;
    text-align: right;
  }
`

const Profile = () => {
  const { user, updateProfile, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [activeTab, setActiveTab] = useState('profile')
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: {
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zipCode: user?.address?.zipCode || '',
      country: user?.address?.country || 'USA'
    }
  })

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    const orderId = searchParams.get('order')
    const tab = searchParams.get('tab')
    if (orderId || tab === 'orders') {
      setActiveTab('orders')
    }

    fetchOrders()
  }, [isAuthenticated, navigate, searchParams])

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: {
          street: user.address?.street || '',
          city: user.address?.city || '',
          state: user.address?.state || '',
          zipCode: user.address?.zipCode || '',
          country: user.address?.country || 'USA'
        }
      })
    }
  }, [user])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await api.get('/orders/myorders')
      // Handle different response structures
      const ordersData = response.data?.data || response.data || []
      setOrders(Array.isArray(ordersData) ? ordersData : [])
    } catch (error) {
      console.error('Error fetching orders:', error)
      setOrders([])
      toast.error('Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name.startsWith('address.')) {
      const addressField = name.split('.')[1]
      setFormData({
        ...formData,
        address: {
          ...formData.address,
          [addressField]: value
        }
      })
    } else {
      setFormData({
        ...formData,
        [name]: value
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    await updateProfile(formData)
    // Toast notification is handled in AuthContext
    
    setLoading(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <Container>
      <Header>
        <h1>My Account</h1>
        <p style={{ color: '#666' }}>Manage your profile and orders</p>
      </Header>

      <Tabs>
        <button
          className={activeTab === 'profile' ? 'active' : ''}
          onClick={() => setActiveTab('profile')}
        >
          Profile
        </button>
        <button
          className={activeTab === 'orders' ? 'active' : ''}
          onClick={() => setActiveTab('orders')}
        >
          Orders
        </button>
      </Tabs>

      {activeTab === 'profile' && (
        <Card>
          <h2 style={{ marginBottom: '1.5rem' }}>Profile Information</h2>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </FormGroup>

            <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #e9ecef' }}>
              <h3 style={{ marginBottom: '1.5rem', color: '#333' }}>Delivery Address</h3>
              
              <FormGroup>
                <label>Street & House Number</label>
                <input
                  type="text"
                  name="address.street"
                  value={formData.address.street}
                  onChange={handleChange}
                  placeholder="Apartment, floor, door code..."
                />
              </FormGroup>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <FormGroup>
                  <label>City</label>
                  <input
                    type="text"
                    name="address.city"
                    value={formData.address.city}
                    onChange={handleChange}
                    placeholder="New York"
                  />
                </FormGroup>

                <FormGroup>
                  <label>ZIP Code</label>
                  <input
                    type="text"
                    name="address.zipCode"
                    value={formData.address.zipCode}
                    onChange={handleChange}
                    placeholder="10011"
                  />
                </FormGroup>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <FormGroup>
                  <label>State</label>
                  <input
                    type="text"
                    name="address.state"
                    value={formData.address.state}
                    onChange={handleChange}
                    placeholder="NY"
                  />
                </FormGroup>

                <FormGroup>
                  <label>Country</label>
                  <input
                    type="text"
                    name="address.country"
                    value={formData.address.country}
                    onChange={handleChange}
                    placeholder="USA"
                  />
                </FormGroup>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <Button type="submit" disabled={loading}>
                {loading ? 'Updating...' : 'Update Profile'}
              </Button>
              <Button type="button" className="danger" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </Form>
        </Card>
      )}

      {activeTab === 'orders' && (
        <Card>
          <h2 style={{ marginBottom: '1.5rem' }}>Order History</h2>
          {loading ? (
            <p style={{ color: '#666', textAlign: 'center', padding: '2rem' }}>
              Loading orders...
            </p>
          ) : orders.length === 0 ? (
            <p style={{ color: '#666', textAlign: 'center', padding: '2rem' }}>
              No orders yet. Start shopping to see your orders here!
            </p>
          ) : (
            <OrderList>
              {orders.map((order) => (
                <OrderItem key={order._id || order.id}>
                  <div className="order-header">
                    <span className="order-id">Order #{order._id ? order._id.slice(-8) : order.id?.slice(-8) || 'N/A'}</span>
                    <span className="order-date">
                      {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                  <span className={`order-status ${(order.status || 'pending').toLowerCase()}`}>
                    {(order.status || 'Pending').charAt(0).toUpperCase() + (order.status || 'Pending').slice(1)}
                  </span>
                  <div className="order-items">
                    {order.orderItems && order.orderItems.length > 0 ? (
                      order.orderItems.map((item, idx) => {
                        // Handle populated product (object) or product ID
                        const productName = item.product?.name || item.name || 'Unknown Item'
                        const itemPrice = item.price || 0
                        const itemQuantity = item.quantity || 1
                        return (
                          <div key={idx} className="item">
                            <span>{productName} x{itemQuantity}</span>
                            <span>${(itemPrice * itemQuantity).toFixed(2)}</span>
                          </div>
                        )
                      })
                    ) : (
                      <p style={{ color: '#666', fontSize: '0.875rem' }}>No items in this order</p>
                    )}
                  </div>
                  <div style={{ borderTop: '1px solid #e9ecef', paddingTop: '0.75rem', marginTop: '0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem', color: '#666' }}>
                      <span>Subtotal:</span>
                      <span>${((order.totalPrice || 0) - (order.taxPrice || 0) - (order.shippingPrice || 0)).toFixed(2)}</span>
                    </div>
                    {order.shippingPrice > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem', color: '#666' }}>
                        <span>Shipping:</span>
                        <span>${(order.shippingPrice || 0).toFixed(2)}</span>
                      </div>
                    )}
                    {order.taxPrice > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem', color: '#666' }}>
                        <span>Tax:</span>
                        <span>${(order.taxPrice || 0).toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                  <div className="order-total">
                    Total: ${(order.totalPrice || 0).toFixed(2)}
                  </div>
                </OrderItem>
              ))}
            </OrderList>
          )}
        </Card>
      )}
    </Container>
  )
}

export default Profile

