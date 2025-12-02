import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { FiArrowRight } from 'react-icons/fi'
import Banner from '../../components/Banner/Banner'
import Section from '../../components/Section/Section'
import ProductCard from '../../components/ProductCard/ProductCard'
import CategoryCard from '../../components/CategoryCard/CategoryCard'
import api from '../../services/api'
import { getCategoryIcon, getCategoryColor } from '../../utils/categoryIcons'
import shakeImage from '../../public/shake.png'
import bgBanner1 from '../../public/bg banner 1.png'
import bgBanner2 from '../../public/bg banner 2.png'
import Phone from '../../public/phone.png'
const HomeContainer = styled.div`
  width: 100%;
`

const HeroSection = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1rem;
  align-items: stretch;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 1rem;
    margin: 1rem auto;
    padding: 0 0.75rem;
  }
  
  > div:first-child {
    height: 100%;
    
    @media (max-width: 968px) {
      min-height: 300px;
    }
  }
  
  > div:last-child {
    display: grid;
    grid-template-rows: 1fr 1fr;
    gap: 1rem;
    min-height: 500px;
    
    @media (max-width: 968px) {
      grid-template-rows: auto auto;
      min-height: auto;
      gap: 0.75rem;
    }
  }
`

const HeroBannerContainer = styled.div`
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  height: 100%;
  width: 100%;
`

const HeroBannerSlide = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${props => props.bgColor || 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)'};
  border-radius: 12px;
  padding: 3rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  opacity: ${props => props.active ? 1 : 0};
  transition: opacity 0.8s ease-in-out;
  pointer-events: ${props => props.active ? 'auto' : 'none'};
  
  @media (max-width: 768px) {
    padding: 1.5rem;
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .content {
    flex: 1;
    z-index: 2;
    
    @media (max-width: 768px) {
      text-align: center;
    }
  }
  
  h2 {
    font-size: 2.5rem;
    font-weight: bold;
    margin-bottom: 1rem;
    color: #333;
    
    @media (max-width: 768px) {
      font-size: 1.5rem;
      margin-bottom: 0.75rem;
    }
    
    @media (max-width: 480px) {
      font-size: 1.25rem;
    }
  }
  
  .shop-now {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6rem 1.2rem;
    background: #ffc107;
    color: #333;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.9rem;
    text-decoration: none;
    margin-top: 1rem;
    transition: all 0.3s;
    width: fit-content;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    
    @media (max-width: 768px) {
      margin: 1rem auto 0;
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
    }
    
    &:hover {
      background: #ffb300;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }
  }
  
  .product-image {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    
    @media (max-width: 768px) {
      max-width: 200px;
      margin: 0 auto;
    }
    
    img {
      max-width: 100%;
      max-height: 350px;
      object-fit: contain;
      filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.1));
      
      @media (max-width: 768px) {
        max-height: 200px;
      }
    }
  }
`

const CarouselDots = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 10;
`

const CarouselDot = styled.div`
  width: ${props => props.active ? '24px' : '8px'};
  height: 8px;
  border-radius: 4px;
  background: ${props => props.active ? '#ffc107' : 'rgba(255, 193, 7, 0.5)'};
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background: #ffc107;
    width: 24px;
  }
`

const BrandCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s, box-shadow 0.3s;
  display: flex;
  flex-direction: column;
  cursor: default;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
  
  img {
    width: 100%;
    height: 150px;
    object-fit: cover;
    margin-bottom: 1rem;
    background: #f8f9fa;
    border-radius: 6px;
  }
  
  h4 {
    margin-bottom: 0.5rem;
    font-size: 1rem;
    font-weight: 600;
    color: #333;
  }
  
  p {
    color: #666;
    font-size: 0.875rem;
    line-height: 1.6;
    margin: 0;
  }
`

