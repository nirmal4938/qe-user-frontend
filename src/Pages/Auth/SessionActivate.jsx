import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import {
  Col,
  Row,
  Card,
  Image,
  Button,
  Container,
  ButtonToolbar,
  Spinner,
} from "@themesberg/react-bootstrap";
import { Link, useHistory } from "react-router-dom";

import { Routes } from "../../routes";
import BgImage from "../../assets/img/illustrations/signin.svg";
import { useSessionActivateMutation } from "../../services/UserApi";
import { toastError } from "../../utils/toastMessage";
import { useSelector, useDispatch } from "react-redux";
import { setUser, resetUserSlice } from "../../reducer/User.reducer";
import { setDocumentTitle } from "../../utils/text";
import Logo from "../../assets/logo.png";

// eslint-disable-next-line import/no-anonymous-default-export
export default () => {
  const [activate, { isLoading, isError, error, isSuccess, data }] =
    useSessionActivateMutation();

  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const history = useHistory();

  useEffect(() => {
    setDocumentTitle("Activate Session");
  }, []);

  useEffect(() => {
    const session = user.user?.session;
    if (!session) {
      return history.replace(Routes.LogIn.path);
    }
    const { is_valid, is_success, is_active } = session;

    if (is_valid && is_success && is_active) {
      return history.replace(Routes.Dashboard.path);
    }

    if (!(is_valid && is_success && !is_active)) {
      return history.replace(Routes.LogIn.path);
    }
  }, [history, user]);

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
      dispatch(setUser(data));
      history.replace(Routes.Dashboard.path);
    }
  }, [isSuccess, history, data, dispatch]);

  const handleContinue = () => {
    activate();
  };
  return (
    <main>
      <section className="vh-lg-100 bg-soft d-flex align-items-center my-4">
        <Container>
          <p className="text-center">
            <Card.Link
              as={Link}
              to={Routes.Dashboard.path}
              className="text-gray-700"
              onClick={() => {
                console.log("Hi");
                dispatch(resetUserSlice());
                history.replace(Routes.LogIn.path);
              }}
            >
              <FontAwesomeIcon icon={faAngleLeft} className="me-2" /> Back to
              Login
            </Card.Link>
          </p>
          <Row
            className="justify-content-center form-bg-image"
            style={{ backgroundImage: `url(${BgImage})` }}
          >
            <Col
              xs={12}
              className="d-flex align-items-center justify-content-center"
            >
              <div className="bg-white shadow-soft border border-light rounded p-4 p-lg-5 w-100 fmxw-500">
                <div className="text-center text-md-center mb-4 mt-md-0">
                  <Image src={Logo} className="logo" />
                  <hr />
                  <div className="user-avatar large-avatar mx-auto mb-3 border-dark p-2">
                    <Image
                      src={`${process.env.REACT_APP_BACKEND}${user?.user?.user?.profile_picture}`}
                      className="rounded-circle"
                    />
                  </div>
                  <h3 className="mb-3">
                    {user.user?.user?.first_name} {user.user?.user?.last_name}
                  </h3>
                  <p className="text-gray mb-0">
                    You are Logged In from another device
                  </p>
                  <p className="text-gray">
                    On continuing you will be logged out from other device
                  </p>
                </div>
                <ButtonToolbar>
                  <Button
                    variant="primary"
                    onClick={handleContinue}
                    style={{ marginRight: "5px", width: "100%" }}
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
                      <>
                        Continue <FontAwesomeIcon icon={faArrowRight} />
                      </>
                    )}
                  </Button>
                </ButtonToolbar>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};
