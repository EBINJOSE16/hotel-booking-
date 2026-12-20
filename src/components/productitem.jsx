import { Button, Card, Col } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { addcartitem } from "../redux/productslice";

const Product = ({ product }) => {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.productstate)


    // const truncateText = (str) => {
    //     if (!str) return "";

    //     if (str.length > 30) {
    //         return str.substring(0, 30) + "...";
    //     }

    //     return str;
    // };


    const handleAddToKart = () => {
        // cartitems++;
        // console.log("cart----->",cartitems);
        // setCartItems(cartitems + 1)
        dispatch(addcartitem(product));
    }
    return (
        <>

            <Col md={6} lg={4} xl={3} xxl={3} className="mt-4">


                <Card className="p-3 w-100 h-100" style={{ border: "2px solid rgb(138, 133, 214)", objectFit: "contain" }}>
                    <Link to={`/product/${product.id}`}>
                        <Card.Img
                            variant="top"
                            src={product?.image ?? "data:image/png;base64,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"}
                            style={{ height: "180px", objectFit: "contain" }}
                        />



                    </Link>
                    <Card.Body>
                        <Card.Title
                            style={{
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis"
                            }}
                        >
                            {product?.title ?? "invalid"}
                        </Card.Title>

                        <Card.Text
                            style={{
                                display: "-webkit-box",
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                textOverflow: "ellipsis"
                            }}
                        >
                            {product.description}
                        </Card.Text>


                        <Card.Text className="fw-bold">
                           ₹ {product?.price ?? 0}
                        </Card.Text>
                        <Button variant="primary" onClick={handleAddToKart}>Go to kart</Button>
                    </Card.Body>
                </Card>
            </Col>
        </>
    )

}
export default Product;