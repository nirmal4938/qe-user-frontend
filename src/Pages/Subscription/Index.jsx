import React, { useEffect, useState } from "react";
import {
  Breadcrumb,
  Row,
  Col,
  Card,
  Button,
  ButtonGroup,
  Spinner,
  ButtonToolbar,
  Form,
} from "@themesberg/react-bootstrap";
import {
  faHome,
  faShoppingCart,
  faTable,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  useCheckoutMutation,
  useGetSubscriptionListQuery,
  useLazyGetSubscriptionPriceQuery,
} from "../../services/SubscriptionApi";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import HTMLReactParser from "html-react-parser";
import { useStripe } from "@stripe/react-stripe-js";
import { Routes } from "../../routes";
import { setDocumentTitle } from "../../utils/text";

const PricingCards = () => {
  const [subData, setSubData] = useState([]);

  const [type, setType] = useState("quarterly");

  useEffect(() => {
    setDocumentTitle("All Subscription");
  }, []);

  const { data, isError, isLoading, isSuccess, error } =
    useGetSubscriptionListQuery({
      type,
    });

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
            <Breadcrumb.Item active>Subscription </Breadcrumb.Item>
          </Breadcrumb>
        </div>
      </div>

      <h1>Get the Packages here</h1>

      <Card border="light" className="bg-white shadow-sm mb-4">
        <Card.Body>
          <h2 className="mb-4 text-center">Subscriptions</h2>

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
  const {
    uuid,
    subscription_name,
    description,
    head_description,
    exam,
    price: subPrice,
  } = props;
  const [check, setCheck] = useState(false);
  const [type, setType] = useState("monthly");
  const [checkout, { isError, isSuccess, isLoading, error, data }] =
    useCheckoutMutation();
  const [price, setPrice] = useState(subPrice[0].price);
  const [getPrice, subPriceResult] = useLazyGetSubscriptionPriceQuery();
  const stripe = useStripe();
  useEffect(() => {
    if (isError) {
      if (error.data) {
        toastError(error.data.message);
      } else {
        toastError(error.error);
      }
    }
  }, [isError, error]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const redirect = async (sessionId) => {
    const { error } = await stripe.redirectToCheckout({ sessionId });
    console.log(error);
  };

  useEffect(() => {
    getPrice({ type, uuid });
  }, [getPrice, type, uuid]);

  useEffect(() => {
    if (subPriceResult.isSuccess) {
      setPrice(subPriceResult.data.subscriptionPrice.price[0].price);
    }
  }, [subPriceResult]);

  useEffect(() => {
    if (isSuccess) {
      redirect(data.sessionId);
      toastSuccess("Redirecting to stripe");
    }
  }, [isSuccess, data, redirect]);

  const handleCheckout = async () => {
    console.log("Hi", subPrice);
    await checkout({
      subscription_id: uuid,
      price_id: subPrice[0].uuid,
      check,
    });
  };
  return (
    <Card border="light" className="bg-white shadow-sm mb-4">
      <Card.Body className="pb-0">
        <Card.Title>{subscription_name}</Card.Title>
        <Card.Subtitle className="fw-normal mb-4">
          <p> {description}</p>
          <ButtonGroup>
            <Button
              variant={type === "monthly" ? "primary" : "light"}
              onClick={() => setType("monthly")}
            >
              Monthly
            </Button>
            <Button
              variant={type === "quarterly" ? "primary" : "light"}
              onClick={() => setType("quarterly")}
            >
              Quarterly
            </Button>
            <Button
              variant={type === "annually" ? "primary" : "light"}
              onClick={() => setType("annually")}
            >
              Annually
            </Button>
          </ButtonGroup>
          <br />
          <br />
          <FontAwesomeIcon icon={faTable} /> {exam} Exams
          <h4>Get at $ {price} </h4>
        </Card.Subtitle>
        {HTMLReactParser(head_description)}
        <Form.Check
          type="checkbox"
          label={"Auto Renewal"}
          checked={check}
          onChange={() => {
            setCheck((prevState) => !prevState);
          }}
        />
        <Row>
          <Col lg={12} xl={6}>
            <ButtonToolbar className="justify-content-end">
              <Button
                variant="primary"
                className="me-1 w-100 mb-4"
                onClick={handleCheckout}
                disabled={isLoading}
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
                  <>
                    <FontAwesomeIcon icon={faShoppingCart} /> Buy Now
                  </>
                )}
              </Button>
            </ButtonToolbar>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default PricingCards;
