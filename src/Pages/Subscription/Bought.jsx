import React, { useEffect } from "react";
import {
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Breadcrumb,
} from "@themesberg/react-bootstrap";
import { faHome, faTable } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  useAskReundMutation,
  useCancelAutoRenewalMutation,
  useGetSubscriptionBoughtListQuery,
} from "../../services/SubscriptionApi";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import { useHistory } from "react-router-dom";
import { Routes } from "../../routes";
import moment from "moment";
import { capitalizeFirstLetter, setDocumentTitle } from "../../utils/text";

const Bought = () => {
  const { isError, error, data, isSuccess, isLoading } =
    useGetSubscriptionBoughtListQuery();
  useEffect(() => {
    if (isError) {
      if (error.data) {
        toastError(error.data.message);
      } else {
        toastError(error.error);
      }
    }
  }, [isError, error]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isSuccess && data.data) {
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
              <Breadcrumb.Item>
                <FontAwesomeIcon icon={faHome} />
              </Breadcrumb.Item>
              <Breadcrumb.Item active>Subscription Bought</Breadcrumb.Item>
            </Breadcrumb>
            <h4>Subscription Bought</h4>
          </div>
        </div>

        <div>
          {data.data.length === 0 ? (
            <div>No Subscription is purchased yet</div>
          ) : (
            <></>
          )}
          {data.data.map((data, index) => {
            return <SubscriptionCard key={index} {...data} />;
          })}
        </div>
      </>
    );
  }
};

const SubscriptionCard = (props) => {
  console.log(props);
  const {
    Subscription: { subscription_name },
    status,
    exam,
    uuid,
    is_active,
    receipt_url = "",
    start_date,
    end_date,
    auto_renewal,
  } = props;
  const history = useHistory();
  const statusVariant = status === "subscribed" ? "success" : "danger";
  const activeVariant = is_active === true ? "success" : "danger";

  useEffect(() => {
    setDocumentTitle("My Subscription");
  }, []);

  const [askRefund, { isLoading, isError, error, isSuccess }] =
    useAskReundMutation();
  const [
    canelAutoRenewal,
    {
      isLoading: isAutoLoading,
      isSuccess: isAutoSuccess,
      error: autoError,
      isError: isAutoError,
    },
  ] = useCancelAutoRenewalMutation();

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
    if (isAutoError) {
      if (autoError.data) {
        toastError(autoError.data.message);
      } else {
        toastError(autoError.error);
      }
    }
  }, [isAutoError, autoError]);

  useEffect(() => {
    if (isSuccess) {
      toastSuccess("Your request has been noted.Please wait for response");
    }
  }, [isSuccess]);

  useEffect(() => {
    if (isAutoSuccess) {
      toastSuccess("Auto Renewal Cancelled");
    }
  }, [isAutoSuccess]);

  const onRefundClick = () => {
    askRefund(uuid);
  };

  const onAutoRenewalClick = () => {
    canelAutoRenewal(uuid);
  };

  return (
    <Card border="light" className="bg-white shadow-sm mb-4">
      <Card.Body className="pb-0">
        <Row>
          <Col xs={12} sm={6}>
            <Card.Title>{subscription_name}</Card.Title>
            <Card.Subtitle className="fw-normal mb-4">
              <FontAwesomeIcon icon={faTable} /> {exam} Exams <br />
              Status :{" "}
              <span className={`text-${statusVariant}`}>
                {capitalizeFirstLetter(status)}
              </span>
              <br />
              Active :{" "}
              <span className={`text-${activeVariant}`}>
                {is_active ? "Active" : "Inactive"}
              </span>
              <br />
              Start Date : {moment(start_date).format("DD/MM/YYYY")}
              <br />
              End Date : {moment(end_date).format("DD/MM/YYYY")}
            </Card.Subtitle>
          </Col>
          <Col xs={12} sm={{ span: 3, offset: 3 }}>
            <Button
              variant="primary"
              className="me-1 w-100 mb-1"
              onClick={() => {
                history.push(`${Routes.ExamView.path}/${uuid}`);
              }}
            >
              View Exams
            </Button>
            <Button
              variant="primary"
              className="me-1 w-100 mb-1"
              onClick={() => {
                window.open(receipt_url, "_blank", "noopener,noreferrer");
              }}
            >
              Download Invoice
            </Button>
            <Button
              variant="primary"
              className="me-1 w-100 mb-1"
              onClick={onRefundClick}
              style={{ marginRight: "5px" }}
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
                "Ask Refund"
              )}
            </Button>
            {auto_renewal ? (
              <Button
                variant="primary"
                className="me-1 w-100 mb-1"
                onClick={onAutoRenewalClick}
                style={{ marginRight: "5px" }}
              >
                {isAutoLoading ? (
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                  />
                ) : (
                  "Canel Auto Renewal"
                )}
              </Button>
            ) : (
              <></>
            )}
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default Bought;
