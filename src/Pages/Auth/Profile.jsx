import {
  faCalendarAlt,
  faHome,
  faUpload,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Breadcrumb,
  ButtonToolbar,
  Card,
  Col,
  Form,
  Image,
  InputGroup,
  Row,
  Spinner,
  Button,
  ButtonGroup,
} from "@themesberg/react-bootstrap";
import React, { useEffect, useState } from "react";
import moment from "moment-timezone";
import Datetime from "react-datetime";
import {
  useForgotPasswordMutation,
  useGetMyProfileQuery,
  useUpdateEmailMutation,
  useUpdateProfileMutation,
  useUploadImageMutation,
} from "../../services/UserApi";
import { useRef } from "react";
import { Routes } from "../../routes";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import { useHistory } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setProfilePicture } from "../../reducer/User.reducer";
const MyProfile = () => {
  const { data, isLoading, isError, error, isSuccess } = useGetMyProfileQuery();
  const [updateProfile, profileResult] = useUpdateProfileMutation();
  const history = useHistory();

  useEffect(() => {
    if (isError) {
      if (error.data) {
        toastError(error.data.message);
      } else {
        toastError(error.error);
      }
    }
  }, [isError, error]);

  const first_name = useRef();
  const last_name = useRef();
  const email = useRef();
  const gender = useRef();
  const city = useRef();
  const country = useRef();
  const pincode = useRef();
  const [birthday, setBirthday] = useState("");
  const [registration, setRegistration] = useState("");
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    if (isSuccess) {
      if (first_name.current) {
        first_name.current.value = data.data.first_name;
      }
      if (last_name.current) {
        last_name.current.value = data.data.last_name;
      }
      if (email.current) {
        email.current.value = data.data.email;
      }
      if (gender.current) {
        gender.current.value = data.data.gender;
      }
      if (city.current) {
        city.current.value = data.data.city;
      }
      if (country.current) {
        country.current.value = data.data.country;
      }
      if (pincode.current) {
        pincode.current.value = data.data.pincode;
      }

      setRegistration(data.data.created_at);
      setBirthday(data.data.date_of_birth);
    }
  }, [isSuccess, data]);

  useEffect(() => {
    if (profileResult.isError) {
      if (profileResult.error.data) {
        toastError(profileResult.error.data.message);
      } else {
        toastError(profileResult.error.error);
      }
    }
  }, [profileResult.isError, profileResult.error]);

  useEffect(() => {
    if (profileResult.isSuccess) {
      return toastSuccess("Profile Updated");
    }
  }, [profileResult.isSuccess]);

  const handleClick = async () => {
    if (isEdit) {
      await updateProfile({
        first_name: first_name.current?.value,
        last_name: last_name.current?.value,
        gender: gender.current?.value,
        city: city.current?.value,
        country: country.current?.value,
        pincode: pincode.current?.value,
      });
    }
  };

  const onEditClick = () => {
    setIsEdit(true);
  };

  const onBackClick = () => {
    history.goBack();
  };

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
                <FontAwesomeIcon
                  icon={faHome}
                  href={Routes.SubscriptionBought.path}
                />
              </Breadcrumb.Item>
              <Breadcrumb.Item active>My Profile</Breadcrumb.Item>
            </Breadcrumb>
          </div>
        </div>

        <h3> User Details</h3>
        <Card border="light" className="bg-white shadow-sm mb-4">
          <Card.Body>
            <div className="d-flex justify-content-between">
              <h5 className="mb-4">General Information</h5>
              {!isEdit ? (
                <ButtonToolbar>
                  <Button
                    variant="primary"
                    disabled={isLoading}
                    onClick={onEditClick}
                  >
                    Edit
                  </Button>
                </ButtonToolbar>
              ) : (
                <></>
              )}
            </div>

            <Form>
              <Row className="align-items-center">
                <Col
                  lg={"auto"}
                  md={12}
                  className="d-flex flex-column align-items-center mb-3"
                >
                  <div className="">
                    <Image
                      rounded
                      src={
                        data.data.type === "User"
                          ? `${process.env.REACT_APP_USER_BACKEND}${data.data.profile_picture} `
                          : `${process.env.REACT_APP_BACKEND}${data.data.profile_picture} `
                      }
                      style={{ width: "250px", height: "250px" }}
                    />
                  </div>
                  <ProfileUpload />
                </Col>
                <Col>
                  <Row>
                    <Col xl={4} sm={6} className="mb-3">
                      <Form.Group id="firstName">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control
                          required
                          type="text"
                          placeholder="Enter your first name"
                          ref={first_name}
                          disabled={!isEdit}
                        />
                      </Form.Group>
                    </Col>

                    <Col xl={4} sm={6} className="mb-3">
                      <Form.Group id="lastName">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control
                          required
                          type="text"
                          disabled={!isEdit}
                          placeholder="Also your last name"
                          ref={last_name}
                        />
                      </Form.Group>
                    </Col>

                    <Col xl={4} sm={6} className="mb-3">
                      <Form.Group id="email">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          required
                          type="email"
                          placeholder="name@company.com"
                          ref={email}
                          disabled
                        />
                      </Form.Group>
                    </Col>

                    <Col xl={4} sm={6} className="mb-3">
                      <Form.Group id="gender">
                        <Form.Label>Gender</Form.Label>
                        <Form.Select ref={gender} disabled={!isEdit}>
                          <option value="MALE">Male</option>
                          <option value="FEMALE">Female</option>
                          <option value="OTHER">Other</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>

                    <Col xl={4} sm={6} className="mb-3">
                      <Form.Group id="birthday">
                        <Form.Label>Birthday</Form.Label>
                        <Datetime
                          timeFormat={false}
                          renderInput={(props, openCalendar) => (
                            <InputGroup>
                              <InputGroup.Text>
                                <FontAwesomeIcon icon={faCalendarAlt} />
                              </InputGroup.Text>
                              <Form.Control
                                required
                                type="text"
                                value={
                                  birthday
                                    ? moment(birthday).format("DD/MM/YYYY")
                                    : ""
                                }
                                disabled
                                placeholder="DD/MM/YYYY"
                                onFocus={openCalendar}
                                className="px-2"
                              />
                            </InputGroup>
                          )}
                        />
                      </Form.Group>
                    </Col>

                    <Col xl={4} sm={6} className="mb-3">
                      <Form.Group id="firstName">
                        <Form.Label>Registered On</Form.Label>
                        <Form.Control
                          required
                          type="text"
                          value={
                            registration
                              ? moment(registration).format(
                                  "DD/MM/YYYY hh:mm:ss"
                                )
                              : ""
                          }
                          disabled
                          placeholder="dd/mm/yyyy hh:mm AM"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Form>
          </Card.Body>
        </Card>

        <Card border="light" className="bg-white shadow-sm mb-4">
          <Card.Body>
            <h5 className="mb-4">Address</h5>
            <Form>
              <Row className="align-items-center">
                <Col xl={4} sm={6} className="mb-3">
                  <Form.Group id="firstName">
                    <Form.Label>City</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      placeholder="Enter your first name"
                      ref={city}
                      disabled={!isEdit}
                    />
                  </Form.Group>
                </Col>
                <Col xl={4} sm={6} className="mb-3">
                  <Form.Group id="firstName">
                    <Form.Label>Country</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      placeholder="Enter your first name"
                      ref={country}
                      disabled={!isEdit}
                    />
                  </Form.Group>
                </Col>
                <Col xl={4} sm={6} className="mb-3">
                  <Form.Group id="firstName">
                    <Form.Label>Pincode</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      placeholder="Enter your first name"
                      ref={pincode}
                      disabled={!isEdit}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Form>
          </Card.Body>
        </Card>

        <ChangeEmail email={data.data.email} />

        <ButtonToolbar className="justify-content-end">
          <Button
            variant="info"
            onClick={handleClick}
            disabled={isLoading}
            style={{ marginRight: "5px" }}
          >
            {profileResult.isLoading ? (
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />
            ) : (
              "Update"
            )}
          </Button>
          <Button
            variant="light"
            onClick={onBackClick}
            style={{ marginRight: "5px" }}
          >
            {profileResult.isLoading ? (
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />
            ) : (
              "Back"
            )}
          </Button>
        </ButtonToolbar>
      </>
    );
  }

  return <div>Error...</div>;
};

