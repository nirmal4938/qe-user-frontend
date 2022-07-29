import React, { useCallback, useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faUnlockAlt,
  faCalendarAlt,
  faUser,
  faMapMarked,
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
} from "@themesberg/react-bootstrap";
import SimpleReactValidator from "simple-react-validator";
import moment from "moment-timezone";
import Datetime from "react-datetime";
import { useSigninMutation } from "../../services/UserApi";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import { Link, useHistory } from "react-router-dom";
import { Routes } from "../../routes";
import BgImage from "../../assets/img/illustrations/signin.svg";
import { useDispatch } from "react-redux";
import { setUser } from "../../reducer/User.reducer";

const Signup = () => {
  const simpleValidator = useRef(new SimpleReactValidator());
  const today = moment();
  const history = useHistory();
  const dispatch = useDispatch();

  const [signin, { isError, isLoading, isSuccess, error, data: signinData }] =
    useSigninMutation();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState(moment(new Date()).format("MM/DD/YYYY"));
  const [gender, setGender] = useState("MALE");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [loader, setLoader] = useState(false);
  const [, updateState] = useState();
  const forceUpdate = useCallback(() => updateState({}), []);
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [pincode, setPincode] = useState("");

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

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (simpleValidator.current.allValid()) {
      let data = {
        first_name: firstName,
        last_name: lastName,
        date_of_birth: new Date(dob).toISOString(),
        email: email,
        password: password,
        confirm_password: confirmPassword,
        gender,
        agree_terms: terms,
        city,
        country,
        pincode,
      };
      console.log(data);
      await signin(data);
    } else {
      simpleValidator.current.showMessages();
      forceUpdate(1);
    }
  };

  const disableFutureDt = (current) => {
    return current.isBefore(today);
  };

  return (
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
                  <h3 className="mb-0">Create an account</h3>
                </div>
                <Form className="mt-4">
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
                  {/*Address  */}
                  <Row>
                    <Col xs={12} sm={6}>
                      <Form.Group id="country" className="mb-4">
                        <Form.Label>Country</Form.Label>
                        <InputGroup>
                          <InputGroup.Text>
                            <FontAwesomeIcon icon={faMapMarked} />
                          </InputGroup.Text>
                          <Form.Control
                            required
                            name="country"
                            type="text"
                            value={country}
                            placeholder="Country"
                            onChange={(e) => setCountry(e.target.value)}
                            onBlur={() => {
                              simpleValidator.current.showMessageFor("country");
                              forceUpdate(1);
                            }}
                          />
                        </InputGroup>
                        <span className="signup-alert-validation">
                          {simpleValidator.current.message(
                            "country",
                            country,
                            "required"
                          )}
                        </span>
                      </Form.Group>
                    </Col>
                    <Col xs={12} sm={6}>
                      <Form.Group id="city" className="mb-4">
                        <Form.Label>City</Form.Label>
                        <InputGroup>
                          <InputGroup.Text>
                            <FontAwesomeIcon icon={faMapMarked} />
                          </InputGroup.Text>
                          <Form.Control
                            required
                            name="city"
                            type="text"
                            value={city}
                            placeholder="City"
                            onChange={(e) => setCity(e.target.value)}
                            onBlur={() => {
                              simpleValidator.current.showMessageFor("city");
                              forceUpdate(1);
                            }}
                          />
                        </InputGroup>
                        <span className="signup-alert-validation">
                          {simpleValidator.current.message(
                            "city",
                            city,
                            "required"
                          )}
                        </span>
                      </Form.Group>
                    </Col>
                    <Col xs={12} sm={6}>
                      <Form.Group id="pincode" className="mb-4">
                        <Form.Label>Pincode</Form.Label>
                        <InputGroup>
                          <InputGroup.Text>
                            <FontAwesomeIcon icon={faMapMarked} />
                          </InputGroup.Text>
                          <Form.Control
                            required
                            name="pincode"
                            type="text"
                            value={pincode}
                            placeholder="Pincode"
                            onChange={(e) => setPincode(e.target.value)}
                            onBlur={() => {
                              simpleValidator.current.showMessageFor("pincode");
                              forceUpdate(1);
                            }}
                          />
                        </InputGroup>
                        <span className="signup-alert-validation">
                          {simpleValidator.current.message(
                            "pincode",
                            pincode,
                            "required"
                          )}
                        </span>
                      </Form.Group>
                    </Col>
                  </Row>
                  {/* birthday */}
                  <Form.Group id="birthday" className="mb-4">
                    <Form.Label>Date of birth</Form.Label>
                    <Datetime
                      timeFormat={false}
                      isValidDate={disableFutureDt}
                      onChange={(e) =>
                        setDob(moment(e._d).format("MM/DD/YYYY"))
                      }
                      renderInput={(props, openCalendar) => (
                        <InputGroup>
                          <InputGroup.Text>
                            <FontAwesomeIcon icon={faCalendarAlt} />
                          </InputGroup.Text>
                          <Form.Control
                            required
                            name="dob"
                            type="text"
                            value={dob}
                            placeholder="mm/dd/yyyy"
                            onFocus={openCalendar}
                            onChange={(e) => {
                              let date = moment(new Date(e._d));
                              if (date.isValid()) {
                                setDob(
                                  moment(new Date(e._d)).format("MM/DD/YYYY")
                                );
                              }
                            }}
                            onBlur={() => {
                              simpleValidator.current.showMessageFor("dob");
                              forceUpdate(1);
                            }}
                          />
                        </InputGroup>
                      )}
                    />
                    <span className="signup-alert-validation">
                      {simpleValidator.current.message("dob", dob, "required")}
                    </span>
                  </Form.Group>
                  {/* gender */}
                  <Form.Group id="gender" className="mb-4 mr-2">
                    <Form.Label>Gender</Form.Label>
                    <InputGroup>
                      <Form.Check
                        className="me-2"
                        defaultChecked
                        type="radio"
                        defaultValue="MALE"
                        label="Male"
                        name="gender"
                        id="male"
                        onChange={(e) => {
                          setGender(e.target.value);
                        }}
                        htmlFor="male"
                      />

                      <Form.Check
                        className="me-2"
                        type="radio"
                        defaultValue="FEMALE"
                        label="Female"
                        name="gender"
                        id="female"
                        onChange={(e) => {
                          setGender(e.target.value);
                        }}
                        htmlFor="Female"
                      />

                      <Form.Check
                        className="me-2"
                        type="radio"
                        defaultValue="Other"
                        label="Other"
                        name="gender"
                        id="other"
                        onChange={(e) => {
                          setGender(e.target.value);
                        }}
                        htmlFor="Other"
                      />
                    </InputGroup>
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
                    type="button"
                    className="w-100"
                    disabled={loader}
                    onClick={handleSubmit}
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
                </Form>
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
  );
};

export default Signup;
