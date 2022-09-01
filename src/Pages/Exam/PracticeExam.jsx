import React, { useEffect, useState } from "react";
import {
  Breadcrumb,
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
  Table,
  InputGroup,
} from "@themesberg/react-bootstrap";
import { useIdleTimer } from "react-idle-timer";

import "./stylesForQuestions.css";
import {
  useAnswerQuestionMutation,
  useGetQuestionBankQuery,
  useSubmitExamMutation,
} from "../../services/ExamApi";
import { useHistory, useLocation, useParams } from "react-router-dom";
import { toastError } from "../../utils/toastMessage";
import HTMLReactParser from "html-react-parser";
import moment from "moment";
import ConfimationModal from "../../components/ConfimationModal";
import { Routes } from "../../routes";
import { setDocumentTitle } from "../../utils/text";
const ExamPreview = () => {
  useEffect(() => {
    setDocumentTitle("Practice Exam");
  }, []);
  const location = useLocation();
  const { uuid } = useParams();
  const [showDefault, setShowDefault] = useState(false);
  const handleClose = () => setShowDefault(false);
  const [questionList, setQuestionList] = useState([]);
  const [questionStatus, setQuestionStatus] = useState({});
  const [index, setIndex] = useState(0);
  const { data, isLoading, isSuccess, isError, error } =
    useGetQuestionBankQuery({
      exam_id: location.state.exam_id,
      numberofQuestion: location.state.numberofQuestion,
      uuid,
    });
  const history = useHistory();
  const [submitExam, submitResult] = useSubmitExamMutation();

  const onIdle = () => {
    submitExam(data.data.attempt.uuid);
  };

  const onActive = () => {};

  const idleTimer = useIdleTimer({
    onIdle,
    onActive,
    timeout: process.env.REACT_APP_EXAM_APP_TIMEOUT * 60 * 1000,
  });

  useEffect(() => {
    if (isSuccess) {
      setQuestionList(() => {
        return [
          ...data.data.questionList.map((question) => ({
            ...question,
            is_visited: false,
            is_answered: false,
            is_skipped: false,
          })),
        ];
      });
      setQuestionStatus({
        answered: 0,
        skipped: 0,
        unanswered: questionList.length,
      });
    }
  }, [isSuccess, data, questionList.length]);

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
    if (submitResult.isSuccess) {
      history.push(Routes.SubscriptionBought.path);
    }
  }, [submitResult.isSuccess, history]);

  useEffect(() => {
    if (submitResult.isError) {
      if (submitResult.error.data) {
        toastError(submitResult.error.data.message);
      } else {
        toastError(submitResult.error.error);
      }
    }
  }, [submitResult.isError, submitResult.error]);

  if (isLoading) {
    return <p>Loading...</p>;
  }
  if (isSuccess) {
    return (
      <>
        <Breadcrumb
          listProps={{
            className: "breadcrumb-primary breadcrumb-transparent",
          }}
        >
          <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="#library">Library</Breadcrumb.Item>
          <Breadcrumb.Item active>Data</Breadcrumb.Item>
        </Breadcrumb>

        <h1 className="text-center">Exam : {data.data.exam.exam_name}</h1>

        <Row>
          {questionList[index]?.question?.type === "MCQ" ||
          questionList[index]?.question?.type === "TF" ? (
            <SingleCorrect
              index={index}
              question={questionList[index]}
              length={questionList.length}
              setQuestionStatus={setQuestionStatus}
              attempt={data.data.attempt}
              setIndex={setIndex}
              setQuestionList={setQuestionList}
            />
          ) : questionList[index]?.question?.type === "MULTI" ? (
            <MultiCorrect
              index={index}
              question={questionList[index]}
              length={questionList.length}
              setQuestionStatus={setQuestionStatus}
              attempt={data.data.attempt}
              setIndex={setIndex}
              setQuestionList={setQuestionList}
            />
          ) : questionList[index]?.question?.type === "MTF" ? (
            <MTF
              index={index}
              question={questionList[0]}
              length={questionList.length}
              setQuestionStatus={setQuestionStatus}
              attempt={data.data.attempt}
              setIndex={setIndex}
              setQuestionList={setQuestionList}
            />
          ) : (
            <></>
          )}

          <SideBar
            questionList={questionList}
            index={index}
            questionStatus={questionStatus}
            uuid={data.data.attempt.uuid}
          />
        </Row>

        <Modal
          as={Modal.Dialog}
          centered
          show={showDefault}
          onHide={handleClose}
        >
          <Modal.Header
            className="justify-content-center"
            style={{ backgroundColor: "black" }}
          >
            <Modal.Title className="h6" style={{ color: "white" }}>
              Starting Practice Exam
            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="text-center justify-content-center">
            <p>Once submitted, you can’t edit any answers </p>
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
      </>
    );
  }
};

