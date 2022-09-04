import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  Col,
  Row,
  Container,
  Spinner,
  Button,
  Image,
} from "@themesberg/react-bootstrap";
import { useHistory } from "react-router-dom";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import { Routes } from "../../routes";
import { useUpdateQRQuery } from "../../services/UserApi";
import VerifyUpdatedTOTP from "./VerifyUpdatedTOTP";
import { setDocumentTitle } from "../../utils/text";
import Logo from "../../assets/logo.png";

const Update2FA = () => {
  const authState = useSelector((state) => state.user);

  const [qrImg, setQrImg] = useState("");
  const [secret, setSecret] = useState("");

  const history = useHistory();

  const { data, isLoading, isSuccess, isError, error } = useUpdateQRQuery();

  useEffect(() => {
    setDocumentTitle("Update 2FA");
  }, []);

  useEffect(() => {
    if (isSuccess) {
      setQrImg(data.url);
      setSecret(data.secret);
    }
  }, [isSuccess, data]);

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
    // if (!authState.isActivated) {
    //   history.push(Routes.Activate.path);
    // }
    if (authState.isTwoFAEnable) {
      history.push(Routes.Verify2Fa.path);
    } else {
      //   generateQrCode();
    }
  }, []);

  return (
    <>
      <main>
        <section className="vh-lg-100 mt-4 mt-lg-0 bg-soft d-flex align-items-center">
          <Container>
            <Row className="justify-content-center mt-5">
              <Col
                xs={12}
                className="d-flex align-items-center justify-content-center"
              >
                <div className="signin-inner my-3 my-lg-0 bg-white shadow-soft border rounded border-light p-4 p-lg-5 w-100 fmxw-500">
                  <div className="text-center text-md-center">
                    <Image src={Logo} className="logo" />
                    <hr />
                    <h3>Two Factor Authentication</h3>
                    <h5>Scan QR Code</h5>
                    {isLoading ? (
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                      />
                    ) : (
                      <img src={qrImg} alt="QR code" width="200" />
                    )}
                    <br />
                    {isLoading ? (
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                      />
                    ) : (
                      <Button
                        onClick={() => {
                          navigator.clipboard.writeText(secret);
                          toastSuccess("Text copied to clipboard");
                        }}
                      >
                        Copy Secret
                      </Button>
                    )}
                    <VerifyUpdatedTOTP />
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      </main>
    </>
  );
};

export default Update2FA;
