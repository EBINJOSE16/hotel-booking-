import { Col, Container, Image, ListGroup, Row } from "react-bootstrap";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom"

function Productdetails(){
const {products}=useSelector((state)=>state.productstate)
    const {id}=useParams()
    console.log("id------->",id);
    const Products=products.find((pr)=> pr.id===Number(id));
    console.log(Products);

    return(
    <>
     <h2>Product Details</h2>
    <Container>
        <Row>
            <Col>
            <Image  src= {Products.image}/>

            </Col>
              <Col>
            <ListGroup>
                <ListGroup.Item> <h1>{Products.title}</h1></ListGroup.Item>
                <ListGroup.Item> <h3>{Products.price}</h3></ListGroup.Item>
            </ListGroup>
            </Col>
        </Row>

    </Container>

</>
);
}
export default Productdetails;