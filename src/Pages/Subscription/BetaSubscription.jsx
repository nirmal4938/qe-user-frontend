import React, { useEffect, useState } from "react";
import {
  Breadcrumb,
  Row,
  Col,
  Card,
  Button,
} from "@themesberg/react-bootstrap";
import { faHome, faTable } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useGetBetaSubscriptionListQuery } from "../../services/SubscriptionApi";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import HTMLReactParser from "html-react-parser";
import { Routes } from "../../routes";
import { useHistory } from "react-router-dom";
import { setDocumentTitle } from "../../utils/text";

const BetaSubscription = () => {
  const [subData, setSubData] = useState([]);

  const { data, isError, isLoading, isSuccess, error } =
    useGetBetaSubscriptionListQuery();

  useEffect(() => {
    setDocumentTitle("Beta Subscription");
  }, []);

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
      setSubData(data.data);
    }
  }, [isSuccess, data]);

  if (isLoading) {
    return <>Loading</>;
  }

  return (
    <>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center py-4">
        <div className="d-block mb-4 mb-md-0">
          <Breadcrumb
            className="d-none d-md-inline-block"
            listProps={{
              className: "breadcrumb-dark breadcrumb-transparent",
            }}
          >
            <Breadcrumb.Item href={Routes.SubscriptionBought.path}>
              <FontAwesomeIcon icon={faHome} />
            </Breadcrumb.Item>
            <Breadcrumb.Item active>Beta Subscription </Breadcrumb.Item>
          </Breadcrumb>
        </div>
      </div>

      <Card border="light" className="bg-white shadow-sm mb-4">
        <Card.Body>
          <h2 className="mb-4 text-center">Beta Subscriptions</h2>

          <Row>
            {subData.map((e, index) => (
              <Col xs={12} lg={4} key={index}>
                <SubscriptionCard {...e} />
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>
    </>
  );
};

const SubscriptionCard = (props) => {
  const { subscription_name, description, head_description, exam, uuid } =
    props;
  const history = useHistory();
  const onExamClick = () => {
    history.push(`${Routes.BetaExamView.path}/${uuid}`);
  };
  return (
    <Card border="light" className="bg-white shadow-sm mb-4">
      <Card.Body className="pb-0">
        <Card.Title>{subscription_name}</Card.Title>
        <Card.Subtitle className="fw-normal mb-4">
          <p> {description}</p>
          <FontAwesomeIcon icon={faTable} /> {exam} Exams
        </Card.Subtitle>
        {HTMLReactParser(head_description)}
        <Button
          onClick={onExamClick}
          className="mb-4"
          style={{ width: "100%" }}
        >
          Open
        </Button>
      </Card.Body>
    </Card>
  );
};

export default BetaSubscription;