const ChangeEmail = (props) => {
  const email = useRef();
  const [updateEmail, { isLoading, isSuccess, isError, error }] =
    useUpdateEmailMutation();
  const history = useHistory();
  const [resetPassword, passwordResult] = useForgotPasswordMutation();
  const [isEdit, setIsEdit] = useState(false);
  useEffect(() => {
    if (email.current) {
      email.current.value = props.email;
    }
  }, [props]);

  useEffect(() => {
    if (isSuccess) {
      toastSuccess("Verification link is send to your email");
    }
  }, [isSuccess]);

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
    if (passwordResult.isSuccess) {
      toastSuccess("Reset Password Link is send to your email");
    }
  }, [passwordResult.isSuccess]);

  useEffect(() => {
    if (passwordResult.isError) {
      if (passwordResult.error.data) {
        toastError(passwordResult.error.data.message);
      } else {
        toastError(passwordResult.error.error);
      }
    }
  }, [passwordResult.isError, passwordResult.error]);

  const onUpdateClick = async () => {
    if (!isEdit) {
      return setIsEdit(true);
    }
    if (email.current.value === props.email) {
      return toastError("Email is same as previos one");
    }
    await updateEmail({ email: email.current?.value });
  };

  const onResetPasswordClick = async () => {
    resetPassword({ email: props.email });
  };

  const onUpdate2FaClick = async () => {
    history.push(Routes.update2FA.path);
  };

  return (
    <Card border="light" className="bg-white shadow-sm mb-4">
      <Card.Body>
        <h5 className="mb-4">Manage Authentication</h5>
        <Form>
          <Row className="align-items-center">
            <Col xl={4} sm={6} className="mb-3">
              <Form.Group id="firstName">
                <Form.Control
                  required
                  type="text"
                  disabled={!isEdit}
                  placeholder="Enter your email"
                  ref={email}
                />
              </Form.Group>
            </Col>
            <Col xl={4} sm={6} className="mb-3">
              <ButtonToolbar>
                <Button
                  variant="primary"
                  onClick={onUpdateClick}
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
                  ) : isEdit ? (
                    "Update Email"
                  ) : (
                    "Edit Email"
                  )}
                </Button>
              </ButtonToolbar>
            </Col>
            <Col xl={4} sm={6} className="mb-3">
              <Button onClick={onResetPasswordClick}>Reset Password</Button>
            </Col>
            <Col xl={4} sm={6} className="mb-3">
              <Button onClick={onUpdate2FaClick}>Update 2FA</Button>
            </Col>
          </Row>
        </Form>
      </Card.Body>
    </Card>
  );
};

