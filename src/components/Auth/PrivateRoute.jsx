import { omit } from "lodash";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Redirect, Route, useHistory } from "react-router-dom";
import { Routes } from "../../routes";

function PrivateRoute({ children, ...rest }) {
  const user = useSelector((state) => state.user);

  const history = useHistory();

  useEffect(() => {
    const session = user?.user?.session;
    if (!session) {
      return history.replace(Routes.LogIn.path);
    }
    const { is_valid, is_success, is_active } = session;

    if (is_valid && is_success && !is_active) {
      return history.replace(Routes.SessionActivate.path);
    }
  }, [history, user]);

  const {
    is_active = false,
    is_valid = false,
    is_success = false,
  } = user?.user?.session || {};

  return (
    <Route
      {...omit(rest, "render")}
      render={() => {
        return is_active && is_success && is_valid ? (
          rest.render()
        ) : (
          <Redirect to="/login" />
        );
      }}
    />
  );
}

export default PrivateRoute;
