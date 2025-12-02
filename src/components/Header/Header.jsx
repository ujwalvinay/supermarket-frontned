import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import styled from 'styled-components'
import { FiSearch, FiHeart, FiShoppingCart, FiUser, FiMenu, FiMapPin, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import api from '../../services/api'

const HeaderContainer = styled.header`
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
`

const TopBar = styled.div`
  background: #f8f9fa;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e9ecef;
`

const TopBarContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.875rem;
  color: #666;
  
  @media (max-width: 768px) {
    font-size: 0.75rem;
    padding: 0 0.75rem;
    
    span {
      display: none;
    }
  }
`

const MainHeader = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  
  @media (max-width: 768px) {
    padding: 0.75rem 0.5rem;
    gap: 0.75rem;
    flex-wrap: nowrap;
  }
`

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: bold;
  color: #ff6b35;
  text-decoration: none;
  
  @media (max-width: 768px) {
    font-size: 1.25rem;
    gap: 0.25rem;
  }
  
  .logo-icon {
    width: 40px;
    height: 40px;
    background: #ff6b35;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
    
    @media (max-width: 768px) {
      width: 32px;
      height: 32px;
      font-size: 0.875rem;
    }
  }
`

const SearchBar = styled.div`
  flex: 1;
  max-width: 600px;
  position: relative;
  
  @media (max-width: 768px) {
    display: none;
  }
  
  input {
    width: 100%;
    padding: 0.75rem 1rem 0.75rem 3rem;
    border: 2px solid #e9ecef;
    border-radius: 25px;
    font-size: 1rem;
    transition: border-color 0.3s;
    
    @media (max-width: 768px) {
      padding: 0.625rem 0.875rem 0.625rem 2.5rem;
      font-size: 0.875rem;
    }
    
    &:focus {
      border-color: #28a745;
      outline: none;
    }
  }
  
  .search-icon {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: #666;
    
    @media (max-width: 768px) {
      left: 0.75rem;
      font-size: 0.875rem;
    }
  }
`

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    gap: 0.75rem;
  }
`

const ActionButton = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  color: #333;
  text-decoration: none;
  font-size: 0.875rem;
  position: relative;
  
  @media (max-width: 768px) {
    font-size: 0.75rem;
    gap: 0.125rem;
    
    span:not(.badge) {
      display: none;
    }
  }
  
  .icon {
    font-size: 1.5rem;
    color: #28a745;
    
    @media (max-width: 768px) {
      font-size: 1.25rem;
    }
  }
  
  .badge {
    position: absolute;
    top: -5px;
    right: -5px;
    background: #ff6b35;
    color: white;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: bold;
    
    @media (max-width: 768px) {
      width: 18px;
      height: 18px;
      font-size: 0.7rem;
      top: -3px;
      right: -3px;
    }
  }
`

const NavBar = styled.nav`
  background: #fff;
  border-top: 1px solid #e9ecef;
  position: relative;
`

const NavWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  position: relative;
  display: flex;
  align-items: center;
  
  @media (max-width: 768px) {
    padding: 0 0.5rem;
  }
`

const NavArrow = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  color: #333;
  transition: all 0.3s;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    width: 28px;
    height: 28px;
    font-size: 0.875rem;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }
  
  &:hover {
    background: #f8f9fa;
    border-color: #28a745;
    color: #28a745;
  }
  
  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
  
  &.left {
    left: 0;
    
    @media (max-width: 768px) {
      left: -0.25rem;
    }
  }
  
  &.right {
    right: 0;
    
    @media (max-width: 768px) {
      right: -0.25rem;
    }
  }
`

const NavContent = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 2rem;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 0 2.5rem;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
  
  &::-webkit-scrollbar {
    display: none;
  }
  
  @media (max-width: 768px) {
    gap: 1.25rem;
    padding: 0 1.75rem;
  }
  
  @media (max-width: 480px) {
    gap: 1rem;
    padding: 0 1.5rem;
  }
  
  a {
    padding: 1rem 0;
    color: #333;
    text-decoration: none;
    white-space: nowrap;
    border-bottom: 2px solid transparent;
    transition: border-color 0.3s;
    flex-shrink: 0;
    font-size: 0.9rem;
    
    @media (max-width: 768px) {
      padding: 0.875rem 0;
      font-size: 0.8rem;
    }
    
    @media (max-width: 480px) {
      padding: 0.75rem 0;
      font-size: 0.75rem;
    }
    
    &:hover {
      border-bottom-color: #28a745;
      color: #28a745;
    }
  }
`

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #333;
  
  @media (max-width: 768px) {
    display: block;
  }
