export const Routes = {
  // Subscription
  Subscription: { path: "/subscription" },
  SubscriptionBought: { path: "/subscription/bought" },
  SubscriptionSuccess: { path: "/success" },
  SubscriptionCancel: { path: "/cancel" },

  // Auth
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
  PreviewExam: { path: "/exam/preview" },
  ReviewResult: { path: "/exam/review" },

  // Home
  home: { path: "/" },

  // pages
  Presentation: { path: "/" },
  DashboardOverview: { path: "/dashboard/overview" },
  Transactions: { path: "/transactions" },
  Settings: { path: "/settings" },
  Upgrade: { path: "/upgrade" },
  BootstrapTables: { path: "/tables/bootstrap-tables" },
  Billing: { path: "/examples/billing" },
  Invoice: { path: "/examples/invoice" },
  Signin: { path: "/examples/sign-in" },
  Signup: { path: "/examples/sign-up" },
  ForgotPassword: { path: "/examples/forgot-password" },
  ResetPassword: { path: "/examples/reset-password" },
  Lock: { path: "/examples/lock" },
  NotFound: { path: "/examples/404" },
  ServerError: { path: "/examples/500" },

  // docs
  DocsOverview: { path: "/documentation/overview" },
  DocsDownload: { path: "/documentation/download" },
  DocsQuickStart: { path: "/documentation/quick-start" },
  DocsLicense: { path: "/documentation/license" },
  DocsFolderStructure: { path: "/documentation/folder-structure" },
  DocsBuild: { path: "/documentation/build-tools" },
  DocsChangelog: { path: "/documentation/changelog" },

  // components
  Accordions: { path: "/components/accordions" },
  Alerts: { path: "/components/alerts" },
  Badges: { path: "/components/badges" },
  Widgets: { path: "/widgets" },
  Breadcrumbs: { path: "/components/breadcrumbs" },
  Buttons: { path: "/components/buttons" },
  Forms: { path: "/components/forms" },
  Modals: { path: "/components/modals" },
  Navs: { path: "/components/navs" },
  Navbars: { path: "/components/navbars" },
  Pagination: { path: "/components/pagination" },
  Popovers: { path: "/components/popovers" },
  Progress: { path: "/components/progress" },
  Tables: { path: "/components/tables" },
  Tabs: { path: "/components/tabs" },
  Tooltips: { path: "/components/tooltips" },
  Toasts: { path: "/components/toasts" },
  WidgetsComponent: { path: "/components/widgets" },
};
