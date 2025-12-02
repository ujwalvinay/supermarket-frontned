import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import api from '../../services/api'
import { getCategoryIcon, getCategoryColor } from '../../utils/categoryIcons'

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

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 1rem;
  }
`

const CategoryCard = styled(Link)`
  background: white;
  border-radius: 12px;
  padding: 2rem 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s, box-shadow 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 200px;
  justify-content: center;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
  
  .icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }
  
  h3 {
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #333;
  }
  
  p {
    color: #666;
    font-size: 0.875rem;
    line-height: 1.5;
    margin: 0;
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
  }
`

const Categories = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories')
      const categoriesData = response.data?.data || response.data || []
      setCategories(categoriesData)
    } catch (error) {
      console.error('Error fetching categories:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container>
      <Header>
        <div className="breadcrumb">
          <Link to="/">Home</Link> {'>'} Categories
        </div>
        <h1>All Categories</h1>
      </Header>

      {loading ? (
        <Loading>Loading categories...</Loading>
      ) : categories.length === 0 ? (
        <EmptyState>
          <h2>No categories found</h2>
          <p>Categories will appear here once they are added.</p>
        </EmptyState>
      ) : (
        <CategoriesGrid>
          {categories.map((category, idx) => (
            <CategoryCard
              key={category._id}
              to={`/products?category=${category._id}`}
              style={{ background: getCategoryColor(idx) }}
            >
              <div className="icon">{getCategoryIcon(category.name)}</div>
              <h3>{category.name}</h3>
              {category.description && (
                <p>{category.description}</p>
              )}
            </CategoryCard>
          ))}
        </CategoriesGrid>
      )}
    </Container>
  )
}

export default Categories

