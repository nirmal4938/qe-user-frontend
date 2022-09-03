import { Col, Container, Image, Row } from "@themesberg/react-bootstrap";
import React, { useEffect } from "react";
import { useHistory } from "react-router-dom";
import { Routes } from "../../routes";
import { useSendOTPMutation } from "../../services/UserApi";
import { setDocumentTitle } from "../../utils/text";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import VerifyTOTP from "./VerifyTOTP";
import Logo from "../../assets/logo.png";

function Verify2FA() {
  const [sendOTP, { isLoading, isSuccess, isError, error }] =
    useSendOTPMutation();
  const history = useHistory();
  useEffect(() => {
    if (isError) {
      if (error.data) {
        toastError(error.data.message);
      } else {
        toastError(error.error);
      }
      if (error?.data.message === "OTP Already sent to your email ") {
        history.push(Routes.verifyOTP.path);
      }
    }
  }, [isError, error, history]);

  useEffect(() => {
    setDocumentTitle("Verify 2FA");
  }, []);

  useEffect(() => {
    if (isSuccess) {
      toastSuccess("OTP is send to email. It will be valid for 10 minutes");
      history.push(Routes.verifyOTP.path);
    }
  }, [isSuccess, history]);

  const handleClick = () => {
    sendOTP();
  };

  return (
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

                <VerifyTOTP />
                <p onClick={handleClick}>
                  {isLoading ? "Sending..." : "Send OTP to Email"}
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
}

export default Verify2FA;