const SideBar = ({ questionList, index, questionStatus, uuid }) => {
  const style2 = {
    border: 0,
  };

  const history = useHistory();

  const [submitExam, submitResult] = useSubmitExamMutation();
  const onSubmitExam = () => {
    submitExam(uuid);
  };

  useEffect(() => {
    if (submitResult.isSuccess) {
      history.push(Routes.SubscriptionBought.path);
    }
  }, [submitResult.isSuccess, history]);

  useEffect(() => {
    if (submitResult.isError) {
      if (submitResult.error.data) {
        toastError(submitResult.error.data.message);
      } else {
        toastError(submitResult.error.error);
      }
    }
  }, [submitResult.isError, submitResult.error]);

  return (
    <Col xs={12} xl={3}>
      <Card
        border="light"
        className="bg-white shadow-sm mb-4 wrapper"
        //style={mediaXl}
      >
        <Card.Header style={{ backgroundColor: "#D3CBD1" }}>
          <Card.Title>Mode : Practice</Card.Title>
        </Card.Header>
        <Card.Body className="pb-0">
          <Card.Subtitle className="fw-normal mb-4 text-center">
            Total Questions : {questionList.length}
          </Card.Subtitle>
          <Row className="mb-4">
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
          </Row>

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
            >
              {index + 1}
            </Button>
          ))}
        </Card.Body>
        <Card.Footer style={style2}>
          {index === questionList.length - 1 ? (
            <Button
              variant="primary"
              className="me-1 mb-2 w-100"
              onClick={onSubmitExam}
            >
              Submit Exam
            </Button>
          ) : (
            <></>
          )}
        </Card.Footer>
      </Card>
    </Col>
  );
};