const BlogCard = styled(Link)`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s, box-shadow 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
  
  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
  
  .content {
    padding: 1.5rem;
    
    h3 {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
      color: #333;
    }
    
    p {
      color: #666;
      font-size: 0.875rem;
      line-height: 1.6;
    }
  }
`

const DiscountSection = styled.div`
  max-width: 1200px;
  margin: 4rem auto;
  padding: 3rem;
  background: #e3f2fd;
  border-radius: 16px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  max-height: 700px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 250px;
    height: 250px;
    background-image: url("data:image/svg+xml,%3Csvg width='150' height='150' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 20 Q60 10 70 20 Q80 30 70 40 Q60 50 50 40 Q40 30 50 20' stroke='%23999' stroke-width='1.5' fill='none' opacity='0.2'/%3E%3Cpath d='M80 30 Q90 20 100 30 Q110 40 100 50 Q90 60 80 50 Q70 40 80 30' stroke='%23999' stroke-width='1.5' fill='none' opacity='0.2'/%3E%3Cpath d='M30 50 Q40 40 50 50 Q60 60 50 70 Q40 80 30 70 Q20 60 30 50' stroke='%23999' stroke-width='1.5' fill='none' opacity='0.2'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: top right;
    opacity: 0.25;
    pointer-events: none;
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 250px;
    height: 250px;
    background-image: url("data:image/svg+xml,%3Csvg width='150' height='150' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 130 Q60 140 70 130 Q80 120 70 110 Q60 100 50 110 Q40 120 50 130' stroke='%23999' stroke-width='1.5' fill='none' opacity='0.2'/%3E%3Cpath d='M80 120 Q90 130 100 120 Q110 110 100 100 Q90 90 80 100 Q70 110 80 120' stroke='%23999' stroke-width='1.5' fill='none' opacity='0.2'/%3E%3Cpath d='M30 100 Q40 110 50 100 Q60 90 50 80 Q40 70 30 80 Q20 90 30 100' stroke='%23999' stroke-width='1.5' fill='none' opacity='0.2'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: bottom left;
    opacity: 0.25;
    pointer-events: none;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 1.5rem;
    gap: 1.5rem;
    max-height: none;
    margin: 2rem auto;
  }
  
  .promo-content {
    position: relative;
    z-index: 2;
    
    h2 {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 1.5rem;
      color: #1a1a1a;
      line-height: 1.2;
      
      .highlight {
        color: #ff9800;
      }
      
      @media (max-width: 768px) {
        font-size: 1.75rem;
        margin-bottom: 1rem;
      }
      
      @media (max-width: 480px) {
        font-size: 1.5rem;
      }
    }
    
    p {
      color: #666;
      line-height: 1.8;
      font-size: 1rem;
      
      @media (max-width: 768px) {
        font-size: 0.9rem;
      }
    }
  }
  
  .signup-form {
    position: relative;
    z-index: 2;
    padding: 0;
    
    .form-group {
      margin-bottom: 1.5rem;
      
      @media (max-width: 768px) {
        margin-bottom: 1rem;
      }
      
      label {
        display: block;
        margin-bottom: 0.5rem;
        color: #333;
        font-weight: 600;
        font-size: 0.9rem;
        
        @media (max-width: 768px) {
          font-size: 0.875rem;
        }
      }
      
      input[type="text"],
      input[type="email"] {
        width: 100%;
        padding: 0.875rem;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-size: 1rem;
        transition: border-color 0.3s;
        
        @media (max-width: 768px) {
          padding: 0.75rem;
          font-size: 0.9rem;
        }
        
        &:focus {
          outline: none;
          border-color: #28a745;
        }
        
        &::placeholder {
          color: #999;
        }
      }
    }
    
    .checkbox-group {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
      
      @media (max-width: 768px) {
        margin-bottom: 1rem;
        gap: 0.5rem;
      }
      
      input[type="checkbox"] {
        width: 18px;
        height: 18px;
        cursor: pointer;
        accent-color: #28a745;
        
        @media (max-width: 768px) {
          width: 16px;
          height: 16px;
        }
      }
      
      label {
        color: #333;
        font-size: 0.9rem;
        cursor: pointer;
        margin: 0;
        
        @media (max-width: 768px) {
          font-size: 0.875rem;
        }
      }
    }
    
    .submit-btn {
      width: 100%;
      padding: 0.875rem;
      background: #333;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      transition: background 0.3s;
      
      @media (max-width: 768px) {
        padding: 0.75rem;
        font-size: 0.9rem;
      }
      
      &:hover {
        background: #555;
      }
    }
  }
`

