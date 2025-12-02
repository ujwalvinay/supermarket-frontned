import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

const SectionContainer = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 1rem;
  
  @media (max-width: 768px) {
    padding: 2rem 0.75rem;
  }
`

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  h2 {
    font-size: 1.75rem;
    font-weight: bold;
    color: #333;
    
    @media (max-width: 768px) {
      font-size: 1.5rem;
    }
    
    @media (max-width: 480px) {
      font-size: 1.25rem;
    }
  }
`

const ViewAllLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #28a745;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
  font-size: 0.9rem;
  
  @media (max-width: 768px) {
    font-size: 0.875rem;
  }
  
  &:hover {
    color: #218838;
  }
`

const SectionContent = styled.div`
  display: grid;
  grid-template-columns: ${props => 
    props.columns ? `repeat(${props.columns}, 1fr)` : 'repeat(auto-fill, minmax(250px, 1fr))'
  };
  gap: 1.5rem;
  
  @media (max-width: 968px) {
    grid-template-columns: ${props => 
      props.columns && props.columns > 3 
        ? 'repeat(auto-fill, minmax(200px, 1fr))'
        : props.columns 
          ? `repeat(${props.columns}, 1fr)`
          : 'repeat(auto-fill, minmax(200px, 1fr))'
    };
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

const Section = ({ 
  title, 
  viewAllLink, 
  viewAllText = 'View All', 
  children, 
  columns 
}) => {
  return (
    <SectionContainer>
      <SectionHeader>
        <h2>{title}</h2>
        {viewAllLink && (
          <ViewAllLink to={viewAllLink}>
            {viewAllText}
            <FiArrowRight />
          </ViewAllLink>
        )}
      </SectionHeader>
      <SectionContent columns={columns}>
        {children}
      </SectionContent>
    </SectionContainer>
  )
}

export default Section

