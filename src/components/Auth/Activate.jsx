import React, { useCallback, useEffect, useState } from "react";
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

const Activate = () => {
  const [loader, setLoader] = useState(false);
  const history = useHistory();

  const user = useSelector((state) => state.user);

  useEffect(() => {
    if (user.is_verified) {
      history.push(Routes.TwoFAactivation.path);
    }
  }, [user, history]);

  const resendActivationHandler = async () => {
    // setLoader(true);
    // const response = await GET(ResendLink);
    // if (response.success) {
    //   toastSuccess(response.message);
    // } else {
    //   toastError(response.message);
    // }
    // setLoader(false);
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
                  disabled={loader}
                  onClick={resendActivationHandler}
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