const AppSection = styled.div`
  max-width: 1200px;
  margin: 4rem auto;
  padding: 3rem 1rem;
  background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
  border-radius: 12px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2rem 1rem;
    margin: 2rem auto;
    text-align: center;
  }
  
  @media (max-width: 768px) {
    padding: 1.5rem 0.75rem;
    gap: 1.5rem;
  }
  
  .phone-image {
    display: flex;
    justify-content: center;
    align-items: center;
    
    img {
      max-width: 100%;
      height: auto;
      max-height: 400px;
      
      @media (max-width: 968px) {
        max-height: 300px;
      }
    }
  }
  
  .content {
    h2 {
      font-size: 2rem;
      font-weight: bold;
      margin-bottom: 1rem;
      color: #333;
      
      @media (max-width: 768px) {
        font-size: 1.5rem;
        margin-bottom: 0.75rem;
      }
    }
    
    p {
      color: #666;
      margin-bottom: 2rem;
      line-height: 1.8;
      
      @media (max-width: 768px) {
        font-size: 0.9rem;
        margin-bottom: 1.5rem;
      }
    }
    
    .app-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      
      @media (max-width: 968px) {
        justify-content: center;
      }
      
      @media (max-width: 768px) {
        flex-direction: column;
        gap: 0.75rem;
      }
      
      a {
        display: inline-block;
        padding: 0.75rem 1.5rem;
        background: #333;
        color: white;
        border-radius: 8px;
        text-decoration: none;
        font-weight: 600;
        transition: background 0.3s;
        
        @media (max-width: 768px) {
          width: 100%;
          padding: 0.875rem 1rem;
          font-size: 0.9rem;
        }
        
        &:hover {
          background: #555;
        }
      }
    }
  }
`

const SearchTerms = styled.div`
  max-width: 1200px;
  margin: 3rem auto;
  padding: 0 1rem;
  
  h3 {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    color: #333;
  }
  
  .terms {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    
    a {
      padding: 0.5rem 1rem;
      background: #f8f9fa;
      border-radius: 20px;
      text-decoration: none;
      color: #333;
      font-size: 0.875rem;
      transition: all 0.3s;
      
      &:hover {
        background: #28a745;
        color: white;
      }
    }
  }
`

const heroSlides = [
  {
    title: 'Fresh Smoothie & Summer Juice',
    link: '/products?category=beverages',
    bgColor: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)',
    productImage: shakeImage
  },
  {
    title: 'Organic Fruits & Vegetables',
    link: '/products?category=fresh-fruits',
    bgColor: 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)',
    productImage: shakeImage
  },
  {
    title: 'Fresh Bakery & Dairy Products',
    link: '/products?category=bakery',
    bgColor: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%)',
    productImage: shakeImage
  }
]

