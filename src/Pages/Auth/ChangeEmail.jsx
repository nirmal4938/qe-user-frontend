import React, { useEffect } from "react";
import { useHistory, useParams } from "react-router-dom";
import { Routes } from "../../routes";
import { useVerifyEmailMutation } from "../../services/UserApi";
import { setDocumentTitle } from "../../utils/text";
import { toastError, toastSuccess } from "../../utils/toastMessage";

const ChangeEmail = () => {
  const { userId, token } = useParams();

  const [verify, { isLoading, isError, error, isSuccess }] =
    useVerifyEmailMutation();

  const history = useHistory();
  useEffect(() => {
    verify({ tokenId: userId, code: token });
  }, [token, userId, verify]);

  useEffect(() => {
    setDocumentTitle("Change Email");
  }, []);

  useEffect(() => {
    if (isSuccess) {
      toastSuccess("Email changed,Please Login to continue");
      history.push(Routes.LogIn.path);
    }
  }, [isSuccess, history]);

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
    <div>Verifying...</div>;
  }

  return <div>ChangeEmail</div>;
};

export default ChangeEmail;
