import { Form, Button, InputGroup, Spinner } from "@themesberg/react-bootstrap";
import { useCallback, useEffect, useRef, useState } from "react";
import { useVerifyUpdatedTOTPMutation } from "../../services/UserApi";
import { toastError, toastSuccess } from "../../utils/toastMessage";
import SimpleReactValidator from "simple-react-validator";
import { useDispatch } from "react-redux";
import { useHistory } from "react-router-dom";
import { Routes } from "../../routes";
import { setDocumentTitle } from "../../utils/text";

const VerifyUpdatedTOTP = () => {
  const [TOTP, setTOTP] = useState("");
  const simpleValidator = useRef(new SimpleReactValidator());
  const [, updateState] = useState();
  const forceUpdate = useCallback(() => updateState({}), []);
  const history = useHistory();

  const dispatch = useDispatch();
  const [verify, { isSuccess, isError, error, isLoading, data }] =
    useVerifyUpdatedTOTPMutation();

  useEffect(() => {
    setDocumentTitle("Verify Updated TOTP");
  }, []);

  useEffect(() => {
    console.log(isSuccess);
    console.log(data);
    if (isSuccess) {
      console.log(data, isSuccess);
      toastSuccess("Updated");
      history.replace(Routes.MyProfile.path);
    }
  }, [isSuccess, data, dispatch, history]);

  useEffect(() => {
    if (isError) {
      if (error.data) {
        toastError(error.data.message);
      } else {
        toastError(error.error);
      }
    }
  }, [isError, error]);

  const verifyTOTP = async (e) => {
    e.preventDefault();
    if (simpleValidator.current.allValid()) {
      const data = {
        totp: TOTP,
      };
      await verify(data);
    } else {
      simpleValidator.current.showMessages();
      forceUpdate(1);
    }
  };
  return (
    <Form onSubmit={verifyTOTP}>
      <div className="mb-4 mt-3">
        <h4>Verification Code</h4>
        <InputGroup>
          <Form.Control
            required
            name="authorisation_code"
            value={TOTP}
            autoFocus={true}
            maxLength="6"
            placeholder="Enter authorisation code"
            onChange={(e) => setTOTP(e.target.value)}
            onBlur={() => {
              simpleValidator.current.showMessageFor("authorisation_code");
              forceUpdate(1);
            }}
          />
        </InputGroup>
        <span className="signup-alert-validation">
          {simpleValidator.current.message(
            "authorisation_code",
            TOTP,
            "required|integer|min:6"
          )}
        </span>
      </div>
      <Button
        variant="primary"
        type="submit"
        className="w-100"
        disabled={isLoading}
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
          "Verify"
        )}
      </Button>
    </Form>
  );
};

export default VerifyUpdatedTOTP;
