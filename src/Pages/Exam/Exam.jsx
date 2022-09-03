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
  faHome,
  faStopwatch,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./stylesForQuestions.css";
import {
  useAnswerQuestionMutation,
  useGetBetaFinalExamQuery,
  useSubmitExamMutation,
} from "../../services/ExamApi";
import { useHistory, useLocation } from "react-router-dom";
import { toastError } from "../../utils/toastMessage";
import HTMLReactParser from "html-react-parser";
import moment from "moment";
import { Routes } from "../../routes";
import { setDocumentTitle } from "../../utils/text";

const Exam = () => {
  const location = useLocation();
  const [showDefault, setShowDefault] = useState(false);
  const handleClose = () => setShowDefault(false);
  const [questionList, setQuestionList] = useState([]);
  const [questionStatus, setQuestionStatus] = useState({});
  const [index, setIndex] = useState(0);
  const { data, isLoading, isSuccess, isError, error } =
    useGetBetaFinalExamQuery({
      exam_id: location.state.exam_id,
    });
  const [timer, setTimer] = useState(10);
  const style1 = {
    height: "70vh",
    overflowY: "scroll",
  };

  useEffect(() => {
    setDocumentTitle("Exams");
  }, []);

  const [markedAnswer, setMarkedAnswer] = useState([]);
  const [shuffledMTF, setshuffledMTF] = useState([]);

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

      setMarkedAnswer(() => {
        const arr = [];

        for (let i = 0; i < data.data.questionList.length; i++) {
          if (data.data.questionList[i].answer_id) {
            const tempArr = [];
            console.log(data.data.questionList[i]);
            if (data.data.questionList[i].question.type === "MTF") {
              for (const answer of data.data.questionList[i].answer_id) {
                tempArr.push(JSON.parse(answer));
              }
            } else {
              for (const answer of data.data.questionList[i].answers) {
                if (
                  data.data.questionList[i].answer_id.includes(
                    answer.id.toString()
                  )
                ) {
                  tempArr.push(answer.uuid);
                }
              }
            }

            setQuestionList((list) => {
              list[i].is_visited = true;
              list[i].is_answered = true;
              list[i].is_skipped = false;
              return [...list];
            });

            answeredQuestionStatus({ setQuestionStatus });

            arr.push(tempArr);
          } else {
            arr.push([]);
          }
        }
        return [...arr];
      });
      setshuffledMTF(() => {
        const arr = [];

        for (let i = 0; i < data.data.questionList.length; i++) {
          arr.push([]);
        }
        return [...arr];
      });

      setTimer(
        data.data.exam.time_duration * 60 -
          moment().diff(moment(data.data.attempt.start_at), "seconds")
      );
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

    setMarkedAnswer((prev) => {
      prev[index] = selectedAnswer;
      return [...prev];
    });

    await answer({
      attempt_id: data.data.attempt.uuid,
      question_id,
      answer_id: selectedAnswer,
      start_time: startTime,
      end_time: moment().utc().toString(),
    });

    resetQuestionStatus({ question: questionList[index], setQuestionStatus });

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
      prevValue[index] = [];
      return [...prevValue];
    });
    resetQuestionStatus({ question: questionList[index], setQuestionStatus });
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

  const initQuestion = async ({ index, markedAnswer }) => {
    if (markedAnswer[index]?.length !== 0) {
      // console.log(questionList[index]);
      // resetQuestionStatus({ question: questionList[index], setQuestionStatus });
      // setQuestionList((list) => {
      //   if (list[index]) {
      //     list[index].is_visited = true;
      //     list[index].is_answered = true;
      //     list[index].is_skipped = false;
      //   }
      //   return [...list];
      // });
      // answeredQuestionStatus({ setQuestionStatus });
    } else {
      // console.log("Hi");
      // resetQuestionStatus({ question: questionList[index], setQuestionStatus });
      // setQuestionList((list) => {
      //   if (list[index]) {
      //     list[index].is_visited = true;
      //     list[index].is_skipped = true;
      //     list[index].is_answered = false;
      //   }
      //   return [...list];
      // });
      // skipQuestionStatus({ setQuestionStatus });
    }
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isSuccess) {
    return (
      <div className="p-4">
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
              Final Exam
            </Breadcrumb.Item>
          </Breadcrumb>
        </Breadcrumb>

        <h1 className="text-center">Exam : {data.data.exam.exam_name}</h1>

        <Row>
          <Col xs={12} xl={9}>
            <Card border="light" className="bg-white shadow-sm mb-4">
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
              <Card.Body className="pb-0">
                <Question question={questionList[index]} />
                {questionList[index]?.question.type !== "MTF" ? (
                  <Answer
                    markedAnswer={markedAnswer}
                    setMarkedAnswer={setMarkedAnswer}
                    go_back={data.data.go_back}
                    index={index}
                    setIndex={setIndex}
                    question={questionList[index]}
                    answerQuestion={answerQuestion}
                    skipQuestion={skipQuestion}
                    initQuestion={initQuestion}
                    isAnswerLoading={isAnswerLoading}
                    length={questionList.length}
                  />
                ) : (
                  <MTF
                    markedAnswer={markedAnswer}
                    setMarkedAnswer={setMarkedAnswer}
                    go_back={data.data.go_back}
                    index={index}
                    setIndex={setIndex}
                    question={questionList[index]}
                    answerQuestion={answerQuestion}
                    skipQuestion={skipQuestion}
                    initQuestion={initQuestion}
                    isAnswerLoading={isAnswerLoading}
                    shuffledMTF={shuffledMTF}
                    setshuffledMTF={setshuffledMTF}
                    length={questionList.length}
                  />
                )}
              </Card.Body>
            </Card>
          </Col>

          <SideBar
            questionList={questionList}
            index={index}
            setIndex={setIndex}
            questionStatus={questionStatus}
            go_back={data.data.go_back}
            uuid={data.data.attempt.uuid}
            markedAnswer={markedAnswer}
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
      </div>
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
  markedAnswer,
}) => {
  const style2 = {
    border: 0,
  };

  const history = useHistory();

  const [submitExam, submitResult] = useSubmitExamMutation();
  const onSubmitExam = () => {
    if (markedAnswer.every((answer) => answer.length > 0)) {
      submitExam(uuid);
    } else {
      toastError("Please answer all questions");
    }
  };

  useEffect(() => {
    if (submitResult.isSuccess) {
      history.replace(`${Routes.PreviewExam.path}/${uuid}`);
    }
  }, [submitResult.isSuccess, history, uuid]);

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

          <div style={{ overflow: "scroll" }}>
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
          </div>
        </Card.Body>
        <Card.Footer style={style2}>
          <Button
            variant="primary"
            className="me-1 mb-2 w-100"
            onClick={onSubmitExam}
          >
            Submit Exam
          </Button>
        </Card.Footer>
      </Card>
    </Col>
  );
};

