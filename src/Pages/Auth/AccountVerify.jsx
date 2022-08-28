import React, { useEffect, useState } from "react";
import {
  Col,
  Row,
  Button,
  Container,
  Spinner,
} from "@themesberg/react-bootstrap";
import { useDispatch } from "react-redux";
import { Routes } from "../../routes";
import { useHistory, useParams } from "react-router-dom";
import { useVerifyMutation } from "../../services/UserApi";
import { toastError } from "../../utils/toastMessage";
import { setVerified } from "../../reducer/User.reducer";
import { setDocumentTitle } from "../../utils/text";

const AccountVerify = () => {
  const { token, userId } = useParams();
  const [message, setMessage] = useState("Loading");
  const history = useHistory();
  const dispatch = useDispatch();

  const [verify, { isSuccess, isError, isLoading, error }] =
    useVerifyMutation();

  const verifyUser = async () => {
    await verify({ userId: userId, token });
  };

  useEffect(() => {
    setDocumentTitle("Account Verify");
  }, []);

  useEffect(() => {
    if (isSuccess) {
      dispatch(setVerified(true));
      setMessage("Verified");
      history.push(Routes.TwoFAactivation.path);
    }
  }, [isSuccess, history, dispatch]);

  useEffect(() => {
    if (isError) {
      if (error.data) {
        setMessage(error.data.message);
        toastError(error.data.message);
      } else {
        setMessage(error.error);
        toastError(error.error);
      }
    }
  }, [isError, error]);

  useEffect(() => {
    verifyUser();
  }, [userId, token]);

  const handleContinue = async () => {
    history.push(Routes.TwoFAactivation.path);
  };

  if (isLoading) {
    return <div>Verfiying Please wait</div>;
  }

  return (
    <main>
      <section className="vh-lg-100 mt-4 mt-lg-0 bg-soft d-flex align-items-center">
        <Container>
          <Row className="justify-content-center">
            <Col
              xs={12}
              className="d-flex align-items-center justify-content-center"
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
                <div className="signin-inner my-3 my-lg-0 bg-white shadow-soft border rounded border-light p-4 p-lg-5 w-100 fmxw-700 text-center">
                  <h1>{message}</h1>
                </div>
              )}
            </Col>
          </Row>
          <Row className="justify-content-center mt-5">
            <Col
              xs={3}
              className="d-flex align-items-center justify-content-center"
            >
              <Button
                variant="primary"
                type="button"
                className="w-100"
                onClick={handleContinue}
              >
                Continue
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default AccountVerify;
