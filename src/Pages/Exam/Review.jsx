import React, { useEffect } from "react";
import { Breadcrumb, Card, Button } from "@themesberg/react-bootstrap";
import {
  faArrowRight,
  faHome,
  faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useGetExamResultQuery } from "../../services/ExamApi";
import { Route, useHistory, useParams } from "react-router-dom";
import { toastError } from "../../utils/toastMessage";
import { Routes } from "../../routes";
import { setDocumentTitle } from "../../utils/text";
const StartReview = () => {
  const { uuid } = useParams();
  const history = useHistory();
  const { data, isLoading, isError, error, isSuccess } =
    useGetExamResultQuery(uuid);

  useEffect(() => {
    setDocumentTitle("Review");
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
    console.log(data);
  }, [isSuccess, data]);

  if (isLoading) {
    return <>Loading...</>;
  }

  if (isError) {
    return <>Error</>;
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
            <Breadcrumb.Item>
              <FontAwesomeIcon
                icon={faHome}
                href={Routes.SubscriptionBought.path}
              />
            </Breadcrumb.Item>
            <Breadcrumb.Item active>Review</Breadcrumb.Item>
          </Breadcrumb>
          <h4>Exam Review</h4>
        </div>
      </div>

      <Card border="light" className="bg-white shadow-sm mb-4">
        <Card.Body className="mb-6">
          <h3 className="mb-2 mt-6">{data.data.exam.exam_name}</h3>
          <h5 className="mb-4">Mode : {data.data.attempt.type}</h5>
          <h4 className="my-2">
            <FontAwesomeIcon icon={faShieldAlt} /> Score :{" "}
            {(data.data.correctCount / data.data.attemptCount) * 100}%
          </h4>
          <h4 className="my-2">
            <FontAwesomeIcon icon={faShieldAlt} /> Time :{" "}
            {Math.floor(data.data.time / 60)}:{Math.floor(data.data.time % 60)}{" "}
            min
          </h4>
          <Button
            variant="primary"
            className="me-1 my-4 px-4"
            onClick={() => {
              history.push(`${Routes.ReviewResult.path}/${uuid}`);
            }}
          >
            Review Result <FontAwesomeIcon icon={faArrowRight} />
          </Button>
          <Button
            variant="primary"
            className="me-1 my-4 px-4"
            onClick={() => {
              history.push(Routes.SubscriptionBought.path);
            }}
          >
            Back to Dashboard <FontAwesomeIcon icon={faArrowRight} />
          </Button>

          {/*<Modal
            as={Modal.Dialog}
            centered
            show={showDefault}
            onHide={handleClose}
          >
            <Modal.Header className="justify-content-center">
              <Modal.Title className="h6">Starting Practice Exam</Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center justify-content-center">
              <p>How many Questions do you want to practice upon ?</p>
              <p>Maximum 250</p>
              <Button variant="success" className="me-1 w-25">
                Start
              </Button>
              <Button
                variant="danger"
                className="me-1 w-25"
                onClick={handleClose}
              >
                Cancel
              </Button>
            </Modal.Body>
          </Modal>

          <Modal
            as={Modal.Dialog}
            centered
            show={showDefaultFinal}
            onHide={handleCloseFinal}
          >
            <Modal.Header className="justify-content-center">
              <Modal.Title className="h6">Starting Practice Exam</Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center justify-content-center">
              <p>How many Questions do you want to practice upon ?</p>
              <p>Maximum 250</p>
              <Button variant="success" className="me-1 w-25">
                Start
              </Button>
              <Button
                variant="danger"
                className="me-1 w-25"
                onClick={handleCloseFinal}
              >
                Cancel
              </Button>
            </Modal.Body>
            <Modal.Footer className="justify-content-center">
              <Modal.Title className="h6">Note :</Modal.Title>
              <p>
                Lorem ipsum dolor sit amet. Rem illo voluptatum aut odio
                aspernatur vel odit atque non quae sint et omnis blanditiis eum
                similique vitae id facilis labore? Sit architecto odit ut
                voluptatem laborum cum fugit tempora. Aut nulla harum ea
                exercitationem ullam qui unde consequatur sit quisquam animi ut
                nemo repellat iste accusantium non fuga reprehenderit.
              </p>
            </Modal.Footer>
          </Modal>*/}
        </Card.Body>
      </Card>
    </>
  );
};

export default StartReview;
