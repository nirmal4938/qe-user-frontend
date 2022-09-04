import React, { useCallback, useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faUnlockAlt } from "@fortawesome/free-solid-svg-icons";
import {
  Col,
  Row,
  Form,
  Card,
  Button,
  Container,
  InputGroup,
  Spinner,
  Image,
} from "@themesberg/react-bootstrap";
import SimpleReactValidator from "simple-react-validator";
import BgImage from "../../assets/img/illustrations/signin.svg";
import { useLoginMutation } from "../../services/UserApi";
import { useDispatch, useSelector } from "react-redux";
import { Link, useHistory } from "react-router-dom";
import { Routes } from "../../routes";
import { setUser } from "../../reducer/User.reducer";
import { toastError } from "../../utils/toastMessage";
import Logo from "../../assets/logo.png";
import { setDocumentTitle } from "../../utils/text";

const Signin = () => {
  const simpleValidator = useRef(new SimpleReactValidator());
  const [login, { isError, isSuccess, isLoading, error, data }] =
    useLoginMutation();
  const userState = useSelector((state) => state.user);
  const history = useHistory();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, updateState] = useState();
  const forceUpdate = useCallback(() => updateState({}), []);

  useEffect(() => {
    setDocumentTitle("Login");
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
    if (userState.is_logged_in) {
      history.push(Routes.Verify2Fa.path);
    }
  }, [history, userState]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(setUser(data.user));
      if (!data.user.is_otp_verified) {
        history.push(Routes.Activate.path);
      } else if (data.user.is_2fa_enabled) {
        history.push(Routes.Verify2Fa.path);
      } else {
        history.push(Routes.TwoFAactivation.path);
      }
    }
  }, [isSuccess, history, data, dispatch]);

  const loginHandler = async (e) => {
    e.preventDefault();
    if (simpleValidator.current.allValid()) {
      const data = {
        email: email,
        password: password,
      };

      await login(data);
    } else {
      simpleValidator.current.showMessages();
      forceUpdate(1);
    }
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
              <div className="bg-white shadow-soft border rounded border-light p-4 p-lg-5 w-100 fmxw-500">
                <div className="text-center text-md-center mb-4 mt-md-0">
                  <Image src={Logo} className="logo" />
                  <hr />
                  <h3 className="mb-0">Sign in to our platform</h3>
                </div>
                <Form className="mt-4" onSubmit={loginHandler}>
                  <Form.Group id="email" className="mb-4">
                    <Form.Label>Your Email</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faEnvelope} />
                      </InputGroup.Text>
                      <Form.Control
                        required
                        name="email"
                        type="email"
                        autoFocus={true}
                        value={email}
                        placeholder="Enter email"
                        onChange={(e) => {
                          setEmail(e.target.value);
                          simpleValidator.current.showMessageFor("email");
                          forceUpdate(1);
                        }}
                      />
                    </InputGroup>
                    <span className="signup-alert-validation">
                      {simpleValidator.current.message(
                        "email",
                        email,
                        "required"
                      )}
                    </span>
                  </Form.Group>
                  <Form.Group>
                    <Form.Group id="password" className="mb-4">
                      <Form.Label>Your Password</Form.Label>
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
                          onChange={(e) => {
                            setPassword(e.target.value);
                            // simpleValidator.current.showMessageFor("password");
                            // forceUpdate(1);
                          }}
                        />
                      </InputGroup>
                      <span className="signup-alert-validation">
                        {/* {simpleValidator.current.message(
                          "password",
                          password,
                          "required|min:8"
                        )} */}
                      </span>
                    </Form.Group>
                    <div className="d-flex justify-content-end align-items-center mb-4">
                      <Card.Link
                        className="small text-end"
                        as={Link}
                        to={Routes.ForgotPassword.path}
                      >
                        Lost password?
                      </Card.Link>
                    </div>
                  </Form.Group>
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={isLoading}
                    className="w-100"
                  >
                    {isLoading ? (
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                      />
                    ) : (
                      "Sign in"
                    )}
                  </Button>
                </Form>
                <div className="d-flex justify-content-center align-items-center mt-4">
                  <span className="fw-normal">
                    Not registered?
                    <Card.Link
                      as={Link}
                      to={Routes.SignIn.path}
                      className="fw-bold"
                    >
                      {` Create account `}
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
export default Signin;
