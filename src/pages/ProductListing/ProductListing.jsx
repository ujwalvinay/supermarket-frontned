import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import styled from 'styled-components'
import ProductCard from '../../components/ProductCard/ProductCard'
import api from '../../services/api'

const Container = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  
  @media (max-width: 768px) {
    margin: 1rem auto;
    padding: 0 0.75rem;
  }
`

const Header = styled.div`
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
  }
  
  h1 {
    font-size: 2rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
    
    @media (max-width: 768px) {
      font-size: 1.5rem;
    }
  }
  
  .breadcrumb {
    color: #666;
    font-size: 0.875rem;
    
    @media (max-width: 768px) {
      font-size: 0.75rem;
    }
    
    a {
      color: #28a745;
      text-decoration: none;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
`

const Filters = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    gap: 0.75rem;
    margin-bottom: 1.5rem;
  }
  
  select, input {
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 1rem;
    
    @media (max-width: 768px) {
      padding: 0.625rem;
      font-size: 0.875rem;
      flex: 1;
      min-width: 120px;
    }
  }
`

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  
  @media (max-width: 968px) {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 1rem;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }
`

const Loading = styled.div`
  text-align: center;
  padding: 3rem;
  font-size: 1.25rem;
  color: #666;
`

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  
  h2 {
    margin-bottom: 1rem;
    color: #333;
  }
  
  p {
    color: #666;
    margin-bottom: 1.5rem;
  }
`

const ProductListing = () => {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    search: searchParams.get('search') || '',
    tag: searchParams.get('tag') || '',
    sort: 'newest'
  })

  // Update filters when URL parameters change
  useEffect(() => {
    setFilters({
      category: searchParams.get('category') || '',
      search: searchParams.get('search') || '',
      tag: searchParams.get('tag') || '',
      sort: 'newest'
    })
  }, [searchParams])

  useEffect(() => {
    fetchProducts()
  }, [filters])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filters.category) params.append('category', filters.category)
      if (filters.search) params.append('search', filters.search)
      if (filters.tag) params.append('tag', filters.tag)
      
      const response = await api.get(`/products?${params.toString()}`)
      const productsData = response.data?.data || response.data || []
      
      // Sort products
      let sortedProducts = [...productsData]
      if (filters.sort === 'price-low') {
        sortedProducts.sort((a, b) => (a.salePrice || a.price || 0) - (b.salePrice || b.price || 0))
      } else if (filters.sort === 'price-high') {
        sortedProducts.sort((a, b) => (b.salePrice || b.price || 0) - (a.salePrice || a.price || 0))
      } else if (filters.sort === 'name') {
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name))
      }
      
      setProducts(sortedProducts)
    } catch (error) {
      console.error('Error fetching products:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <Container>
      <Header>
        <div className="breadcrumb">
          <a href="/">Home</a> {'>'} Products
        </div>
        <h1>Products</h1>
      </Header>

      <Filters>
        <select 
          value={filters.sort} 
          onChange={(e) => handleFilterChange('sort', e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </Filters>

      {loading ? (
        <Loading>Loading products...</Loading>
      ) : products.length === 0 ? (
        <EmptyState>
          <h2>No products found</h2>
          <p>Try adjusting your filters or search terms.</p>
        </EmptyState>
      ) : (
        <ProductsGrid>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </ProductsGrid>
      )}
    </Container>
  )
}

export default ProductListing

