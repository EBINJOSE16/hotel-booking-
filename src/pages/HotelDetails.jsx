import { useParams, Link } from "react-router-dom";
import hotels from "../data";
import { Container, Card, Button, Form, Modal } from "react-bootstrap";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addcartitem, selectCartItems } from "../redux/productslice";

const HotelDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const hotel = hotels.find((h) => h.id === Number(id));
  const cartItems = useSelector(selectCartItems);

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [rooms, setRooms] = useState(1);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  if (!hotel) return <h2>Hotel not found</h2>;

 
  const hotelBookings = cartItems.filter((item) => item.id === hotel.id);

  const bookedRooms = hotelBookings.reduce((total, booking) => {
    if (checkIn && checkOut) {
      const overlap =
        new Date(checkIn) < new Date(booking.checkOut) &&
        new Date(checkOut) > new Date(booking.checkIn);

      if (overlap) {
        return total + booking.quantity;
      }
    }
    return total;
  }, 0);


  const availableRooms = Math.max(hotel.rooms - bookedRooms, 0);

  let nextAvailableCheckIn = null;

  if (availableRooms === 0 && hotelBookings.length > 0) {
    const sortedBookings = [...hotelBookings].sort(
      (a, b) => new Date(a.checkOut) - new Date(b.checkOut)
    );

    nextAvailableCheckIn = sortedBookings[0].checkOut;
  }

 
  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      setShowWarning(true);
      return;
    }

    if (rooms > availableRooms) {
      if (availableRooms > 0) {
        alert(`Only ${availableRooms} room(s) available for selected dates.`);
      } else {
        alert(
          `Hotel fully booked for these dates.\nNext available check-in: ${
            nextAvailableCheckIn || "Not available"
          }`
        );
      }
      return;
    }

    dispatch(
      addcartitem({
        id: hotel.id,
        name: hotel.name,
        image: hotel.image,
        total: hotel.price,
        quantity: rooms,
        checkIn,
        checkOut,
      })
    );

    setShowConfirmation(true);
  };

  const totalPrice = hotel.price * rooms;

  return (
    <Container className="my-4">
      <Card>
        <Card.Img
          variant="top"
          src={hotel.image}
          style={{ height: "300px", objectFit: "cover" }}
        />

        <Card.Body>
          <Card.Title>{hotel.name}</Card.Title>

          <Card.Text>
            Location: {hotel.location} <br />
            Price per room: ₹{hotel.price} <br />
            Available Rooms: {availableRooms} <br />
            Rating: {hotel.rating} ⭐
          </Card.Text>

          {availableRooms === 0 && nextAvailableCheckIn && (
            <p className="text-danger">
              Fully booked! Next available check-in: {nextAvailableCheckIn}
            </p>
          )}

          <Form className="mb-3">
            <Form.Group className="mb-2">
              <Form.Label>Check-in Date</Form.Label>
              <Form.Control
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Check-out Date</Form.Label>
              <Form.Control
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Number of Rooms</Form.Label>
              <Form.Control
                type="number"
                min={1}
                max={availableRooms || 1}
                value={rooms}
                onChange={(e) => setRooms(Number(e.target.value))}
              />
            </Form.Group>
          </Form>

          <h5>Total Price: ₹{totalPrice}</h5>

          <Button
            variant="success"
            onClick={handleBooking}
            disabled={availableRooms === 0}
            className="me-2 mt-2"
          >
            Confirm Booking
          </Button>

          <Link to="/">
            <Button variant="secondary" className="mt-2">
              Back to Home
            </Button>
          </Link>
        </Card.Body>
      </Card>

      <Modal show={showWarning} onHide={() => setShowWarning(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Incomplete Information</Modal.Title>
        </Modal.Header>

        <Modal.Body>Please select check-in and check-out dates.</Modal.Body>

        <Modal.Footer>
          <Button variant="primary" onClick={() => setShowWarning(false)}>
            OK
          </Button>
        </Modal.Footer>
      </Modal>

      
      <Modal
        show={showConfirmation}
        onHide={() => setShowConfirmation(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Booking Confirmed!</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p>Hotel: {hotel.name}</p>
          <p>Rooms: {rooms}</p>
          <p>Check-in: {checkIn}</p>
          <p>Check-out: {checkOut}</p>
          <p>Total Cost: ₹{totalPrice}</p>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="primary" onClick={() => setShowConfirmation(false)}>
            OK
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default HotelDetails;