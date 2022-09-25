import React, { useEffect, useState } from "react";

// core styles
import "./scss/volt.scss";

// vendor styles
import "react-datetime/css/react-datetime.css";
import "react-datetime/css/react-datetime.css";
import { Route, Switch, Redirect } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Subscription from "./Pages/Subscription/Index";
import SubscriptionBought from "./Pages/Subscription/Bought";
import ResultView from "./Pages/Exam/Results";
import ExamView from "./Pages/Exam/View";
import PracticeExam from "./Pages/Exam/PracticeExam";
import FinalExam from "./Pages/Exam/FinalExam";
import Review from "./Pages/Exam/Review";

import Login from "./Pages/Auth/Login";
import SignIn from "./Pages/Auth/Signin";
import AccountVerify from "./Pages/Auth/AccountVerify";
import Activate from "./Pages/Auth/Activate";
import TwoFaActivation from "./Pages/Auth/2FAactivation";
import Verify2FA from "./Pages/Auth/Verify2FA";
import SessionActivate from "./Pages/Auth/SessionActivate";
import PrivateRoute from "./components/Auth/PrivateRoute";
import ForgotPassword from "./Pages/Auth/ForgotPassword";
import ResetPassword from "./Pages/Auth/ResetPassword";
import MyProfile from "./Pages/Auth/Profile";
import ChangeEmail from "./Pages/Auth/ChangeEmail";
import VerifyOTP from "./Pages/Auth/VerifyOTP";

import { Routes } from "./routes";
import Success from "./Pages/Subscription/Success";
import Cancel from "./Pages/Subscription/Cancel";
import Update2FA from "./Pages/Auth/Update2FA";
import ReviewResults from "./Pages/Exam/ReviewResults";
import BetaSubscription from "./Pages/Subscription/BetaSubscription";
import BetaExams from "./Pages/Exam/BetaExamView";
import BetaFinalExam from "./Pages/Exam/BetaFinalExam";
import Exam from "./Pages/Exam/Exam";
import HomePage from "./Pages/website/HomePage";
import MainLayout from './components/website/MainLayout';
// import Login from "./components/Auth/Login";
// import SignIn from "./components/Auth/Signin";
// import Activate from "./components/Auth/Activate";
// import Add from "./Pages/Questionbank/Add";

const RouteWithLoader = ({ component: Component, ...rest }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Route
      {...rest}
      render={(props) => (
        <>
          {" "}
          <Preloader show={loaded ? false : true} /> <Component {...props} />{" "}
        </>
      )}
    />
  );
};

const RouteWithNavbarLoader = ({ component: Component, ...rest }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Route
      {...rest}
      render={(props) => (
        <>
          <Preloader show={loaded ? false : true} />
          <Navbar />
          <Component {...props} />
        </>
      )}
    />
  );
};

const RouteWithSidebar = ({ component: Component, ...rest }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const localStorageIsSettingsVisible = () => {
    return localStorage.getItem("settingsVisible") === "false" ? false : true;
  };

  const [showSettings, setShowSettings] = useState(
    localStorageIsSettingsVisible
  );

  const toggleSettings = () => {
    setShowSettings(!showSettings);
    localStorage.setItem("settingsVisible", !showSettings);
  };

  return (
    <PrivateRoute
      {...rest}
      render={(props) => (
        <>
          <Preloader show={loaded ? false : true} />
          <Sidebar />

          <main className="content">
            <Navbar />
            <div style={{ minHeight: "85vh" }}>
              <Component {...props} />
            </div>
            <Footer
              toggleSettings={toggleSettings}
              showSettings={showSettings}
            />
          </main>
        </>
      )}
    />
  );
};

function App() {
  return (
    <Switch>
      {/* <Login /> */}
      
      <Redirect exact from="/" to={Routes.SubscriptionBought.path} />
      <RouteWithLoader exact path={Routes.SignIn.path} component={SignIn} />
      <RouteWithLoader exact path={Routes.LogIn.path} component={Login} />
      <RouteWithLoader
        exact
        path={Routes.ForgotPassword.path}
        component={ForgotPassword}
      />
      <RouteWithLoader
        exact
        path={`${Routes.ResetPassword.path}/:userId/:token`}
        component={ResetPassword}
      />
      <RouteWithLoader
        exact
        path={`${Routes.Verify.path}/:userId/:token`}
        component={AccountVerify}
      />
      <RouteWithLoader
        exact
        path={`${Routes.Activate.path}`}
        component={Activate}
      />
      <RouteWithLoader
        exact
        path={Routes.TwoFAactivation.path}
        component={TwoFaActivation}
      />{" "}
      <RouteWithLoader
        exact
        path={Routes.Verify2Fa.path}
        component={Verify2FA}
      />
      <RouteWithLoader
        exact
        path={Routes.SessionActivate.path}
        component={SessionActivate}
      />
      <RouteWithLoader
        exact
        path={`${Routes.ChangeEmail.path}/:userId/:token`}
        component={ChangeEmail}
      />
      <RouteWithLoader
        exact
        path={`${Routes.verifyOTP.path}`}
        component={VerifyOTP}
      />
      <RouteWithSidebar
        exact
        path={`${Routes.Dashboard.path}`}
        component={Activate}
      />
      <RouteWithSidebar
        exact
        path={Routes.update2FA.path}
        component={Update2FA}
      />
      <RouteWithSidebar
        exact
        path={Routes.MyProfile.path}
        component={MyProfile}
      />
      <RouteWithSidebar
        exact
        path={Routes.Subscription.path}
        component={Subscription}
      />
      <RouteWithSidebar
        exact
        path={Routes.SubscriptionSuccess.path}
        component={Success}
      />
      <RouteWithSidebar
        exact
        path={Routes.SubscriptionCancel.path}
        component={Cancel}
      />
      <RouteWithSidebar
        exact
        path={Routes.SubscriptionBought.path}
        component={SubscriptionBought}
      />{" "}
      <RouteWithSidebar
        exact
        path={Routes.BetaSubscription.path}
        component={BetaSubscription}
      />
      <RouteWithSidebar
        exact
        path={`${Routes.PracticeExam.path}/:uuid`}
        component={PracticeExam}
      />
      <RouteWithSidebar
        exact
        path={`${Routes.ResultView.path}/:uuid`}
        component={ResultView}
      />
      <RouteWithSidebar
        exact
        path={`${Routes.FinalExam.path}/:uuid`}
        component={FinalExam}
      />
      <RouteWithSidebar
        exact
        path={`${Routes.PreviewExam.path}/:uuid`}
        component={Review}
      />
      <RouteWithSidebar
        exact
        path={`${Routes.ExamView.path}/:uuid`}
        component={ExamView}
      />
      <RouteWithSidebar
        exact
        path={`${Routes.PreviewExam.path}/:uuid`}
        component={ExamView}
      />
      <RouteWithSidebar
        exact
        path={`${Routes.ReviewResult.path}/:uuid`}
        component={ReviewResults}
      />
      <RouteWithNavbarLoader
        exact
        path={Routes.BetaFinalExam.path}
        component={Exam}
      />
      <RouteWithSidebar
        exact
        path={`${Routes.BetaExamView.path}/:uuid`}
        component={BetaExams}
      />
      <Route>
        <MainLayout>
          <Switch>
            <Route path='/home' component={HomePage} />
          </Switch>
        </MainLayout>
      </Route>
    </Switch>
  );
}

export default App;