`

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth()
  const { getCartItemsCount } = useCart()
  const { getWishlistCount } = useWishlist()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [categories, setCategories] = useState([])
  const navContentRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    checkScrollButtons()
    const navContent = navContentRef.current
    if (navContent) {
      navContent.addEventListener('scroll', checkScrollButtons)
      window.addEventListener('resize', checkScrollButtons)
      return () => {
        navContent.removeEventListener('scroll', checkScrollButtons)
        window.removeEventListener('resize', checkScrollButtons)
      }
    }
  }, [categories])

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories')
      setCategories(response.data?.data || response.data || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const checkScrollButtons = () => {
    const navContent = navContentRef.current
    if (navContent) {
      const { scrollLeft, scrollWidth, clientWidth } = navContent
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1)
    }
  }

  const scrollNav = (direction) => {
    const navContent = navContentRef.current
    if (navContent) {
      const scrollAmount = 200
      const newScrollLeft = direction === 'left' 
        ? navContent.scrollLeft - scrollAmount
        : navContent.scrollLeft + scrollAmount
      
      navContent.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      })
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <HeaderContainer>
      <TopBar>
        <TopBarContent>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FiMapPin />
            <span>
              Delivery to {isAuthenticated && user?.address?.zipCode 
                ? user.address.zipCode 
                : '10011'}
            </span>
          </div>
          <div>
            {isAuthenticated ? (
              <span>Welcome, {user?.name || 'User'}</span>
            ) : (
              <Link to="/login" style={{ color: '#28a745', marginRight: '1rem' }}>
                Sign In
              </Link>
            )}
          </div>
        </TopBarContent>
      </TopBar>
      
      <MainHeader>
        <Logo to="/">
          <div className="logo-icon">F</div>
          <span>FoodMart</span>
        </Logo>
        
        <SearchBar>
          <FiSearch className="search-icon" />
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search for fruits, veggies, snacks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </SearchBar>
        
        <HeaderActions>
          <ActionButton to="/wishlist">
            <FiHeart className="icon" />
            {getWishlistCount() > 0 && (
              <span className="badge">{getWishlistCount()}</span>
            )}
            <span>Wishlist</span>
          </ActionButton>
          
          <ActionButton to="/cart">
            <FiShoppingCart className="icon" />
            {getCartItemsCount() > 0 && (
              <span className="badge">{getCartItemsCount()}</span>
            )}
            <span>My cart</span>
          </ActionButton>
          
          {isAuthenticated ? (
            <ActionButton to="/profile">
              <FiUser className="icon" />
              <span>Profile</span>
            </ActionButton>
          ) : (
            <ActionButton to="/login">
              <FiUser className="icon" />
              <span>Login</span>
            </ActionButton>
          )}
          
          <MobileMenuButton>
            <FiMenu />
          </MobileMenuButton>
        </HeaderActions>
      </MainHeader>
      
      <NavBar>
        <NavWrapper>
          <NavArrow
            className="left"
            onClick={() => scrollNav('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
          >
            <FiChevronLeft />
          </NavArrow>
          
          <NavContent ref={navContentRef}>
            {categories.length > 0 ? (
              categories.map((category) => (
                <Link 
                  key={category._id} 
                  to={`/products?category=${category._id}`}
                >
                  {category.name}
                </Link>
              ))
            ) : (
              <>
                <Link to="/products?category=fresh-fruits">Fresh Fruits</Link>
                <Link to="/products?category=vegetables">Vegetables</Link>
                <Link to="/products?category=bakery">Bakery</Link>
                <Link to="/products?category=dairy">Dairy</Link>
              </>
            )}
            <Link to="/products">All Products</Link>
          </NavContent>
          
          <NavArrow
            className="right"
            onClick={() => scrollNav('right')}
            disabled={!canScrollRight}
            aria-label="Scroll right"
          >
            <FiChevronRight />
          </NavArrow>
        </NavWrapper>
      </NavBar>
    </HeaderContainer>
  )
}

export default Header

