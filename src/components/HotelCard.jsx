import { Card, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const HotelCard = ({ hotel }) => {
  return (
    <Col md={6} lg={4} className="mb-4">
      <Card className="h-100 shadow-sm">
        <Card.Img
          variant="top"
          src={hotel.image}
          style={{ height: "200px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{hotel.name}</Card.Title>
          <Card.Text>
            Location: {hotel.location} <br />
            Price: ₹{hotel.price} <br />
            Rooms Available: {hotel.rooms} <br />
            Rating: {hotel.rating} ⭐
          </Card.Text>
          <Link to={`/hotel/${hotel.id}`}>
            <Button variant="primary">View Details</Button>
          </Link>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default HotelCard;