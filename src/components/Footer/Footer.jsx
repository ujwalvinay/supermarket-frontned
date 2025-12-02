import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi'

const FooterContainer = styled.footer`
  background: #2c3e50;
  color: #ecf0f1;
  margin-top: 4rem;
`

const FooterTop = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
`

const FooterSection = styled.div`
  h3 {
    margin-bottom: 1rem;
    color: #fff;
    font-size: 1.1rem;
  }
  
  p {
    color: #bdc3c7;
    line-height: 1.8;
    margin-bottom: 0.5rem;
  }
  
  ul {
    list-style: none;
    
    li {
      margin-bottom: 0.5rem;
      
      a {
        color: #bdc3c7;
        text-decoration: none;
        transition: color 0.3s;
        
        &:hover {
          color: #28a745;
        }
      }
    }
  }
`

const FooterBottom = styled.div`
  background: #1a252f;
  padding: 2rem 1rem;
  text-align: center;
  color: #95a5a6;
`

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  
  a {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #34495e;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ecf0f1;
    transition: background 0.3s;
    
    &:hover {
      background: #28a745;
    }
  }
`

const ServiceBadges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2rem;
  
  @media (max-width: 768px) {
    gap: 0.75rem;
    margin-top: 1.5rem;
  }
  
  .badge {
    padding: 0.5rem 1rem;
    background: #28a745;
    border-radius: 20px;
    font-size: 0.875rem;
    color: white;
    
    @media (max-width: 768px) {
      padding: 0.4rem 0.75rem;
      font-size: 0.75rem;
    }
  }
`

const Footer = () => {
  return (
    <FooterContainer>
      <FooterTop>
        <FooterSection>
          <h3>FoodMart</h3>
          <p>
            Fresh groceries delivered in minutes. Handpicked quality, transparent 
            sourcing and everyday low prices.
          </p>
          <SocialLinks>
            <a href="#" aria-label="Facebook"><FiFacebook /></a>
            <a href="#" aria-label="Twitter"><FiTwitter /></a>
            <a href="#" aria-label="Instagram"><FiInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
          </SocialLinks>
        </FooterSection>
        
        <FooterSection>
          <h3>Shop</h3>
          <ul>
            <li><Link to="/products?category=fruits">Fruits & Vegetables</Link></li>
            <li><Link to="/products?category=bakery">Bakery & Breads</Link></li>
            <li><Link to="/products?category=dairy">Dairy & Eggs</Link></li>
            <li><Link to="/products?category=snacks">Snacks</Link></li>
          </ul>
        </FooterSection>
        
        <FooterSection>
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/press">Press</Link></li>
          </ul>
        </FooterSection>
        
        <FooterSection>
          <h3>Support</h3>
          <ul>
            <li><Link to="/help">Help center</Link></li>
            <li><Link to="/shipping">Shipping & returns</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
            <li><Link to="/privacy">Privacy policy</Link></li>
          </ul>
        </FooterSection>
      </FooterTop>
      
      <ServiceBadges style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <div className="badge">100% secure checkout</div>
        <div className="badge">Same-day delivery in select cities</div>
        <div className="badge">Quality guaranteed</div>
        <div className="badge">Support 7 days a week</div>
      </ServiceBadges>
      
      <FooterBottom>
        <p>© 2025 FoodMart. All rights reserved.</p>
        <p style={{ marginTop: '0.5rem' }}>Made with fresh ingredients.</p>
      </FooterBottom>
    </FooterContainer>
  )
}

export default Footer

