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
} from "@themesberg/react-bootstrap";
import SimpleReactValidator from "simple-react-validator";
import BgImage from "../../assets/img/illustrations/signin.svg";
import { useLoginMutation } from "../../services/UserApi";

const Signin = () => {
  const simpleValidator = useRef(new SimpleReactValidator());
  const [login, { isError, isSuccess, isLoading, error }] = useLoginMutation();
  // const authState = useSelector((state) => state.auth);
  // const history = useHistory();
  // const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [btnLoader, setBtnLoader] = useState(false);
  const [, updateState] = useState();
  const forceUpdate = useCallback(() => updateState({}), []);

  useEffect(() => {
    // if (authState.isAlreadyLogin) {
    //   history.push(Routes.Verify2Fa.path);
    // }
  }, []);

  const loginHandler = async () => {
    if (simpleValidator.current.allValid()) {
      setBtnLoader(isLoading);
      const data = {
        email: email,
        password: password,
      };

      await login(data);
      setBtnLoader(isLoading);
      //   const response = await POST(Login, data);
      //   if (response.success) {
      //     toastSuccess(response.message);
      //     await localStorage.setItem("token", response.data.token);
      //     dispatch({
      //       type: type.CheckLogin,
      //       payload: true,
      //     });
      //     if (response.data.is_activated) {
      //       dispatch({
      //         type: type.CheckActivate,
      //         payload: true,
      //       });
      //     }
      //     if (response.data.is_2fa_enabled) {
      //       dispatch({
      //         type: type.CheckTwoFAEnable,
      //         payload: true,
      //       });
      //     }
      //   } else {
      //     toastError(response.message);
      //   }
      //   setBtnLoader(false);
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
                  <h3 className="mb-0">Sign in to our platform</h3>
                </div>
                <Form className="mt-4" onSubmit={(e) => e.preventDefault()}>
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
                    <div className="d-flex justify-content-end align-items-center mb-4">
                      <Card.Link
                        className="small text-end"
                        // as={Link}
                        // to={Routes.ForgotPassword.path}
                      >
                        Lost password?
                      </Card.Link>
                    </div>
                  </Form.Group>
                  <Button
                    variant="primary"
                    type="button"
                    disabled={btnLoader}
                    className="w-100"
                    onClick={loginHandler}
                  >
                    {btnLoader ? (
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
                      // as={Link}
                      // to={Routes.Register.path}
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
