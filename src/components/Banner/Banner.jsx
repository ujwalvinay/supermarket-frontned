import { Link } from 'react-router-dom'
import styled from 'styled-components'

const BannerContainer = styled.div`
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: ${props => props.bgImage 
    ? `url(${props.bgImage}) center/cover no-repeat` 
    : (props.bgColor || '#e3f2fd')};
  padding: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 200px;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${props => props.bgImage ? 'rgba(255, 255, 255, 0.7)' : 'transparent'};
    z-index: 1;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`

const BannerContent = styled.div`
  flex: 1;
  z-index: 2;
  
  h2 {
    font-size: 2rem;
    font-weight: bold;
    margin-bottom: 1rem;
    color: #333;
    
    @media (max-width: 768px) {
      font-size: 1.5rem;
    }
  }
  
  p {
    font-size: 1rem;
    color: #666;
    margin-bottom: 1.5rem;
  }
`

const BannerImage = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  
  img {
    max-width: 100%;
    height: auto;
    max-height: 300px;
    object-fit: contain;
  }
`

const ShopButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: #28a745;
  color: white;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s;
  width: fit-content;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  
  &:hover {
    background: #218838;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }
`

const DiscountBadge = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  width: 80px;
  height: 80px;
  background: ${props => props.badgeColor || '#ff6b35'};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.25rem;
  z-index: 3;
`

const Banner = ({ 
  title, 
  subtitle,
  description, 
  image, 
  link, 
  bgColor, 
  bgImage,
  discount, 
  badgeColor 
}) => {
  return (
    <BannerContainer bgColor={bgColor} bgImage={bgImage}>
      {discount && <DiscountBadge badgeColor={badgeColor}>{discount}</DiscountBadge>}
      <BannerContent>
        <h2>{title}</h2>
        {subtitle && <p style={{ fontSize: '1.1rem', fontWeight: '500', marginBottom: '0.5rem' }}>{subtitle}</p>}
        {description && <p>{description}</p>}
        {link && (
          <ShopButton to={link}>Shop Now</ShopButton>
        )}
      </BannerContent>
      {image && (
        <BannerImage>
          <img src={image} alt={title} />
        </BannerImage>
      )}
    </BannerContainer>
  )
}

export default Banner