const ProfileUpload = (props) => {
  const dispatch = useDispatch();
  const [upload, { isError, error, isLoading, isSuccess, data }] =
    useUploadImageMutation();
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
      toastSuccess(`Profile Picture uploaded`);
      dispatch(setProfilePicture(data.data));
      window.location.reload();
    }
  }, [isSuccess, data, dispatch]);

  const hiddenFileInput = React.useRef(null);
  const [file, setFile] = useState("");
  const handleClick = (event) => {
    hiddenFileInput.current.click();
  };

  const handleChange = (event) => {
    const fileUploaded = event.target.files[0];
    setFile(fileUploaded);
  };

  const handleUpload = () => {
    console.log(file);
    const formData = new FormData();
    formData.append("avatar", file, file.name);
    upload(formData);
  };

  return (
    <>
      <ButtonGroup style={{ marginRight: "5px" }}>
        <Button
          variant="info"
          size="sm"
          style={{ padding: "5px 15px" }}
          onClick={handleClick}
          disabled={isLoading}
        >
          <FontAwesomeIcon icon={faUpload} /> {file ? file.name : "Choose File"}
        </Button>

        <Button
          variant="success"
          size="sm"
          onClick={handleUpload}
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
            "Upload"
          )}
        </Button>
      </ButtonGroup>
      <input
        type="file"
        ref={hiddenFileInput}
        onChange={handleChange}
        style={{ display: "none" }}
        accept="image/*"
      />
    </>
  );
};

export default MyProfile;
