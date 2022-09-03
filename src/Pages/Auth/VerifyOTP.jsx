import {
  Form,
  Button,
  InputGroup,
  Spinner,
  Container,
  Row,
  Col,
  Image,
} from "@themesberg/react-bootstrap";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  useSendOTPMutation,
  useVerifyOTPMutation,
} from "../../services/UserApi";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import SimpleReactValidator from "simple-react-validator";
import { useDispatch } from "react-redux";
import { setUser } from "../../reducer/User.reducer";
import { useHistory } from "react-router-dom";
import { Routes } from "../../routes";
import { setDocumentTitle } from "../../utils/text";
import Logo from "../../assets/logo.png";

const VerifyOTP = () => {
  const [OTP, setOTP] = useState("");
  const simpleValidator = useRef(new SimpleReactValidator());
  const [, updateState] = useState();
  const forceUpdate = useCallback(() => updateState({}), []);
  const history = useHistory();

  const dispatch = useDispatch();
  const [verify, { isSuccess, isError, error, isLoading, data }] =
    useVerifyOTPMutation();

  useEffect(() => {
    setDocumentTitle("Verify OTP");
  }, []);

  useEffect(() => {
    if (isSuccess) {
      dispatch(setUser(data));
      toastSuccess("Verified");
      history.replace(Routes.Dashboard.path);
    }
  }, [isSuccess, data, dispatch, history]);

  useEffect(() => {
    if (isError) {
      if (error.data) {
        toastError(error.data.message);
      } else {
        toastError(error.error);
      }
    }
  }, [isError, error]);

  const verifyOTP = async (e) => {
    e.preventDefault();
    if (simpleValidator.current.allValid()) {
      const data = {
        otp: OTP,
      };
      await verify(data);
    } else {
      simpleValidator.current.showMessages();
      forceUpdate(1);
    }
  };

  const [sendOTP, otpResult] = useSendOTPMutation();

  const handleClick = () => {
    sendOTP();
  };

  useEffect(() => {
    if (otpResult.isSuccess) {
      toastSuccess("OTP is send to email. It will be valid for 10 minutes");
      history.push(Routes.verifyOTP.path);
    }
  }, [otpResult.isSuccess, history]);

  useEffect(() => {
    if (otpResult.isError) {
      if (otpResult.error.data) {
        toastError(otpResult.error.data.message);
      } else {
        toastError(otpResult.error.error);
      }
    }
  }, [otpResult.isError, otpResult.error]);

  return (
    <>
      <Form onSubmit={verifyOTP}>
        <main>
          <section className="vh-lg-100 mt-4 mt-lg-0 bg-soft d-flex align-items-center">
            <Container>
              <Row className="justify-content-center mt-5">
                <Col
                  xs={12}
                  className="d-flex align-items-center justify-content-center"
                >
                  <div className="text-center signin-inner my-3 my-lg-0 bg-white shadow-soft border rounded border-light p-4 p-lg-5 w-100 fmxw-500">
                    <Image src={Logo} className="logo" />
                    <hr />
                    <div className="mb-4 mt-3">
                      <h4>Enter Code Sent in Mail</h4>
                      <InputGroup>
                        <Form.Control
                          required
                          name="authorisation_code"
                          value={OTP}
                          autoFocus={true}
                          maxLength="6"
                          placeholder="Enter authorisation code"
                          onChange={(e) => setOTP(e.target.value)}
                          onBlur={() => {
                            simpleValidator.current.showMessageFor(
                              "authorisation_code"
                            );
                            forceUpdate(1);
                          }}
                        />
                      </InputGroup>
                      <span className="signup-alert-validation">
                        {simpleValidator.current.message(
                          "authorisation_code",
                          OTP,
                          "required|integer|min:6"
                        )}
                      </span>
                    </div>
                    <Button
                      variant="primary"
                      type="submit"
                      className="w-100"
                      disabled={isLoading}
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
                        "Verify"
                      )}
                    </Button>
                    <p onClick={handleClick} style={{ cursor: "pointer" }}>
                      {isLoading ? "Sending..." : "Resend OTP to Email"}
                    </p>
                  </div>
                </Col>
              </Row>
            </Container>
          </section>
        </main>
      </Form>
    </>
  );
};

export default VerifyOTP;
