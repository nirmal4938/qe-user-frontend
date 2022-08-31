export const Routes = {
  // Subscription
  Subscription: { path: "/subscription" },
  BetaSubscription: { path: "/subscription/beta" },
  SubscriptionBought: { path: "/subscription/bought" },
  SubscriptionSuccess: { path: "/success" },
  SubscriptionCancel: { path: "/cancel" },

  // Auth
  SignIn: { path: "/signIn" },
  LogIn: { path: "/logIn" },
  Verify: { path: "/verify" },
  Activate: { path: "/activate" },
  TwoFAactivation: { path: "/activate-2fa" },
  Verify2Fa: { path: "/verify-2fa" },
  SessionActivate: { path: "/session/activate" },
  ForgotPassword: { path: "/password/forgot" },
  ResetPassword: { path: "/password/reset" },
  MyProfile: { path: "/profile/my" },
  ChangeEmail: { path: "/change/email" },
  verifyOTP: { path: "/verify/otp" },
  update2FA: { path: "/update/2fa" },

  // Exam
  ExamView: { path: "/exam" },
  ResultView: { path: "/exam/results" },
  PracticeExam: { path: "/exam/practice" },
  FinalExam: { path: "/exam/final" },
  BetaFinalExam: { path: "/exam/beta/final" },
  PreviewExam: { path: "/exam/preview" },
  ReviewResult: { path: "/exam/review" },
  BetaExamView: { path: "/exam/beta" },

  // Home
  home: { path: "/" },
  Dashboard: { path: "/" },
};
