import Container from 'react-bootstrap/Container';
import Carousel from "react-bootstrap/Carousel";
import slide1 from "../../assets/images/carousel1.webp";
import slide2 from "../../assets/images/carousel2.webp";
import slide3 from "../../assets/images/carousel3.webp";
import "../../styles/organisms/carousel.css"

export default function CarouselComponent() {
  return (
      <Container className="hero-carousel mt-4">
    <div className="hero-carousel">
    <Carousel fade>
      <Carousel.Item>
        <img className="d-block w-100" src={slide1} alt="Imagen 1 del carrusel" />
        <Carousel.Caption>
          <h3>Laptops para Creativos y Gamers</h3>
          <p>Alto rendimiento, pantallas nítidas y SSD ultra rápidos.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img className="d-block w-100" src={slide2} alt="Imagen 2 del carrusel" />
        <Carousel.Caption>
          <h3>Últimos Smartphones 5G</h3>
          <p>Potencia y cámaras pro para tu día a día.</p>
        </Carousel.Caption>
      </Carousel.Item>
  
         <Carousel.Item>
        <img className="d-block w-100" src={slide3} alt="Imagen 3 del carrusel" />
        <Carousel.Caption>
          <h3>Realidad Virtual al Siguiente Nivel</h3>
          <p>Inmersión total para juegos, trabajo y educación.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>

    
    </div>
    </Container>
  );
}
