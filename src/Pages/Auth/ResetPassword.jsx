import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faUnlockAlt } from "@fortawesome/free-solid-svg-icons";
import {
  Col,
  Row,
  Form,
  Card,
  Button,
  Container,
  InputGroup,
} from "@themesberg/react-bootstrap";
import { Link, useHistory, useParams } from "react-router-dom";

import { Routes } from "../../routes";
import { useState } from "react";
import { useResetPasswordMutation } from "../../services/UserApi";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import { setDocumentTitle } from "../../utils/text";

// eslint-disable-next-line import/no-anonymous-default-export
export default () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const history = useHistory();
  const [reset, { isSuccess, error, isError }] = useResetPasswordMutation();

  useEffect(() => {
    setDocumentTitle("Password Reset");
  }, []);

  useEffect(() => {
    if (isError) {
      if (error.data) {
        return toastError(error.data.message);
      } else {
        return toastError(error.message);
      }
    }
  }, [isError, error]);

  useEffect(() => {
    if (isSuccess) {
      toastSuccess("Password change successfully. Please Login to continue");
      history.replace(Routes.LogIn.path);
    }
  }, [isSuccess, history]);

  const { userId, token } = useParams();
  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return toastError("Password don't match");
    }
    reset({
      password,
      confirm_password: confirmPassword,
      uuid: userId,
      code: token,
    });
  };

  return (
    <main>
      <section className="bg-soft d-flex align-items-center my-5 mt-lg-6 mb-lg-5">
        <Container>
          <Row className="justify-content-center">
            <p className="text-center">
              <Card.Link
                as={Link}
                to={Routes.SignIn.path}
                className="text-gray-700"
              >
                <FontAwesomeIcon icon={faAngleLeft} className="me-2" /> Back to
                sign in
              </Card.Link>
            </p>
            <Col
              xs={12}
              className="d-flex align-items-center justify-content-center"
            >
              <div className="bg-white shadow-soft border rounded border-light p-4 p-lg-5 w-100 fmxw-500">
                <h3 className="mb-4">Reset password</h3>
                <Form>
                  <Form.Group id="password" className="mb-4">
                    <Form.Label>Your Password</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faUnlockAlt} />
                      </InputGroup.Text>
                      <Form.Control
                        required
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                        }}
                      />
                    </InputGroup>
                  </Form.Group>
                  <Form.Group id="confirmPassword" className="mb-4">
                    <Form.Label>Confirm Password</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FontAwesomeIcon icon={faUnlockAlt} />
                      </InputGroup.Text>
                      <Form.Control
                        required
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                        }}
                      />
                    </InputGroup>
                  </Form.Group>
                  <Button
                    variant="primary"
                    type="submit"
                    className="w-100"
                    onClick={handleSubmit}
                  >
                    Reset password
                  </Button>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};