const SingleCorrect = ({
  index,
  question,
  length,
  setQuestionStatus,
  setIndex,
  setQuestionList,
  attempt,
}) => {
  console.log(question);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [checked, setChecked] = useState(
    Array(question?.answers.length || 0).fill(false)
  );
  const [show, setShow] = useState(false);
  const [startTime, setStartTime] = useState();

  useEffect(() => {
    if (!question.start_time) {
      setStartTime(moment().utc());
      setQuestionList((prevValue) => {
        prevValue[index].start_time = startTime;
        return [...prevValue];
      });
    } else {
      setStartTime(question.start_time);
    }
  }, []);

  const [answer, {}] = useAnswerQuestionMutation();

  if (!question) {
    return <></>;
  }
  const style1 = {
    height: "70vh",
    overflowY: "scroll",
  };

  const style2 = {
    border: 0,
  };

  const onClearClick = () => {
    setChecked(Array(question.answers.length).fill(false));
  };

  const onSaveClick = async () => {
    if (!selectedAnswer) {
      return toastError("Please select a option");
    }
    await answer({
      attempt_id: attempt.uuid,
      question_id: question.question.uuid,
      answer_id: selectedAnswer,
      start_time: startTime.toString(),
      end_time: moment().utc().toString(),
    });
    setSelectedAnswer("");
    setChecked([]);
    setQuestionList((list) => {
      list[index].is_visited = true;
      list[index].is_answered = true;
      return [...list];
    });
    setQuestionStatus((prev) => {
      prev.answered += 1;
      prev.unanswered -= 1;
      return prev;
    });
    setIndex((index) => {
      if (index + 1 !== length) {
        return index + 1;
      }
      return index;
    });
  };

  const onNextClick = async () => {
    setShow(true);
  };

  const onSuccess = async () => {
    await answer({
      attempt_id: attempt.uuid,
      question_id: question.question.uuid,
      start_time: startTime.toString(),
      end_time: moment().utc().toString(),
      is_skipped: true,
    });
    setSelectedAnswer("");
    setChecked([]);
    setQuestionList((list) => {
      list[index].is_visited = true;
      list[index].is_skipped = true;
      return [...list];
    });
    setQuestionStatus((prev) => {
      prev.skipped += 1;
      prev.unanswered -= 1;
      return prev;
    });
    setIndex((index) => {
      if (index + 1 !== length) {
        return index + 1;
      }
      return index;
    });
  };

  return (
    <>
      <ConfimationModal onSuccess={onSuccess} show={show} setShow={setShow} />
      <Col xs={12} xl={9}>
        <Card border="light" className="bg-white shadow-sm mb-4" style={style1}>
          <Card.Header>
            <Row>
              <Col xs={8}>
                <Card.Title>Question No. : {index + 1}</Card.Title>
              </Col>
            </Row>
          </Card.Header>
          <Card.Body className="pb-0">
            <Card.Subtitle className="fw-normal mb-4">
              {HTMLReactParser(question.question.question)}
            </Card.Subtitle>
            <Form>
              <fieldset>
                {question.answers.map((answer, index) => {
                  return (
                    <Form.Check
                      type="radio"
                      label={answer.option}
                      name="exampleRadios"
                      value={answer.uuid}
                      id="radio1"
                      checked={checked[index]}
                      htmlFor="radio1"
                      key={index}
                      onChange={(e) => {
                        console.log(e.target.checked, answer.uuid);
                        if (e.target.checked) {
                          setSelectedAnswer(answer.uuid);
                          setChecked(() => {
                            const newarr = Array(question.answers.length).fill(
                              false
                            );
                            newarr[index] = true;
                            return newarr;
                          });
                        }
                      }}
                    />
                  );
                })}
              </fieldset>
            </Form>
          </Card.Body>
          <Card.Footer style={style2}>
            <Card.Text className="text-gray mb-2 text-right align-text-end">
              {index + 1}/{length}
            </Card.Text>
            <Button
              variant="secondary"
              className="me-1 mb-2"
              onClick={onNextClick}
            >
              Next
            </Button>
            <Button
              variant="secondary"
              className="me-1 mb-2"
              onClick={onClearClick}
            >
              Clear Response
            </Button>
            <Button
              variant="success"
              className="me-1 mb-2 float-end"
              onClick={onSaveClick}
            >
              Save & Next
            </Button>
          </Card.Footer>
        </Card>
      </Col>
    </>
  );
};

