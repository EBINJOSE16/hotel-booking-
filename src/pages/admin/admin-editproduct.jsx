import { Button, Col, Container, Form, Row } from "react-bootstrap"
import { Formik } from "formik";

import * as yup from 'yup';
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify"
import { updateproduct } from "../../redux/productslice";

const Editproduct = () => {
    const {id}=useParams();
   const products = useSelector(state => state.productstate.products) || [];

const singleProduct = products.find(pr => pr.id === Number(id));
console.log( "id".id);

  
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const schema = yup.object().shape({
        productname: yup.string().required("please enter product name"),
        productprice: yup.number().required("enterproduct price "),
        productdescription: yup.string().required("enter your productdescription"),
        productphoto: yup.string().required("add product photo"),
    });
const handleeditproduct = (values) => {
        const newProduct = {
            ...values,     
            id: Number(id)  
        };
        dispatch(updateproduct(newProduct))
        toast.success(" product edited sucessfully")
        // console.log( "VALUES---->",values);
        // dispatch(userRegister(values))
        // toast.success("user login sucessfull")
        navigate("/admin-listproducts")

    }
    return (
        <>
            <Container className="mt-4">
                <Row>
                    <Col className="justyfy-content-center">
                        <h2>Edit product</h2>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <Formik
                            validationSchema={schema}
                            onSubmit={handleeditproduct}
                            initialValues={{
                                productname: singleProduct?.productname??"",
                                productprice: singleProduct?.productprice??"",
                                productdescription: singleProduct?.productdescription??"",
                                productphoto: singleProduct?.productphoto??"",
                            }}
                            validateOnMount={false}
                            validateOnBlur={true}
                        >
                            {({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
                                <Form noValidate onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3" controlId="exampleForm.rolInput">
                                        <Form.Label>product name </Form.Label>
                                        <Form.Control


                                            onChange={handleChange}
                                            name="productname" type="text"
                                            placeholder="productname"
                                            required
                                            value={values.productname}
                                            isValid={touched.productname && !errors.productname}
                                            isInvalid={touched.productname && !!errors.productname}
                                            onBlur={handleBlur}

                                        />
                                        <Form.Control.Feedback type="invalid">{errors.productname}</Form.Control.Feedback>

                                    </Form.Group>
                                    <Form.Group className="mb-3" controlId="exampleForm.C">
                                        <Form.Label>product price</Form.Label>
                                        <Form.Control

                                            onChange={handleChange}
                                            name="productprice"
                                             type="number"
                                            placeholder="productprice"
                                            value={values.productprice}
                                            required
                                            isValid={touched.productprice && !errors.productprice}
                                            isInvalid={touched.productprice && !!errors.productprice}
                                            onBlur={handleBlur}

                                        />
                                        <Form.Control.Feedback type="invalid">{errors.productprice}</Form.Control.Feedback>

                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="exampleFm.ControlTextarea1">
                                        <Form.Label>product description</Form.Label>
                                        <Form.Control

                                            onChange={handleChange}
                                            name="productdescription" as="textarea"
                                            placeholder="product description"
                                            required
                                            value={values.productdescription}
                                            isValid={touched.productdescription && !errors.productdescription}
                                            isInvalid={touched.productdescription && !!errors.productdescription}
                                            onBlur={handleBlur}

                                        />
                                        <Form.Control.Feedback type="invalid">{errors.productdescription}</Form.Control.Feedback>
                                    </Form.Group>
                                    <Form.Group className="mb-3" controlId="exampleForm.olTexrea1">
                                        <Form.Label>product photo</Form.Label>
                                        <Form.Control

                                            onChange={handleChange}
                                            name="productphoto"
                                             type="text"
                                            placeholder="product photo"
                                            required
                                            value={values.productphoto}
                                            isValid={touched.productphoto && !errors.productphoto}
                                            isInvalid={touched.productphoto && !!errors.productphoto}
                                            onBlur={handleBlur}

                                        />
                                        <Form.Control.Feedback type="invalid">{errors.productphoto}</Form.Control.Feedback>
                                    </Form.Group>
                                    <div className="d-grid" >
                                        <Button type="submit"> change product</Button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </Col>
                </Row>


            </Container>
        </>
    )
}


export default Editproduct;