const Timer = ({ timer, setTimer, uuid }) => {
  const history = useHistory();

  const [submitExam, submitResult] = useSubmitExamMutation();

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

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((timer) => timer - 1);
    }, 1000);

    if (timer === 0) {
      submitExam(uuid);
    }

    return () => {
      clearInterval(interval);
    };
  }, [history, setTimer, submitExam, timer, uuid]);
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

const Question = ({ question }) => {
  if (!question) {
    return "";
  }
  if (question.question.type === "MTF") {
    return <></>;
  }
  return (
    <Card.Subtitle className="fw-normal mb-4">
      {HTMLReactParser(question.question.question)}
    </Card.Subtitle>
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

const Answer = ({
  markedAnswer,
  question,
  go_back,
  setIndex,
  index,
  answerQuestion,
  skipQuestion,
  initQuestion,
  isAnswerLoading,
  length,
}) => {
  const [checked, setChecked] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState([]);
  const [startTime, setStartTime] = useState();
  useEffect(() => {
    console.log(question);
    initQuestion({ index, markedAnswer });
    setChecked(() => {
      const newArr = Array(question?.answers.length || 0).fill(false);
      question?.answers.forEach((answer, i) => {
        if (markedAnswer[index].includes(answer.uuid)) {
          newArr[i] = true;
        } else {
          newArr[i] = false;
        }
      });
      return [...newArr];
    });

    setSelectedAnswer(markedAnswer[index]);

    if (!question?.start_time) {
      setStartTime(moment().utc());
      //   setQuestionList((prevValue) => {
      //     prevValue[index].start_time = moment().utc().toString();
      //     return [...prevValue];
      //   });
    } else {
      setStartTime(question?.start_time);
    }
  }, [index, markedAnswer, question?.answers, question?.start_time]);

  if (!question) {
    return "";
  }

  const onPreviousClick = () => {
    if (go_back) {
      setIndex((index) => {
        if (index - 1 >= 0) {
          return index - 1;
        }
        return 0;
      });
    }
  };

  const onNextClick = () => {
    if (!go_back) {
      return answerQuestion({
        index,
        selectedAnswer: selectedAnswer,
        startTime,
        question_id: question.question.uuid,
      });
    } else {
      if (question.is_answered) {
        answerQuestion({
          index,
          selectedAnswer: selectedAnswer,
          startTime,
          question_id: question.question.uuid,
        });
      } else {
        skipQuestion({
          index,
          startTime,
          question_id: question.question.uuid,
          go_forward: true,
        });
      }
    }
  };

  const onSaveAndNextClick = () => {
    answerQuestion({
      index,
      selectedAnswer: selectedAnswer,
      startTime,
      question_id: question.question.uuid,
    });
  };

  const onClearResponseClick = () => {
    skipQuestion({
      index,
      startTime,
      question_id: question.question.uuid,
      go_forward: false,
    });
  };

  return (
    <>
      <Form>
        <fieldset>
          {question.answers.map((answer, index) => {
            return (
              <Form.Check
                type={question.question.type !== "MULTI" ? "radio" : "checkbox"}
                label={answer.option}
                name={question.question.uuid}
                id={`${question.question.uuid}-${index}`}
                checked={checked[index] || false}
                key={index}
                onChange={(e) => {
                  if (e.target.checked) {
                    if (question.question.type === "MULTI") {
                      setChecked((prevArray) => {
                        prevArray[index] = true;
                        return [...prevArray];
                      });
                      setSelectedAnswer((prev) => {
                        return [...prev, answer.uuid];
                      });
                    } else {
                      setChecked(() => {
                        const newarr = Array(question.answers.length).fill(
                          false
                        );
                        newarr[index] = true;
                        return newarr;
                      });
                      setSelectedAnswer((prev) => {
                        return [answer.uuid];
                      });
                    }
                  } else {
                    if (question.question.type === "MULTI") {
                      setChecked((prevArray) => {
                        prevArray[index] = false;
                        return [...prevArray];
                      });
                      setSelectedAnswer((prev) => {
                        return prev.filter((value) => value !== answer.uuid);
                      });
                    }
                  }
                }}
              />
            );
          })}
        </fieldset>
      </Form>
      <Card.Footer style={{ border: 0 }}>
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
          onClick={onClearResponseClick}
          disabled={isAnswerLoading}
        >
          Clear Response
        </Button>
        <Button
          variant="success"
          className="me-1 mb-2 float-end"
          onClick={onSaveAndNextClick}
          disabled={isAnswerLoading}
        >
          {length === index + 1 ? "Save" : "Save & Next"}
        </Button>
      </Card.Footer>
    </>
  );
};

const MTF = ({
  markedAnswer,
  question,
  go_back,
  setIndex,
  index,
  length,
  answerQuestion,
  skipQuestion,
  initQuestion,
  isAnswerLoading,
  shuffledMTF,
  setshuffledMTF,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState([]);
  const [columnA, setColumnA] = useState([]);
  const [columnB, setColumnB] = useState([]);
  const [checked, setChecked] = useState(
    Array(question?.answers.length || 0).fill(false)
  );
  const [startTime, setStartTime] = useState();

  useEffect(() => {
    initQuestion({ index, markedAnswer });
    setChecked(Array(question?.answers.length || 0).fill(false));
    if (!question.start_time) {
      setStartTime(moment().utc());
      // setQuestionList((prevValue) => {
      //   prevValue[index].start_time = startTime;
      //   return [...prevValue];
      // });
    } else {
      setStartTime(question.start_time);
    }

    const temp = question.answers.map((ans) => JSON.parse(ans.option));
    setColumnA(() => {
      return [...temp.map((col) => col.columnA)];
    });
    setColumnB(() => {
      console.log(shuffledMTF[index]);
      if (shuffledMTF[index].length !== 0) {
        return [...shuffledMTF[index]];
      }
      const colB = temp.map((col) => col.columnB);
      const shuffled = shuffle(colB);
      setshuffledMTF((prev) => {
        prev[index] = shuffled;
        return [...prev];
      });
      return [...shuffled];
    });
    // while (columnB.length === 0) {
    //   continue;
    // }
  }, []);

  useEffect(() => {
    setChecked(() => {
      if (markedAnswer[index].length === 0) {
        return Array(question?.answers.length || 0).fill(false);
      }

      return markedAnswer[index].map((answer) => {
        console.log(columnB.indexOf(answer.columnB), columnB);
        return (columnB.indexOf(answer.columnB) + 1).toString();
      });
    });
  }, [columnB, markedAnswer[index]]);

  if (!question) {
    return <></>;
  }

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

  const onNextClick = () => {
    if (!go_back) {
      return answerQuestion({
        index,
        selectedAnswer: selectedAnswer,
        startTime,
        question_id: question.question.uuid,
      });
    } else {
      if (question.is_answered) {
        answerQuestion({
          index,
          selectedAnswer: selectedAnswer,
          startTime,
          question_id: question.question.uuid,
        });
      } else {
        skipQuestion({
          index,
          startTime,
          question_id: question.question.uuid,
          go_forward: true,
        });
      }
    }
  };

  const onSaveAndNextClick = () => {
    if (!checked.every((answer) => answer !== false)) {
      return toastError("Please select all options");
    }

    if (!checked.every((answer) => parseInt(answer) <= checked.length + 1)) {
      return toastError("Answers are out of bound");
    }

    const answerArr = columnA.map((option, i) => {
      return {
        columnA: option,
        columnB: shuffledMTF[index][parseInt(checked[i]) - 1],
      };
    });
    console.log(answerArr);
    answerQuestion({
      index,
      selectedAnswer: answerArr,
      startTime,
      question_id: question.question.uuid,
    });
  };

  const onClearResponseClick = () => {
    skipQuestion({
      index,
      startTime,
      question_id: question.question.uuid,
      go_forward: false,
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
                            value={checked[index]}
                            onChange={(e) => {
                              setChecked((prevValue) => {
                                if (e.target.value === "") {
                                  prevValue[index] = false;
                                } else {
                                  prevValue[index] = e.target.value;
                                }
                                return [...prevValue];
                              });
                              setSelectedAnswer((prevValue) => {
                                if (e.target.value === "") {
                                  prevValue[index] = false;
                                } else {
                                  prevValue[index] = e.target.value;
                                }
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
      <Card.Footer style={{ border: 0 }}>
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
          onClick={onClearResponseClick}
          disabled={isAnswerLoading}
        >
          Clear Response
        </Button>
        <Button
          variant="success"
          className="me-1 mb-2 float-end"
          onClick={onSaveAndNextClick}
          disabled={isAnswerLoading}
        >
          {length === index + 1 ? "Save" : "Save & Next"}
        </Button>
      </Card.Footer>
    </>
  );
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

const resetQuestionStatus = ({ question, setQuestionStatus }) => {
  console.log(question);
  setQuestionStatus((prevValue) => {
    if (question) {
      if (question.is_visited) {
        prevValue.unanswered += 1;
      }
      if (question.is_answered) {
        prevValue.answered -= 1;
      }
      if (question.is_skipped) {
        prevValue.skipped -= 1;
      }
    }
    return prevValue;
  });
};

const answeredQuestionStatus = ({ setQuestionStatus }) => {
  setQuestionStatus((prevValue) => {
    prevValue.answered += 1;
    prevValue.unanswered -= 1;
    return { ...prevValue };
  });
};

const skipQuestionStatus = ({ setQuestionStatus }) => {
  setQuestionStatus((prevValue) => {
    prevValue.skipped += 1;
    prevValue.unanswered -= 1;
    return { ...prevValue };
  });
};

export default Exam;
