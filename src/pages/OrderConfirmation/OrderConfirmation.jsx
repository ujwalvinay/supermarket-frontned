import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import styled from 'styled-components'
import { FiCheckCircle, FiHome, FiPackage } from 'react-icons/fi'

const Container = styled.div`
  max-width: 800px;
  margin: 4rem auto;
  padding: 0 1rem;
  text-align: center;
`

const SuccessCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
`

const SuccessIcon = styled.div`
  width: 80px;
  height: 80px;
  background: #28a745;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  color: white;
  font-size: 2.5rem;
`

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #333;
`

const Message = styled.p`
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
  line-height: 1.6;
`

const OrderDetails = styled.div`
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  text-align: left;
  
  h3 {
    margin-bottom: 1rem;
    color: #333;
  }
  
  .detail-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.75rem;
    font-size: 0.875rem;
    
    .label {
      color: #666;
    }
    
    .value {
      font-weight: 600;
      color: #333;
    }
  }
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`

const Button = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 2rem;
  background: ${props => props.primary ? '#28a745' : 'white'};
  color: ${props => props.primary ? 'white' : '#28a745'};
  border: 2px solid #28a745;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
  
  &:hover {
    background: ${props => props.primary ? '#218838' : '#f8f9fa'};
    transform: translateY(-2px);
  }
`

const OrderConfirmation = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('orderId')
  const [countdown, setCountdown] = useState(10)

  useEffect(() => {
    // Countdown timer
    const countdownTimer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownTimer)
          navigate('/')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    // Auto-redirect to home after 10 seconds
    const redirectTimer = setTimeout(() => {
      navigate('/')
    }, 10000)

    return () => {
      clearTimeout(redirectTimer)
      clearInterval(countdownTimer)
    }
  }, [navigate])

  return (
    <Container>
      <SuccessCard>
        <SuccessIcon>
          <FiCheckCircle />
        </SuccessIcon>
        
        <Title>Order Placed Successfully!</Title>
        <Message>
          Thank you for your order! We've received your order and will begin processing it right away.
          You'll receive a confirmation email shortly.
        </Message>

        {orderId && (
          <OrderDetails>
            <h3>Order Details</h3>
            <div className="detail-row">
              <span className="label">Order ID:</span>
              <span className="value">#{orderId.slice(-8)}</span>
            </div>
            <div className="detail-row">
              <span className="label">Payment Method:</span>
              <span className="value">Cash on Delivery</span>
            </div>
            <div className="detail-row">
              <span className="label">Status:</span>
              <span className="value">Pending</span>
            </div>
            <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}>
              You can track your order status in your profile page.
            </p>
          </OrderDetails>
        )}

        <ButtonGroup>
          <Button primary to="/">
            <FiHome />
            Back to Home
          </Button>
          <Button to="/profile?tab=orders">
            <FiPackage />
            View Orders
          </Button>
        </ButtonGroup>

        <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: '#666' }}>
          You will be redirected to the home page in {countdown} seconds...
        </p>
      </SuccessCard>
    </Container>
  )
}

export default OrderConfirmation

