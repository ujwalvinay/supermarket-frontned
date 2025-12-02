import { Link } from 'react-router-dom'
import styled from 'styled-components'

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  text-decoration: none;
  color: inherit;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
`

const IconContainer = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: ${props => props.bgColor || '#e8f5e9'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  font-size: 2rem;
`

const CategoryName = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  text-align: center;
`

const CategoryCard = ({ category, icon, bgColor }) => {
  // Use category._id for the link if available, otherwise use name
  const categoryLink = category._id 
    ? `/products?category=${category._id}` 
    : `/products?category=${category.name?.toLowerCase().replace(/\s+/g, '-')}`

  return (
    <Card to={categoryLink}>
      <IconContainer bgColor={bgColor}>
        {icon || '🍎'}
      </IconContainer>
      <CategoryName>{category.name}</CategoryName>
    </Card>
  )
}

export default CategoryCard

