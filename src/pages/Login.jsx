import { useEffect, useRef, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast} from "react-toastify";
import { userLogin } from "../redux/userslice";

const login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const { isAuthenticated } = useSelector((state) => state.userstate);
    const { users } = useSelector((state) => state.userstate);
    const [validated, setValidated] = useState(false);
    const [logindata, setlogindata] = useState({
        email: "",
        password: "",
    })
const emailref=useRef(null);
    const handlekeyup = (e) => {
        setlogindata((prev) => {
            const updatedata = { ...prev }
            updatedata[e.target.name] = e.target.value;
            return updatedata;


        })

    }
    useEffect(() => {
        if (emailref.current) {
            emailref.current.focus();
        }

    },[])
    
    
    
    
        const handlesubmit = (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (form.checkValidity() === false) {
            e.stopPropagation();
            setValidated(true);
            return;
        }
        const user = users.find((u) => u.email === logindata.email)

        if (!user) {
            toast.error("invalid user")
            return;

        }
        if (user.password !== logindata.password) {
            toast.error("Invalid password");
            return;
        }
         if (!user.status) {
            toast.error("User is inactive");
            return;
        }
        dispatch(userLogin(user));
        toast.success("Login successful");

        setTimeout(() => {
            navigate("/");
        }, 500);

    };


    // console.log("logindata--->", logindata);


    return (
        <>
          
            <Container className="mt-4">
                <Row>
                    <Col className="justyfy-content-center">
                        <h2>login</h2>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        {isAuthenticated ? (
                            <Navigate to="/" />
                        ) : (
                            <Form noValidate validated={validated} onSubmit={(event) => handlesubmit(event)}>
                                <Form.Group className="mb-3" controlId="exampleForm.ContlInput1">
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control onKeyUp={(event) => handlekeyup(event)}
                                        name="email" type="email"
                                        placeholder="name@example.com"
                                        required
                                        ref={emailref}
                                    />
                                    <Form.Control.Feedback type="invalid">Please enter the email!</Form.Control.Feedback>

                                </Form.Group>

                                <Form.Group className="mb-3" controlId="exampleForm.CtrolTextarea1">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control onKeyUp={(event) => handlekeyup(event)}
                                        name="password" type="Password"
                                        placeholder="xxxxxxxxx"
                                        required />
                                    <Form.Control.Feedback type="invalid">Please enter the password!</Form.Control.Feedback>
                                </Form.Group>
                                <div className="d-grid" >
                                    <Button type="submit">Login</Button>
                                </div>
                            </Form>
                        )}

                    </Col>
                </Row>
                <Row>
                    <Col className="text-center mt-4">
                        <h4> If you don't have an acount <Link to="/register">Register</Link></h4>

                    </Col>

                </Row>

            </Container>
        </>
    )
}
export default login;