import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import Carouselmain from "../components/Carouselmain";
import hotels from "../data.jsx";
import HotelCard from "../components/HotelCard.jsx"; 

const Home = () => {
  const [locationFilter, setLocationFilter] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");


  const filteredHotels = hotels.filter((hotel) => {
    const matchesLocation = hotel.location
      .toLowerCase()
      .includes(locationFilter.toLowerCase());
    const matchesMinPrice = minPrice ? hotel.price >= parseInt(minPrice) : true;
    const matchesMaxPrice = maxPrice ? hotel.price <= parseInt(maxPrice) : true;
    return matchesLocation && matchesMinPrice && matchesMaxPrice;
  });

  const handleReset = () => {
    setLocationFilter("");
    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <>
      <Carouselmain />

      <Container className="my-4">
       
        <Row className="mb-3">
          <Col md={3}>
            <Form.Control
              placeholder="Filter by location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />
          </Col>
          <Col md={2}>
            <Form.Control
              type="number"
              placeholder="Min Price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </Col>
          <Col md={2}>
            <Form.Control
              type="number"
              placeholder="Max Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </Col>
          <Col md={2}>
            <Button variant="secondary" onClick={handleReset}>
              Reset
            </Button>
          </Col>
        </Row>

       
        <Row>
          {filteredHotels.length > 0 ? (
            filteredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))
          ) : (
            <p>No hotels match your criteria.</p>
          )}
        </Row>
      </Container>
    </>
  );
};

export default Home;