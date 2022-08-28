import React, { useEffect } from "react";
import {
  Col,
  Row,
  Button,
  Container,
  Spinner,
} from "@themesberg/react-bootstrap";
import { useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import { toastSuccess, toastError } from "../../utils/toastMessage";
import { Routes } from "../../routes";
import { useResendVerificationEmailMutation } from "../../services/UserApi";
import { setDocumentTitle } from "../../utils/text";

const Activate = () => {
  const history = useHistory();
  const userState = useSelector((state) => state.user);

  useEffect(() => {
    setDocumentTitle("Activate");
  }, []);
  useEffect(() => {
    if (userState.is_otp_verified) {
      history.push(Routes.TwoFAactivation.path);
    }
  }, [history, userState]);

  const [resendEmail, { isError, isLoading, isSuccess, error }] =
    useResendVerificationEmailMutation();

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
    if (isSuccess) {
      toastSuccess("Email send ");
    }
  }, [isSuccess]);

  const resendActivationHandler = async () => {
    await resendEmail({ uuid: userState.uuid });
  };
  return (
    <>
      <main>
        <section className="vh-lg-100 mt-4 mt-lg-0 bg-soft d-flex align-items-center">
          <Container>
            <Row className="justify-content-center">
              <Col
                xs={12}
                className="d-flex align-items-center justify-content-center"
              >
                <h2>Please activate you account!</h2>
              </Col>
              <Col
                xs={12}
                className="d-flex align-items-center justify-content-center"
              >
                <p>We have email you activation link!</p>
              </Col>
              <Col
                xs={3}
                className="d-flex align-items-center justify-content-center"
              >
                <Button
                  variant="primary"
                  type="submit"
                  className="w-100"
                  disabled={isLoading}
                  onClick={resendActivationHandler}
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
                    "Resend"
                  )}
                </Button>
              </Col>
            </Row>
          </Container>
        </section>
      </main>
    </>
  );
};
export default Activate;
