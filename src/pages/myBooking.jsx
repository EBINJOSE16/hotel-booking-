import { Button, Col, Container, Image, Row, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  handlecartitem,
  quantityincrement,
  qualitydecrement,
  selectProducts,
  selectCartItems,
} from "../redux/productslice";
import { useMemo } from "react";

const Mybooking = () => {
  const dispatch = useDispatch();
  const cartitems = useSelector(selectCartItems);
  const products = useSelector(selectProducts);

  // Increment quantity
  const handleIncrement = (item, currentQuantity) => {
    if (currentQuantity >= item.availableRooms) {
      alert("Maximum room limit reached!");
      return;
    }

    dispatch(
      quantityincrement({
        id: item.id,
        hotelRooms: item.availableRooms,
      })
    );
  };

  // Decrement quantity
  const handleDecrement = (id) => dispatch(qualitydecrement(id));

  // Remove item from cart
  const handleRemove = (id) => dispatch(handlecartitem(id));

  // Calculate total price
  const totalPrice = useMemo(
    () => cartitems.reduce((sum, item) => sum + item.total * item.quantity, 0),
    [cartitems]
  );

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <h2>My Bookings</h2>
        </Col>
      </Row>

      {cartitems.length === 0 ? (
        <Row>
          <Col>
            <p>Your booking is empty!</p>
          </Col>
        </Row>
      ) : (
        <Row>
          <Col>
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Hotel</th>
                  <th>Image</th>
                  <th>Dates</th>
                  <th>Quantity</th>
                  <th>Total Cost</th>
                  <th>Remove</th>
                </tr>
              </thead>
              <tbody>
                {cartitems.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>
                      <Image src={item.image} height={50} />
                    </td>
                    <td>
                      {item.checkIn} → {item.checkOut}
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Button
                          size="sm"
                          onClick={() => handleIncrement(item, item.currentQuantity)}
                        >
                          +
                        </Button>
                        <span className="mx-2">{item.quantity}</span>
                        <Button
                          size="sm"
                          disabled={item.quantity < 2}
                          onClick={() => handleDecrement(item.id)}
                        >
                          -
                        </Button>
                      </div>
                    </td>
                    <td>₹{item.total * item.quantity}</td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleRemove(item.id)}
                      >
                        Remove
                      </Button>
                    </td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={5} className="text-end">
                    <strong>Total:</strong>
                  </td>
                  <td colSpan={2}>
                    <strong>₹{totalPrice}</strong>
                  </td>
                </tr>
              </tbody>
            </Table>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Mybooking;