const Home = () => {
  const [trendingProducts, setTrendingProducts] = useState([])
  const [bestSellingProducts, setBestSellingProducts] = useState([])
  const [mostPopularProducts, setMostPopularProducts] = useState([])
  const [justArrivedProducts, setJustArrivedProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [productTags, setProductTags] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Fetch categories
      const categoriesRes = await api.get('/categories')
      const categoriesData = categoriesRes.data?.data || categoriesRes.data || []
      setCategories(categoriesData)

      // Fetch products - trending (limit 10)
      const trendingRes = await api.get('/products?limit=10')
      const trendingData = trendingRes.data?.data || trendingRes.data || []
      setTrendingProducts(trendingData)

      // Fetch products - best selling (limit 4)
      const bestSellingRes = await api.get('/products?limit=4')
      const bestSellingData = bestSellingRes.data?.data || bestSellingRes.data || []
      setBestSellingProducts(bestSellingData)

      // Fetch products - most popular (limit 4)
      const mostPopularRes = await api.get('/products?limit=4')
      const mostPopularData = mostPopularRes.data?.data || mostPopularRes.data || []
      setMostPopularProducts(mostPopularData)

      // Fetch products - just arrived (limit 4)
      const justArrivedRes = await api.get('/products?limit=4')
      const justArrivedData = justArrivedRes.data?.data || justArrivedRes.data || []
      setJustArrivedProducts(justArrivedData)

      // Fetch all products to extract tags
      const allProductsRes = await api.get('/products?limit=1000')
      const allProductsData = allProductsRes.data?.data || allProductsRes.data || []
      
      // Count tag occurrences to find most popular tags
      const tagCounts = {}
      allProductsData.forEach(product => {
        if (product.tags && Array.isArray(product.tags)) {
          product.tags.forEach(tag => {
            if (tag && tag.trim()) {
              const trimmedTag = tag.trim()
              tagCounts[trimmedTag] = (tagCounts[trimmedTag] || 0) + 1
            }
          })
        }
      })
      
      // Get tags that appear in at least 2 products, sort by count (most popular first)
      // Then take top 12 most popular tags
      const popularTags = Object.entries(tagCounts)
        .filter(([tag, count]) => count >= 2) // Only tags that appear in at least 2 products
        .sort((a, b) => b[1] - a[1]) // Sort by count descending
        .slice(0, 12) // Take top 12 tags
        .map(([tag]) => tag) // Extract just the tag names
        .sort() // Sort alphabetically for display
      
      setProductTags(popularTags)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <HomeContainer>
      {/* Hero Banners */}
      <HeroSection>
        <HeroBannerContainer>
          {heroSlides.map((slide, index) => (
            <HeroBannerSlide
              key={index}
              active={currentSlide === index}
              bgColor={slide.bgColor}
            >
              <div className="content">
                <h2>{slide.title}</h2>
                <Link to={slide.link} className="shop-now">
                  Shop Now <FiArrowRight />
                </Link>
              </div>
              {slide.productImage && (
                <div className="product-image">
                  <img src={slide.productImage} alt={slide.title} />
                </div>
              )}
            </HeroBannerSlide>
          ))}
          <CarouselDots>
            {heroSlides.map((_, index) => (
              <CarouselDot
                key={index}
                active={currentSlide === index}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </CarouselDots>
        </HeroBannerContainer>
        <div>
          <Banner
            title="50% Off"
            subtitle="Fruits & Vegetables"
            bgImage={bgBanner1}
            discount="50%"
            badgeColor="#28a745"
            link="/products"
          />
          <Banner
            title="15% Off"
            subtitle="Baked Products"
            bgImage={bgBanner2}
            discount="15%"
            badgeColor="#ff6b35"
            link="/products"
          />
        </div>
      </HeroSection>

      {/* Categories */}
      <Section title="Category" viewAllLink="/categories" viewAllText="View All Categories">
        {categories.length > 0 ? (
          categories.slice(0, 4).map((category, idx) => (
            <CategoryCard
              key={category._id}
              category={category}
              icon={getCategoryIcon(category.name)}
              bgColor={getCategoryColor(idx)}
            />
          ))
        ) : (
          !loading && <div>No categories available</div>
        )}
      </Section>

      

      {/* Trending Products */}
      <Section title="Trending Products" viewAllLink="/products" viewAllText="View All Categories" columns={5}>
        {trendingProducts.length > 0 ? (
          trendingProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          !loading && <div>No products available</div>
        )}
      </Section>

      {/* Mid-page Banners */}
      <div style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <Banner
          title="Upto 50% Off"
          subtitle="Luxa Dark Chocolate"
          bgColor="linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%)"
          link="/products"
          image="https://images.unsplash.com/photo-1606312619070-d48d4ed46688?w=400&q=80"
        />
        <Banner
          title="Upto 50% Off"
          subtitle="Creamy Muffins"
          bgColor="linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)"
          link="/products"
          image="https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&q=80"
        />
      </div>

      {/* Best Selling Products */}
      <Section title="Best selling products" viewAllLink="/products" viewAllText="View All Categories" columns={4}>
        {bestSellingProducts.length > 0 ? (
          bestSellingProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          !loading && <div>No products available</div>
        )}
      </Section>

      {/* Discount Offer Section */}
      <DiscountSection>
        <div className="promo-content">
          <h2>
            Get <span className="highlight">25% Discount</span> on your first purchase
          </h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dictumst amet, metus, sit massa posuere maecenas. At tellus ut nunc amet vel egestas.
          </p>
        </div>
        <div className="signup-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Name" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="abc@mail.com" />
          </div>
          <div className="checkbox-group">
            <input type="checkbox" id="newsletter" />
            <label htmlFor="newsletter">Subscribe to the newsletter</label>
          </div>
          <button className="submit-btn" type="button">Submit</button>
        </div>
      </DiscountSection>

      {/* Most Popular Products */}
      <Section title="Most popular products" viewAllLink="/products" viewAllText="View All Categories" columns={4}>
        {mostPopularProducts.length > 0 ? (
          mostPopularProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          !loading && <div>No products available</div>
        )}
      </Section>

      {/* Just Arrived */}
      <Section title="Just arrived" viewAllLink="/products" viewAllText="View All Categories" columns={4}>
        {justArrivedProducts.length > 0 ? (
          justArrivedProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          !loading && <div>No products available</div>
        )}
      </Section>

      {/* Our Recent Blog */}
      <Section title="Our Recent Blog">
        {[
          { title: 'Top 10 casual look ideas to dress up your kids.', image: 'https://via.placeholder.com/400x250?text=Fruits' },
          { title: 'Latest trends of wearing street wears supremely.', image: 'https://via.placeholder.com/400x250?text=Nuts' },
          { title: '10 Different Types of comfortable clothes.', image: 'https://via.placeholder.com/400x250?text=Broccoli' }
        ].map((blog, idx) => (
          <BlogCard key={idx} to="/blog">
            <img src={blog.image} alt={blog.title} />
            <div className="content">
              <h3>{blog.title}</h3>
              <p>Read more about this topic and discover amazing insights...</p>
            </div>
          </BlogCard>
        ))}
      </Section>

      {/* App Promotion */}
      <AppSection>
        <div className="phone-image">
          <img src={Phone} alt="FoodMart App" />
        </div>
        <div className="content">
          <h2>Shop faster with foodmart App</h2>
          <p>
            Download our mobile app for the best shopping experience. Get exclusive deals, 
            track your orders, and enjoy faster checkout.
          </p>
          <div className="app-buttons">
            <a href="#">Download on the App Store</a>
            <a href="#">Get it on Google Play</a>
          </div>
        </div>
      </AppSection>

      {/* People are also looking for */}
      <SearchTerms>
        <h3>People are also looking for</h3>
        <div className="terms">
          {productTags.length > 0 ? (
            productTags.map((tag, idx) => (
              <Link key={idx} to={`/products?tag=${encodeURIComponent(tag)}`}>
                {tag}
              </Link>
            ))
          ) : (
            !loading && <div>No tags available</div>
          )}
        </div>
      </SearchTerms>
    </HomeContainer>
  )
}

export default Home