const MultiCorrect = ({
  index,
  question,
  length,
  setQuestionStatus,
  setIndex,
  setQuestionList,
  attempt,
}) => {
  console.log(question);
  const [selectedAnswer, setSelectedAnswer] = useState([]);
  const [checked, setChecked] = useState(
    Array(question?.answers.length || 0).fill(false)
  );
  const [show, setShow] = useState(false);
  const [startTime, setStartTime] = useState();

  useEffect(() => {
    if (!question.start_time) {
      setStartTime(moment().utc());
      setQuestionList((prevValue) => {
        prevValue[index].start_time = startTime;
        return [...prevValue];
      });
    } else {
      setStartTime(question.start_time);
    }
  }, []);

  const [answer, {}] = useAnswerQuestionMutation();

  if (!question) {
    return <></>;
  }
  const style1 = {
    height: "70vh",
    overflowY: "scroll",
  };

  const style2 = {
    border: 0,
  };

  const onClearClick = () => {
    setChecked(Array(question.answers.length).fill(false));
  };

  const onSaveClick = async () => {
    if (!selectedAnswer) {
      return toastError("Please select a option");
    }
    await answer({
      attempt_id: attempt.uuid,
      question_id: question.question.uuid,
      answer_id: selectedAnswer,
      start_time: startTime.toString(),
      end_time: moment().utc().toString(),
    });
    setSelectedAnswer([]);
    setChecked([]);
    setQuestionList((list) => {
      list[index].is_visited = true;
      list[index].is_answered = true;
      return [...list];
    });
    setQuestionStatus((prev) => {
      prev.answered += 1;
      prev.unanswered -= 1;
      return prev;
    });
    setIndex((index) => {
      if (index + 1 !== length) {
        return index + 1;
      }
      return index;
    });
  };

  const onNextClick = async () => {
    setShow(true);
  };

  const onSuccess = async () => {
    await answer({
      attempt_id: attempt.uuid,
      question_id: question.question.uuid,
      start_time: startTime.toString(),
      end_time: moment().utc().toString(),
      is_skipped: true,
    });
    setSelectedAnswer([]);
    setChecked([]);
    setQuestionList((list) => {
      list[index].is_visited = true;
      list[index].is_skipped = true;
      return [...list];
    });
    setQuestionStatus((prev) => {
      prev.skipped += 1;
      prev.unanswered -= 1;
      return prev;
    });
    setIndex((index) => {
      if (index + 1 !== length) {
        return index + 1;
      }
      return index;
    });
  };

  return (
    <>
      <ConfimationModal onSuccess={onSuccess} show={show} setShow={setShow} />
      <Col xs={12} xl={9}>
        <Card border="light" className="bg-white shadow-sm mb-4" style={style1}>
          <Card.Header>
            <Row>
              <Col xs={8}>
                <Card.Title>Question No. : {index + 1}</Card.Title>
              </Col>
            </Row>
          </Card.Header>
          <Card.Body className="pb-0">
            <Card.Subtitle className="fw-normal mb-4">
              {HTMLReactParser(question.question.question)}
            </Card.Subtitle>
            <Form>
              <fieldset>
                {question.answers.map((answer, index) => {
                  return (
                    <Form.Check
                      type="checkbox"
                      label={answer.option}
                      name="exampleRadios"
                      value={answer.uuid}
                      id="radio1"
                      checked={checked[index]}
                      htmlFor="radio1"
                      key={index}
                      onChange={(e) => {
                        console.log(selectedAnswer);
                        console.log(e.target.checked, e.target.unchecked);
                        if (e.target.checked) {
                          setSelectedAnswer((prevValue) => {
                            prevValue.push(answer.uuid);
                            return [...prevValue];
                          });
                          setChecked((prevArray) => {
                            prevArray[index] = true;
                            return [...prevArray];
                          });
                        } else if (!e.target.checked) {
                          setSelectedAnswer((prevValue) => {
                            return [
                              ...prevValue.filter(
                                (value) => value !== answer.uuid
                              ),
                            ];
                          });
                          setChecked((prevArray) => {
                            prevArray[index] = false;
                            return [...prevArray];
                          });
                        }
                      }}
                    />
                  );
                })}
              </fieldset>
            </Form>
          </Card.Body>
          <Card.Footer style={style2}>
            <Card.Text className="text-gray mb-2 text-right align-text-end">
              {index + 1}/{length}
            </Card.Text>
            <Button
              variant="secondary"
              className="me-1 mb-2"
              onClick={onNextClick}
            >
              Next
            </Button>
            <Button
              variant="secondary"
              className="me-1 mb-2"
              onClick={onClearClick}
            >
              Clear Response
            </Button>
            <Button
              variant="success"
              className="me-1 mb-2 float-end"
              onClick={onSaveClick}
            >
              Save & Next
            </Button>
          </Card.Footer>
        </Card>
      </Col>
    </>
  );
};

function shuffle(array) {
  let currentIndex = array.length,
    randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex != 0) {
    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
}

