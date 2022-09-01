import React, { useEffect, useRef, useState } from "react";
import {
  Breadcrumb,
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
  InputGroup,
} from "@themesberg/react-bootstrap";
import {
  faArrowRight,
  faHome,
  faTable,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useGetExamListQuery } from "../../services/ExamApi";
import { useHistory, useParams } from "react-router-dom";
import { toastError } from "../../utils/toastMessage";
import { useSelector } from "react-redux";
import { Routes } from "../../routes";
import moment from "moment";
import HTMLReactParser from "html-react-parser";
import { setDocumentTitle } from "../../utils/text";

const PricingCards = () => {
  const { uuid } = useParams();
  const { data, isLoading, isError, isSuccess, error } =
    useGetExamListQuery(uuid);

  useEffect(() => {
    setDocumentTitle("Exam");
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

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isSuccess) {
    return (
      <>
        <Breadcrumb
          listProps={{
            className: "breadcrumb-primary breadcrumb-transparent",
          }}
        >
          <Breadcrumb
            className="d-none d-md-inline-block"
            listProps={{
              className: "breadcrumb-dark breadcrumb-transparent",
            }}
          >
            <Breadcrumb.Item href={Routes.SubscriptionBought.path}>
              <FontAwesomeIcon icon={faHome} />
            </Breadcrumb.Item>
            <Breadcrumb.Item href={Routes.SubscriptionBought.path}>
              Subscription Bought
            </Breadcrumb.Item>
            <Breadcrumb.Item active>Exam</Breadcrumb.Item>
          </Breadcrumb>
        </Breadcrumb>

        <h1>Subscription : {data.name}</h1>
        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center py-4">
          <h5>Started From : {moment(data.start_date).format("DD/MM/YYYY")}</h5>
        </div>

        <Card border="light" className="bg-white shadow-sm mb-4">
          <Card.Body>
            <h4 className="mb-4 text-center">Exams</h4>
            <Row>
              {isSuccess ? (
                data.data.map((exam, index) => {
                  console.log(exam);
                  return (
                    <Col xs={12} lg={4} key={index} md={6}>
                      <ExamCard {...exam} />
                    </Col>
                  );
                })
              ) : (
                <></>
              )}
            </Row>
          </Card.Body>
        </Card>
      </>
    );
  }

  return <div>{error.data ? error.data.message : error.error}</div>;
};

const ExamCard = ({
  is_active,
  exam_name,
  total_questions,
  description,
  beta_questions,
  none_questions,
  exam_rule,
  uuid,
}) => {
  const history = useHistory();
  const user = useSelector((state) => state.user);
  const [showPractice, setShowPractice] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const inputRef = useRef();
  const { uuid: boughtUUID } = useParams();

  const PracticeCard = () => {
    const handleClose = () => {
      setShowPractice(false);
    };

    const onStartClick = () => {
      setShowPractice(false);
      history.push({
        pathname: `${Routes.PracticeExam.path}/${boughtUUID}`,
        state: { exam_id: uuid, numberofQuestion: inputRef.current?.value },
      });
    };

    return (
      <Modal
        as={Modal.Dialog}
        centered
        show={showPractice}
        onHide={handleClose}
      >
        <Modal.Header className="justify-content-center">
          <Modal.Title className="h6">Starting Practice Exam</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center justify-content-center">
          <p>How many Questions do you want to practice upon ?</p>
          <p>Maximum {user.is_beta ? beta_questions : none_questions} </p>
          <p>{HTMLReactParser(exam_rule)}</p>
          <Form.Group>
            <InputGroup>
              <Form.Control
                required
                name="questions"
                type="number"
                placeholder="Enter Number"
                ref={inputRef}
              />
            </InputGroup>
          </Form.Group>
          <Button
            variant="success"
            className="me-1 w-25"
            onClick={onStartClick}
          >
            Start
          </Button>
          <Button variant="danger" className="me-1 w-25" onClick={handleClose}>
            Cancel
          </Button>
        </Modal.Body>
      </Modal>
    );
  };

  const FinalCard = () => {
    const handleClose = () => {
      setShowFinal(false);
    };

    const onStartClick = () => {
      setShowFinal(false);
      history.push({
        pathname: `${Routes.FinalExam.path}/${boughtUUID}`,
        state: { exam_id: uuid },
      });
    };

    return (
      <Modal as={Modal.Dialog} centered show={showFinal} onHide={handleClose}>
        <Modal.Header className="justify-content-center">
          <Modal.Title className="h6">Starting Final Exam</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center justify-content-center">
          <p>{HTMLReactParser(exam_rule)}</p>
          <Button
            variant="success"
            className="me-1 w-25"
            onClick={onStartClick}
          >
            Start
          </Button>
          <Button variant="danger" className="me-1 w-25" onClick={handleClose}>
            Cancel
          </Button>
        </Modal.Body>
      </Modal>
    );
  };

  const handlePracticeCard = () => {
    setShowPractice(true);
  };

  const handleFinalCard = () => {
    setShowFinal(true);
  };

  return (
    <>
      <PracticeCard />
      <FinalCard />
      <Card border="light" className="bg-white shadow-sm mb-4">
        <Card.Body className="pb-0">
          <Card.Title>{exam_name}</Card.Title>
          <Card.Subtitle className="fw-normal mb-4">
            <FontAwesomeIcon icon={faTable} /> {total_questions} Questions
          </Card.Subtitle>
          <Card.Text className="text-gray mb-0">{description}</Card.Text>

          <Card.Text
            className="text-gray mb-2"
            style={{ cursor: "pointer" }}
            onClick={() => {
              history.push(`${Routes.ResultView.path}/${uuid}`);
            }}
          >
            View Past Result
          </Card.Text>
          {is_active ? (
            <Row>
              <Col lg={12} xl={6}>
                <Button
                  variant="light"
                  className="me-1 w-100 mb-2"
                  onClick={handlePracticeCard}
                >
                  Practice Test <FontAwesomeIcon icon={faArrowRight} />
                </Button>
              </Col>
              <Col lg={12} xl={6}>
                <Button
                  variant="primary"
                  className="me-1 w-100 mb-4"
                  onClick={handleFinalCard}
                >
                  Final Test <FontAwesomeIcon icon={faArrowRight} />
                </Button>
              </Col>
            </Row>
          ) : (
            <></>
          )}
        </Card.Body>
      </Card>
    </>
  );
};

export default PricingCards;
