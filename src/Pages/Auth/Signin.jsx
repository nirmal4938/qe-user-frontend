import React, { useCallback, useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faUnlockAlt,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import {
  Col,
  Row,
  Form,
  Card,
  Button,
  FormCheck,
  Container,
  InputGroup,
  Spinner,
  Image,
} from "@themesberg/react-bootstrap";
import SimpleReactValidator from "simple-react-validator";
import { useSigninMutation } from "../../services/UserApi";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import { Link, useHistory } from "react-router-dom";
import { Routes } from "../../routes";
import BgImage from "../../assets/img/illustrations/signin.svg";
import { useDispatch } from "react-redux";
import { setUser } from "../../reducer/User.reducer";
import Logo from "../../assets/logo.png";
import { setDocumentTitle } from "../../utils/text";

const Signup = () => {
  const simpleValidator = useRef(new SimpleReactValidator());
  const history = useHistory();
  const dispatch = useDispatch();

  const [signin, { isError, isLoading, isSuccess, error, data: signinData }] =
    useSigninMutation();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [loader, setLoader] = useState(false);
  const [, updateState] = useState();
  const forceUpdate = useCallback(() => updateState({}), []);

  useEffect(() => {
    setDocumentTitle("Signin");
  }, []);

  useEffect(() => {
    if (isError) {
      if (error.data) {
        toastError(error.data.message);
      } else {
        toastError(error.error);
      }
    }
  }, [isError, error]);

  useEffect(() => {
    setLoader(isLoading);
  }, [isLoading]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(setUser(signinData.user));
      toastSuccess("Register successfully!");
      history.push(Routes.Activate.path);
    }
  }, [dispatch, history, isSuccess, signinData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (simpleValidator.current.allValid()) {
      let data = {
        first_name: firstName,
        last_name: lastName,
        email: email,
        password: password,
        confirm_password: confirmPassword,
        agree_terms: terms,
      };
      await signin(data);
    } else {
      simpleValidator.current.showMessages();
      forceUpdate(1);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <main>
        <section className="d-flex align-items-center my-5 mt-lg-6 mb-lg-5">
          <Container>
            <Row
              className="justify-content-center form-bg-image"
              style={{ backgroundImage: `url(${BgImage})` }}
            >
              <Col
                xs={12}
                className="d-flex align-items-center justify-content-center"
              >
                <div className="mb-4 mb-lg-0 bg-white shadow-soft border rounded border-light p-4 p-lg-5 w-100 fmxw-500">
                  <div className="text-center text-md-center mb-4 mt-md-0">
                    <Image src={Logo} className="logo" />
                    <hr />
                    <h3 className="mb-0">Create an account</h3>
                  </div>
                  {/* firstname  */}
                  <Form.Group id="fname" className="mb-4">
                    <Form.Label>First Name</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faUser} />
                      </InputGroup.Text>
                      <Form.Control
                        required
                        name="firstName"
                        type="text"
                        value={firstName}
                        placeholder="Enter first name"
                        onChange={(e) => setFirstName(e.target.value)}
                        onBlur={() => {
                          simpleValidator.current.showMessageFor("firstName");
                          forceUpdate(1);
                        }}
                      />
                    </InputGroup>
                    <span className="signup-alert-validation">
                      {simpleValidator.current.message(
                        "firstName",
                        firstName,
                        "required"
                      )}
                    </span>
                  </Form.Group>
                  {/* lastname */}
                  <Form.Group id="lname" className="mb-4">
                    <Form.Label>Last Name</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faUser} />
                      </InputGroup.Text>
                      <Form.Control
                        required
                        name="lastName"
                        type="text"
                        value={lastName}
                        placeholder="Enter last name"
                        onChange={(e) => setLastName(e.target.value)}
                        onBlur={() => {
                          simpleValidator.current.showMessageFor("lastName");
                          forceUpdate(1);
                        }}
                      />
                    </InputGroup>
                    <span className="signup-alert-validation">
                      {simpleValidator.current.message(
                        "lastName",
                        lastName,
                        "required"
                      )}
                    </span>
                  </Form.Group>
                  {/* email */}
                  <Form.Group id="email" className="mb-4">
                    <Form.Label>Email</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faEnvelope} />
                      </InputGroup.Text>
                      <Form.Control
                        required
                        name="email"
                        type="email"
                        value={email}
                        placeholder="Enter email"
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => {
                          simpleValidator.current.showMessageFor("email");
                          forceUpdate(1);
                        }}
                      />
                    </InputGroup>
                    <span className="signup-alert-validation">
                      {simpleValidator.current.message(
                        "email",
                        email,
                        "required|email"
                      )}
                    </span>
                  </Form.Group>
                  {/* password */}
                  <Form.Group id="password" className="mb-4">
                    <Form.Label>Password</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faUnlockAlt} />
                      </InputGroup.Text>
                      <Form.Control
                        required
                        name="password"
                        type="password"
                        value={password}
                        placeholder="Password"
                        onChange={(e) => setPassword(e.target.value)}
                        onBlur={() => {
                          simpleValidator.current.showMessageFor("password");
                          forceUpdate(1);
                        }}
                      />
                    </InputGroup>
                    <span className="signup-alert-validation">
                      {simpleValidator.current.message(
                        "password",
                        password,
                        "required|min:8"
                      )}
                    </span>
                  </Form.Group>
                  {/* confirm Password */}
                  <Form.Group id="confirmPassword" className="mb-4">
                    <Form.Label>Confirm Password</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faUnlockAlt} />
                      </InputGroup.Text>
                      <Form.Control
                        required
                        name="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        placeholder="Cofirm password"
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        onBlur={() => {
                          simpleValidator.current.showMessageFor(
                            "confirmPassword"
                          );
                          forceUpdate(1);
                        }}
                      />
                    </InputGroup>
                    <span className="signup-alert-validation">
                      {simpleValidator.current.message(
                        "confirmPassword",
                        confirmPassword,
                        `required|in:${password}`,
                        {
                          messages: { in: "Passwords need to match!" },
                        }
                      )}
                    </span>
                  </Form.Group>
                  {/* terms and conditions */}
                  <Form.Group className="d-flex mb-4">
                    <FormCheck type="checkbox">
                      <FormCheck.Input
                        onChange={() => setTerms(!terms)}
                        name="terms"
                        id="terms"
                        className="me-2"
                      />
                      <FormCheck.Label htmlFor="terms">
                        I agree to the{" "}
                        <Card.Link>terms and conditions</Card.Link>
                      </FormCheck.Label>
                      <span className="signup-alert-validation">
                        {simpleValidator.current.message(
                          "terms",
                          terms,
                          "accepted"
                        )}
                      </span>
                    </FormCheck>
                  </Form.Group>

                  {/* submit */}
                  <Button
                    variant="primary"
                    className="w-100"
                    disabled={loader}
                    type="submit"
                  >
                    {loader ? (
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                      />
                    ) : (
                      "Sign up"
                    )}
                  </Button>
                  <div className="d-flex justify-content-center align-items-center mt-4">
                    <span className="fw-normal">
                      Already have an account?
                      <Card.Link
                        as={Link}
                        to={Routes.LogIn.path}
                        className="fw-bold"
                      >
                        {` Login here `}
                      </Card.Link>
                    </span>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      </main>
    </Form>
  );
};

export default Signup;
