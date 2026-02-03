import { Carousel } from "react-bootstrap";

function CarouselBanner() {
  return (
    <Carousel>
      <Carousel.Item>
        <img className="d-block w-100" src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d" alt="slide1" />
        <Carousel.Caption>
          <h3>Professional BPO Services</h3>
          <p>Streamlining business operations efficiently</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img className="d-block w-100" src="https://images.unsplash.com/photo-1556761175-4b46a572b786" alt="slide2" />
        <Carousel.Caption>
          <h3>Non-Voice & Data Entry Experts</h3>
          <p>Accuracy. Speed. Confidentiality.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CarouselBanner;
