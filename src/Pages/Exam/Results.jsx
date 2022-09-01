import React, { useEffect } from "react";
import {
  Row,
  Col,
  Card,
  Breadcrumb,
  Button,
} from "@themesberg/react-bootstrap";
import { faHome } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toastError } from "../../utils/toastMessage";
import { useHistory, useParams } from "react-router-dom";
import { useGetResultListQuery } from "../../services/ExamApi";
import moment from "moment";
import { useSelector } from "react-redux";
import { Routes } from "../../routes";
import { setDocumentTitle } from "../../utils/text";

const Bought = () => {
  useEffect(() => {
    setDocumentTitle("Results");
  }, []);
  const { uuid } = useParams();
  const { isError, error, data, isSuccess, isLoading } =
    useGetResultListQuery(uuid);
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
      console.log(data);
    }
  }, [isSuccess, data]);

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
              <Breadcrumb.Item active>Results</Breadcrumb.Item>
            </Breadcrumb>
            <h4>Exam Results</h4>
          </div>
        </div>
        <h4>{data.exam.exam_name}</h4>
        <div>
          {data.data.map((data, index) => {
            return <ResultCard key={index} {...data} />;
          })}
        </div>
      </>
    );
  }
};

const ResultCard = (props) => {
  const { uuid, start_at, end_at, correctCount, attemptCount, type } = props;
  const user = useSelector((state) => state.user);
  const history = useHistory();
  return (
    <>
      <Card border="light" className="bg-white shadow-sm mb-4">
        <Card.Body className="pb-0">
          <Row>
            <Col xs={12} sm={6}>
              <Card.Title>
                Score :{" "}
                <span className={`text-success`}>
                  {(
                    (correctCount / (attemptCount ? attemptCount : 1)) *
                    100
                  ).toFixed(2)}
                  %
                </span>
              </Card.Title>
              <Card.Subtitle className="fw-normal mb-4">
                Mode : {type}
                <br />
                Start At : {moment(start_at).format("DD/MM/YYYY hh:mm:ss")}
                <br />
                End At : {moment(end_at).format("DD/MM/YYYY hh:mm:ss")}
              </Card.Subtitle>
              {user.user.user.is_beta ? (
                <Button
                  className="mb-2"
                  onClick={() => {
                    history.push(`${Routes.ReviewResult.path}/${uuid}`);
                  }}
                >
                  Review Result
                </Button>
              ) : (
                <></>
              )}
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </>
  );
};

export default Bought;
