import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  useGiveFeedbackMutation,
  useReviewExamQuery,
} from "../../services/ExamApi";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import {
  Breadcrumb,
  Card,
  Col,
  Row,
  Button,
  Form,
  InputGroup,
  Spinner,
  ButtonToolbar,
  Table,
} from "@themesberg/react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";
import HTMLReactParser from "html-react-parser";
import { setDocumentTitle } from "../../utils/text";
function ReviewResults() {
  useEffect(() => {
    setDocumentTitle("Review Result");
  }, []);

  const { uuid } = useParams();
  const [exam, setExam] = useState([]);
  const { isLoading, isError, error, isSuccess, data } =
    useReviewExamQuery(uuid);
  const [index, setIndex] = useState(0);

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
      setExam(() => {
        return data.data.map((data) => {
          return { ...data };
        });
      });
    }
  }, [isSuccess, data]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isSuccess) {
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
              <Breadcrumb.Item active>Review</Breadcrumb.Item>
            </Breadcrumb>
            <h5>Review Exam </h5>
          </div>
        </div>
        <Row>
          <Col xs={12} xl={9}>
            <Card className="p-4">
              <Card.Title>Question No. : {index + 1}</Card.Title>
              <QuestionCard
                key={index}
                question={exam[index]}
                index={index}
                setExam={setExam}
              />
              ;
            </Card>
          </Col>

          <SideBar index={index} setIndex={setIndex} questionList={exam} />
        </Row>
      </>
    );
  }
}

const SideBar = ({ questionList, index, setIndex }) => {
  const style2 = {
    border: 0,
  };
  return (
    <Col xs={12} xl={3}>
      <Card
        border="light"
        className="bg-white shadow-sm mb-4 wrapper"
        //style={mediaXl}
      >
        <Card.Header style={{ backgroundColor: "#D3CBD1" }}>
          <Card.Title>Mode : Final</Card.Title>
        </Card.Header>
        <Card.Body className="pb-0">
          <Card.Subtitle className="fw-normal mb-4 text-center">
            Total Questions : {questionList.length}
          </Card.Subtitle>
          {/* <Row className="mb-4">
            <Col>
              <div className="style3 m-2">
                <Button variant="light">{questionStatus.unanswered}</Button>
                <Card.Text className="px-2">Unanswered</Card.Text>
              </div>
            </Col>
            <Col>
              <div className="style3 m-2">
                <Button variant="success">{questionStatus.answered}</Button>
                <Card.Text className="px-2">Answered</Card.Text>
              </div>
            </Col>
            <Col>
              <div className="style3 m-2">
                <Button variant="warning">{questionStatus.skipped}</Button>
                <Card.Text className="px-2">Skipped</Card.Text>
              </div>
            </Col>
          </Row> */}

          {questionList.map((question, index) => (
            <Button
              key={index}
              variant={
                question.is_answered
                  ? "success"
                  : question.is_skipped
                  ? "warning"
                  : "light"
              }
              className="m-2"
              onClick={() => {
                setIndex(index);
              }}
            >
              {index + 1}
            </Button>
          ))}
        </Card.Body>
        <Card.Footer style={style2}></Card.Footer>
      </Card>
    </Col>
  );
};

const QuestionCard = ({ question, index, setExam }) => {
  if (question) {
    return (
      <Card.Body className="pb-0">
        <Card.Subtitle className="fw-normal mb-4">
          {HTMLReactParser(question.Question.question)}
        </Card.Subtitle>
        <b> Explanation:</b>
        {HTMLReactParser(question.Question.overall_explanation)}
        <AnswerCard
          answer={question.answer}
          answer_id={question.answer_id}
          type={question.Question.type}
        />
        <FeedbackCard
          uuid={question.Question.uuid}
          feedback={question.feedback}
          setExam={setExam}
          index={index}
        />
      </Card.Body>
    );
  }
  return <></>;
};

const AnswerCard = (props) => {
  const TableHead = () => {
    return (
      <tr>
        <th>S.No</th>
        <th>Answer</th>
        <th>Correct</th>
        <th>Marked</th>
        <th>Explanation</th>
      </tr>
    );
  };

  const TableRow = ({ index, option, is_correct, id, explanation }) => {
    let parsedOptions = {};
    let parsedAnswer = {};

    if (props.type === "MTF") {
      parsedOptions = JSON.parse(option);
      if (props.answer_id) {
        parsedAnswer = [...props.answer_id.map((answer) => JSON.parse(answer))];
      } else {
        parsedAnswer = [];
      }
    }
    return (
      <tr>
        <td>{index + 1}</td>
        {props.type !== "MTF" ? (
          <>
            <td>{option}</td>
            <td>{is_correct ? "TRUE" : "FALSE"}</td>
            <td>
              {props.answer_id?.includes(id.toString()) ? "TRUE" : "FALSE"}
            </td>
          </>
        ) : (
          <>
            <td>{parsedOptions.columnA}</td>
            <td>{parsedOptions.columnB}</td>
            <td>
              {
                parsedAnswer.filter((answer) => {
                  return answer.columnA === parsedOptions.columnA;
                })[0]?.columnB
              }
            </td>
          </>
        )}
        <td>{HTMLReactParser(explanation)}</td>
      </tr>
    );
  };

  return (
    <Card border="light" className="table-wrapper table-responsive shadow-sm">
      <Card.Body className="pt-0">
        <Table hover className="user-table align-items-center">
          <thead>
            <TableHead />
          </thead>
          <tbody>
            {props.answer.map((answer, index) => {
              return <TableRow key={index} {...answer} index={index} />;
            })}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

const FeedbackCard = ({ uuid, feedback: f = "", setExam, index }) => {
  const [feedback, setFeedback] = useState(f || "");
  const [giveFeedback, { isLoading, isError, error, isSuccess }] =
    useGiveFeedbackMutation();

  const onSaveClick = (e) => {
    e.preventDefault();
    giveFeedback({ uuid, feedback });
    setExam((prevState) => {
      prevState[index].feedback = feedback;
      return [...prevState];
    });
  };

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
      toastSuccess("Feedback Updated");
    }
  }, [isSuccess]);

  return (
    <Form onSubmit={onSaveClick}>
      <Form.Group id="name" className="mb-4">
        <Form.Label>Feedback</Form.Label>
        <InputGroup>
          <Form.Control
            required
            name="name"
            type="text"
            value={feedback}
            onChange={(e) => {
              setFeedback(e.target.value);
            }}
            placeholder="Feedback"
          />
        </InputGroup>
      </Form.Group>
      <ButtonToolbar className="justify-content-end">
        <Button
          variant="info"
          type="submit"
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
            "Save"
          )}
        </Button>
      </ButtonToolbar>
    </Form>
  );
};

export default ReviewResults;