const MTF = ({
  index,
  question,
  length,
  setQuestionStatus,
  setIndex,
  setQuestionList,
  attempt,
}) => {
  const [columnA, setColumnA] = useState([]);
  const [columnB, setColumnB] = useState([]);

  const [checked, setChecked] = useState(
    Array(question?.answers.length || 0).fill(false)
  );
  const [show, setShow] = useState(false);
  const [startTime, setStartTime] = useState();

  useEffect(() => {
    if (!question.start_time) {
      setStartTime(moment().utc());
      setQuestionList((prevValue) => {
        prevValue[index].start_time = startTime;
        return [...prevValue];
      });
    } else {
      setStartTime(question.start_time);
    }
    if (columnA.length === 0) {
      console.log(question);
      const temp = question.answers.map((ans) => JSON.parse(ans.option));
      setColumnA(() => {
        return [...temp.map((col) => col.columnA)];
      });
      setColumnB(() => {
        const colB = temp.map((col) => col.columnB);
        return [...shuffle(colB)];
      });
    }
  }, []);

  const [answer, {}] = useAnswerQuestionMutation();

  if (!question) {
    return <></>;
  }
  const style1 = {
    height: "70vh",
    overflowY: "scroll",
  };

  const style2 = {
    border: 0,
  };

  const onClearClick = () => {
    setChecked(Array(question.answers.length).fill(false));
  };

  const onSaveClick = async () => {
    console.log(checked);
    if (!checked.every((value) => value > 0 && value <= columnA.length)) {
      return toastError("Please fill all values and in range");
    }
    const answers = [];
    for (const temp of columnA) {
      answers.push({ columnA: temp, columnB: "" });
    }

    checked.forEach((temp, index) => {
      answers[index].columnB = columnB[temp - 1];
    });

    await answer({
      attempt_id: attempt.uuid,
      question_id: question.question.uuid,
      answer_id: answers,
      start_time: startTime.toString(),
      end_time: moment().utc().toString(),
    });

    // setChecked([]);
    setQuestionList((list) => {
      list[index].is_visited = true;
      list[index].is_answered = true;
      return [...list];
    });
    setQuestionStatus((prev) => {
      prev.answered += 1;
      prev.unanswered -= 1;
      return prev;
    });
    setIndex((index) => {
      if (index + 1 !== length) {
        return index + 1;
      }
      return index;
    });
  };

  const onNextClick = async () => {
    setShow(true);
  };

  const onSuccess = async () => {
    await answer({
      attempt_id: attempt.uuid,
      question_id: question.question.uuid,
      start_time: startTime.toString(),
      end_time: moment().utc().toString(),
      is_skipped: true,
    });
    setChecked([]);
    setQuestionList((list) => {
      list[index].is_visited = true;
      list[index].is_skipped = true;
      return [...list];
    });
    setQuestionStatus((prev) => {
      prev.skipped += 1;
      prev.unanswered -= 1;
      return prev;
    });
    setIndex((index) => {
      if (index + 1 !== length) {
        return index + 1;
      }
      return index;
    });
  };

  const RenderOptions = () => {
    const temp = [];
    for (let i = 0; i < columnB.length; i++) {
      let ca = `<td>${i + 1}</td><td>${columnA[i]}</td>`;
      let cb = `<td>${i + 1}</td><td>${columnB[i]}</td>`;
      temp.push(ca + cb);
    }

    return (
      <Table>
        <thead>
          <tr>
            <th>Sr</th>
            <th>Column A</th>
            <th>Sr</th>
            <th>Column B</th>
          </tr>
        </thead>
        <tbody>
          {temp.map((t, index) => (
            <tr key={index}>{HTMLReactParser(t)}</tr>
          ))}
        </tbody>
      </Table>
    );
  };

  return (
    <>
      <ConfimationModal onSuccess={onSuccess} show={show} setShow={setShow} />
      <Col xs={12} xl={9}>
        <Card border="light" className="bg-white shadow-sm mb-4" style={style1}>
          <Card.Header>
            <Row>
              <Col xs={8}>
                <Card.Title>Question No. : {index + 1}</Card.Title>
              </Col>
            </Row>
          </Card.Header>
          <Card.Body className="pb-0">
            <Card.Subtitle className="fw-normal mb-4">
              {HTMLReactParser(question.question.question)}
              {RenderOptions()}
            </Card.Subtitle>
            <Form>
              <Table>
                <thead>
                  <tr>
                    <th>Column A</th>
                    <th>Sr Column B</th>
                  </tr>
                </thead>
                <tbody>
                  {columnA.map((colA, index) => {
                    return (
                      <tr key={index}>
                        <td>{colA}</td>
                        <td>
                          <Form.Group id="email" className="mb-4">
                            <InputGroup>
                              <Form.Control
                                required
                                name="email"
                                type="number"
                                min={1}
                                max={columnB.length}
                                onChange={(e) => {
                                  setChecked((prevValue) => {
                                    prevValue[index] = e.target.value;
                                    return [...prevValue];
                                  });
                                }}
                              />
                            </InputGroup>
                          </Form.Group>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </Form>
          </Card.Body>
          <Card.Footer style={style2}>
            <Card.Text className="text-gray mb-2 text-right align-text-end">
              {index + 1}/{length}
            </Card.Text>
            <Button
              variant="secondary"
              className="me-1 mb-2"
              onClick={onNextClick}
            >
              Next
            </Button>
            <Button
              variant="secondary"
              className="me-1 mb-2"
              onClick={onClearClick}
            >
              Clear Response
            </Button>
            <Button
              variant="success"
              className="me-1 mb-2 float-end"
              onClick={onSaveClick}
            >
              Save & Next
            </Button>
          </Card.Footer>
        </Card>
      </Col>
    </>
  );
};

export default ExamPreview;
