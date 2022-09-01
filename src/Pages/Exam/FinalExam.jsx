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
import {
  faCaretLeft,
  faCaretRight,
  faStopwatch,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./stylesForQuestions.css";
import {
  useAnswerQuestionMutation,
  useGetFinalExamQuery,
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
    setDocumentTitle("Final Exam");
  }, []);
  const location = useLocation();
  const { uuid } = useParams();
  const [showDefault, setShowDefault] = useState(false);
  const handleClose = () => setShowDefault(false);
  const [questionList, setQuestionList] = useState([]);
  const [questionStatus, setQuestionStatus] = useState({});
  const [index, setIndex] = useState(0);
  const { data, isLoading, isSuccess, isError, error } = useGetFinalExamQuery({
    exam_id: location.state.exam_id,
    uuid,
  });
  const [timer, setTimer] = useState(10);
  const style1 = {
    height: "70vh",
    overflowY: "scroll",
  };

  const [markedAnswer, setMarkedAnswer] = useState([]);

  useEffect(() => {
    if (isSuccess) {
      setMarkedAnswer(() => {
        const arr = [];

        for (let i = 0; i < data.data.questionList.length; i++) {
          arr.push([]);
        }
        return [...arr];
      });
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
      setTimer(data.data.exam.time_duration * 60);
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

  const [answer, { isLoading: isAnswerLoading }] = useAnswerQuestionMutation();

  const answerQuestion = async ({
    index,
    selectedAnswer,
    startTime,
    question_id,
  }) => {
    if (selectedAnswer.length === 0) {
      return toastError("Please select a option");
    }

    setMarkedAnswer((prevValue) => {
      prevValue[index] = selectedAnswer;
      return [...prevValue];
    });

    await answer({
      attempt_id: data.data.attempt.uuid,
      question_id,
      answer_id: selectedAnswer,
      start_time: startTime,
      end_time: moment().utc().toString(),
    });

    resetQuestionStatus({ questionList, index, setQuestionStatus });
    setQuestionList((list) => {
      list[index].is_visited = true;
      list[index].is_answered = true;
      list[index].is_skipped = false;
      return [...list];
    });

    answeredQuestionStatus({ setQuestionStatus });
    nextIndex(setIndex, questionList);
  };

  const skipQuestion = async ({
    index,
    startTime,
    question_id,
    go_forward,
  }) => {
    await answer({
      attempt_id: data.data.attempt.uuid,
      question_id,
      start_time: startTime,
      end_time: moment().utc().toString(),
      is_skipped: true,
    });

    setMarkedAnswer((prevValue) => {
      prevValue[index] = [""];
      return [...prevValue];
    });

    resetQuestionStatus({ questionList, index, setQuestionStatus });
    setQuestionList((list) => {
      list[index].is_visited = true;
      list[index].is_skipped = true;
      list[index].is_answered = false;
      return [...list];
    });

    skipQuestionStatus({ setQuestionStatus });
    if (go_forward) {
      nextIndex(setIndex, questionList);
    }
  };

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
          <Col xs={12} xl={9}>
            <Card>
              <Col
                border="light"
                className="bg-white shadow-sm mb-4"
                style={style1}
              >
                <Card.Header>
                  <Row>
                    <Col xs={10}>
                      <Card.Title>Question No. : {index + 1}</Card.Title>
                    </Col>
                    <Col xs={2}>
                      <Timer
                        timer={timer}
                        setTimer={setTimer}
                        uuid={data.data.exam.uuid}
                      />
                    </Col>
                  </Row>
                </Card.Header>
                {questionList[index]?.question?.type === "MCQ" ||
                questionList[index]?.question?.type === "TF" ? (
                  <SingleCorrect
                    index={index}
                    question={questionList[index]}
                    length={questionList.length}
                    setIndex={setIndex}
                    setQuestionList={setQuestionList}
                    go_back={data.data.go_back}
                    markedAnswer={markedAnswer}
                    answerQuestion={answerQuestion}
                    skipQuestion={skipQuestion}
                    isAnswerLoading={isAnswerLoading}
                  />
                ) : questionList[index]?.question?.type === "MULTI" ? (
                  <MultiCorrect
                    index={index}
                    question={questionList[index]}
                    length={questionList.length}
                    setQuestionStatus={setQuestionStatus}
                    attempt={data.data.attempt}
                    setIndex={setIndex}
                    questionList={questionList}
                    setQuestionList={setQuestionList}
                    uuid={data.data.exam.uuid}
                    go_back={data.data.go_back}
                    markedAnswer={markedAnswer}
                    setMarkedAnswer={setMarkedAnswer}
                  />
                ) : questionList[index]?.question?.type === "MTF" ? (
                  <MTF
                    index={index}
                    question={questionList[index]}
                    length={questionList.length}
                    setQuestionStatus={setQuestionStatus}
                    attempt={data.data.attempt}
                    setIndex={setIndex}
                    questionList={questionList}
                    setQuestionList={setQuestionList}
                    uuid={data.data.exam.uuid}
                    go_back={data.data.go_back}
                    markedAnswer={markedAnswer}
                    setMarkedAnswer={setMarkedAnswer}
                  />
                ) : (
                  <></>
                )}
              </Col>
            </Card>
          </Col>

          <SideBar
            questionList={questionList}
            index={index}
            setIndex={setIndex}
            questionStatus={questionStatus}
            go_back={data.data.go_back}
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

const SideBar = ({
  questionList,
  index,
  questionStatus,
  setIndex,
  go_back,
  uuid,
}) => {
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
      <Card border="light" className="bg-white shadow-sm mb-4 wrapper">
        <Card.Header style={{ backgroundColor: "#D3CBD1" }}>
          <Card.Title>Mode : Final</Card.Title>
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
              onClick={() => {
                if (go_back) {
                  setIndex(index);
                }
              }}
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
  setIndex,
  setQuestionList,
  go_back,
  markedAnswer,
  answerQuestion,
  isAnswerLoading,
  skipQuestion,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [checked, setChecked] = useState(
    Array(question?.answers.length || 0).fill(false)
  );
  const [show, setShow] = useState(false);
  const [startTime, setStartTime] = useState();

  useEffect(() => {
    setChecked(Array(question?.answers.length || 0).fill(false));
    question.answers.forEach((answer, i) => {
      if (answer.uuid === markedAnswer[index][0]) {
        setChecked((prevValue) => {
          prevValue[i] = true;
          return [...prevValue];
        });
      }
    });
    if (!question.start_time) {
      setStartTime(moment().utc());
      setQuestionList((prevValue) => {
        prevValue[index].start_time = moment().utc().toString();
        return [...prevValue];
      });
    } else {
      setStartTime(question.start_time);
    }
  }, [
    index,
    markedAnswer,
    question.answers,
    question.start_time,
    setQuestionList,
    startTime,
  ]);

  if (!question) {
    return <></>;
  }

  const style2 = {
    border: 0,
  };

  const onClearClick = () => {
    skipQuestion({
      index,
      startTime,
      question_id: question.question.uuid,
      go_forward: false,
    });
    setChecked(Array(question.answers.length).fill(false));
    setSelectedAnswer("");
  };

  const onSaveClick = async () => {
    answerQuestion({
      index,
      selectedAnswer: [selectedAnswer],
      startTime,
      question_id: question.question.uuid,
    });
  };

  const onNextClick = async () => {
    if (selectedAnswer !== "") {
      return answerQuestion({
        index,
        selectedAnswer: [selectedAnswer],
        startTime,
        question_id: question.question.uuid,
      });
    }
    setShow(true);
  };

  const onPreviousClick = async () => {
    if (go_back) {
      setIndex((index) => {
        if (index - 1 >= 0) {
          return index - 1;
        }
        return 0;
      });
    }
  };

  const onSuccess = async () => {
    skipQuestion({
      index,
      startTime,
      question_id: question.question.uuid,
      go_forward: true,
    });
  };

  return (
    <>
      <ConfimationModal onSuccess={onSuccess} show={show} setShow={setShow} />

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
          onClick={onPreviousClick}
          disabled={!go_back}
        >
          <FontAwesomeIcon
            icon={faCaretLeft}
            style={{ marginRight: "5px", fontSize: "18px" }}
          />
          Previous
        </Button>
        <Button
          variant="secondary"
          className="me-1 mb-2"
          onClick={onNextClick}
          disabled={isAnswerLoading}
        >
          Next
          <FontAwesomeIcon
            icon={faCaretRight}
            style={{ marginLeft: "5px", fontSize: "18px" }}
          />
        </Button>
        <Button
          variant="secondary"
          className="me-1 mb-2"
          onClick={onClearClick}
          disabled={isAnswerLoading}
        >
          Clear Response
        </Button>
        <Button
          variant="success"
          className="me-1 mb-2 float-end"
          onClick={onSaveClick}
          disabled={isAnswerLoading}
        >
          Save & Next
        </Button>
      </Card.Footer>
    </>
  );
};

const MultiCorrect = ({
  index,
  question,
  length,
  setIndex,
  setQuestionList,
  go_back,
  markedAnswer,
  answerQuestion,
  isAnswerLoading,
  skipQuestion,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState([]);
  const [checked, setChecked] = useState(
    Array(question?.answers.length || 0).fill(false)
  );
  const [show, setShow] = useState(false);
  const [startTime, setStartTime] = useState();

  useEffect(() => {
    setChecked(Array(question?.answers.length || 0).fill(false));
    setChecked((prevValue) => {
      question.answers.forEach((answer, i) => {
        if (markedAnswer[index].includes(answer.uuid)) {
          prevValue[i] = true;
        }
      });
      return [...prevValue];
    });
    if (!question.start_time) {
      setStartTime(moment().utc());
      setQuestionList((prevValue) => {
        prevValue[index].start_time = startTime;
        return [...prevValue];
      });
    } else {
      setStartTime(question.start_time);
    }
  }, [
    index,
    markedAnswer,
    question.answers,
    question.start_time,
    setQuestionList,
    startTime,
  ]);

  if (!question) {
    return <></>;
  }

  const style2 = {
    border: 0,
  };

  const onClearClick = () => {
    skipQuestion({
      index,
      startTime,
      question_id: question.question.uuid,
      go_forward: false,
    });
    setChecked(Array(question.answers.length).fill(false));
    setSelectedAnswer([]);
  };

  const onSaveClick = async () => {
    answerQuestion({
      index,
      selectedAnswer,
      startTime,
      question_id: question.question.uuid,
    });
  };

  const onNextClick = async () => {
    if (selectedAnswer.length !== 0) {
      return answerQuestion({
        index,
        selectedAnswer,
        startTime,
        question_id: question.question.uuid,
      });
    }
    setShow(true);
  };

  const onPreviousClick = async () => {
    if (go_back) {
      setIndex((index) => {
        if (index - 1 >= 0) {
          return index - 1;
        }
        return 0;
      });
    }
  };

  const onSuccess = async () => {
    skipQuestion({
      index,
      startTime,
      question_id: question.question.uuid,
      go_forward: true,
    });
  };

  return (
    <>
      <ConfimationModal onSuccess={onSuccess} show={show} setShow={setShow} />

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
                          ...prevValue.filter((value) => value !== answer.uuid),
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
          onClick={onPreviousClick}
          disabled={!go_back}
        >
          <FontAwesomeIcon
            icon={faCaretLeft}
            style={{ marginRight: "5px", fontSize: "18px" }}
          />
          Previous
        </Button>
        <Button
          variant="secondary"
          className="me-1 mb-2"
          onClick={onNextClick}
          disabled={isAnswerLoading}
        >
          Next
          <FontAwesomeIcon
            icon={faCaretRight}
            style={{ marginLeft: "5px", fontSize: "18px" }}
          />
        </Button>
        <Button
          variant="secondary"
          className="me-1 mb-2"
          onClick={onClearClick}
          disabled={isAnswerLoading}
        >
          Clear Response
        </Button>
        <Button
          variant="success"
          className="me-1 mb-2 float-end"
          onClick={onSaveClick}
          disabled={isAnswerLoading}
        >
          Save & Next
        </Button>
      </Card.Footer>
    </>
  );
};

function shuffle(array) {
  let currentIndex = array.length,
    randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex !== 0) {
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
  setIndex,
  setQuestionList,
  go_back,
  markedAnswer,
  answerQuestion,
  isAnswerLoading,
  skipQuestion,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState([]);
  const [columnA, setColumnA] = useState([]);
  const [columnB, setColumnB] = useState([]);
  const [checked, setChecked] = useState(
    Array(question?.answers.length || 0).fill(false)
  );
  const [show, setShow] = useState(false);
  const [startTime, setStartTime] = useState();

  useEffect(() => {
    setChecked(Array(question?.answers.length || 0).fill(false));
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
      console.log(columnA);
    }
  }, []);

  if (!question) {
    return <></>;
  }

  const style2 = {
    border: 0,
  };

  const onClearClick = () => {
    skipQuestion({
      index,
      startTime,
      question_id: question.question.uuid,
      go_forward: false,
    });
    setChecked(Array(question.answers.length).fill(false));
    setSelectedAnswer([]);
  };

  const onSaveClick = async () => {
    const answers = [];
    for (const temp of columnA) {
      answers.push({ columnA: temp, columnB: "" });
    }

    checked.forEach((temp, index) => {
      answers[index].columnB = columnB[temp - 1];
    });

    setSelectedAnswer(answers);
    answerQuestion({
      index,
      selectedAnswer,
      startTime,
      question_id: question.question.uuid,
    });
  };

  const onPreviousClick = async () => {
    if (go_back) {
      setIndex((index) => {
        if (index - 1 >= 0) {
          return index - 1;
        }
        return 0;
      });
    }
  };

  const onNextClick = async () => {
    if (selectedAnswer.length !== 0) {
      return answerQuestion({
        index,
        selectedAnswer,
        startTime,
        question_id: question.question.uuid,
      });
    }
    setShow(true);
  };

  const onSuccess = async () => {
    skipQuestion({
      index,
      startTime,
      question_id: question.question.uuid,
      go_forward: true,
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
          onClick={onPreviousClick}
          disabled={!go_back}
        >
          <FontAwesomeIcon
            icon={faCaretLeft}
            style={{ marginRight: "5px", fontSize: "18px" }}
          />
          Previous
        </Button>
        <Button
          variant="secondary"
          className="me-1 mb-2"
          onClick={onNextClick}
          disabled={isAnswerLoading}
        >
          Next
          <FontAwesomeIcon
            icon={faCaretRight}
            style={{ marginLeft: "5px", fontSize: "18px" }}
          />
        </Button>
        <Button
          variant="secondary"
          className="me-1 mb-2"
          onClick={onClearClick}
          disabled={isAnswerLoading}
        >
          Clear Response
        </Button>
        <Button
          variant="success"
          className="me-1 mb-2 float-end"
          onClick={onSaveClick}
          disabled={isAnswerLoading}
        >
          Save & Next
        </Button>
      </Card.Footer>
    </>
  );
};

const Timer = ({ timer, setTimer, uuid }) => {
  const history = useHistory();
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((timer) => timer - 1);
    }, 1000);

    if (timer === 0) {
      finishExam(history, uuid);
    }

    return () => {
      clearInterval(interval);
    };
  }, [history, setTimer, timer, uuid]);
  return (
    <>
      <Card.Subtitle className="text-right mb-2">
        <FontAwesomeIcon icon={faStopwatch} /> Time
      </Card.Subtitle>
      <Card.Subtitle className="text-right mb-0">
        {Math.floor(timer / 60)}:{timer % 60}
      </Card.Subtitle>
    </>
  );
};

const finishExam = (history, uuid) => {
  history.replace(`${Routes.PreviewExam.path}/${uuid}`);
};

const checkFinalIndex = (index, length) => {
  return index + 1 === length;
};

const resetQuestionStatus = ({ questionList, setQuestionStatus, index }) => {
  setQuestionStatus((prevValue) => {
    if (questionList[index].is_visited) {
      prevValue.unanswered += 1;
    }
    if (questionList[index].is_answered) {
      prevValue.answered -= 1;
    }
    if (questionList[index].is_skipped) {
      prevValue.skipped -= 1;
    }
    return prevValue;
  });
};

const answeredQuestionStatus = ({ setQuestionStatus }) => {
  setQuestionStatus((prevValue) => {
    prevValue.answered += 1;
    prevValue.unanswered -= 1;
    return prevValue;
  });
};

const skipQuestionStatus = ({ setQuestionStatus }) => {
  setQuestionStatus((prev) => {
    prev.skipped += 1;
    prev.unanswered -= 1;
    return prev;
  });
};

const nextIndex = (setIndex, questionList) => {
  const length = questionList.length;
  setIndex((prevValue) => {
    if (prevValue + 1 === length) {
      return prevValue;
    }
    return prevValue + 1;
  });
};

export default ExamPreview;
