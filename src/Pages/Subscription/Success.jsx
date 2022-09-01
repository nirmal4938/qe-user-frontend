import React, { useEffect } from "react";
import {
  Col,
  Row,
  Card,
  Image,
  Container,
  Button,
} from "@themesberg/react-bootstrap";
import { Link } from "react-router-dom";
import { Routes } from "../../routes";
import Success from "./success.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { setDocumentTitle } from "../../utils/text";

// eslint-disable-next-line import/no-anonymous-default-export
export default () => {
  useEffect(() => {
    setDocumentTitle("Success");
  }, []);
  return (
    <main>
      <section className="vh-100 d-flex align-items-center justify-content-center">
        <Container>
          <Row>
            <Col
              xs={12}
              className="text-center d-flex align-items-center justify-content-center"
            >
              <div>
                <Card.Link as={Link} to={Routes.Dashboard.path}>
                  <Image src={Success} className="img-fluid" />
                </Card.Link>
                <h1 className="text-primary mt-5">
                  <span className="fw-bolder">Success</span>
                </h1>
                <p className="lead my-4">Your payment has been Successful</p>
                <Button
                  as={Link}
                  variant="primary"
                  className="animate-hover"
                  to={Routes.SubscriptionBought.path}
                >
                  <FontAwesomeIcon
                    icon={faChevronLeft}
                    className="animate-left-3 me-3 ms-2"
                  />
                  Go back home
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};
