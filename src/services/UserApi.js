import { apiSlice } from "./api";

export const UserApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    user: builder.query({ query: () => "/user" }),

    signin: builder.mutation({
      query: (credentials) => ({
        url: "/user/signin",
        method: "POST",
        body: credentials,
      }),
    }),

    login: builder.mutation({
      query: (credentials) => ({
        url: "/user/login",
        method: "POST",
        body: credentials,
      }),
    }),

    resendVerificationEmail: builder.mutation({
      query: (object) => ({
        url: `/user/activate/resend`,
        method: "POST",
        body: object,
      }),
    }),

    verify: builder.mutation({
      query: (data) => ({
        url: "/user/verify",
        method: "POST",
        body: data,
      }),
    }),

    generateQR: builder.query({
      query: () => `/user/generateqr`,
    }),

    verifyTOTP: builder.mutation({
      query: (object) => ({
        url: "/user/verifyTOTP",
        method: "POST",
        body: object,
      }),
    }),
    sessionActivate: builder.mutation({
      query: () => ({
        url: "/user/session/activate",
        method: "POST",
      }),
    }),

    logoutUser: builder.mutation({
      query: () => "/user/logout",
    }),

    forgotPassword: builder.mutation({
      query: (data) => ({
        url: "/user/password/forgot",
        method: "POST",
        body: data,
      }),
    }),
    resetPassword: builder.mutation({
      query: ({ uuid, code, ...rest }) => ({
        url: `/user/password/reset/${uuid}/${code}`,
        method: "POST",
        body: rest,
      }),
    }),

    getMyProfile: builder.query({
      query: () => "/user/myprofile",
    }),

    updateProfile: builder.mutation({
      query: (data) => ({
        url: "/user/update",
        method: "POST",
        body: data,
      }),
    }),

    updateEmail: builder.mutation({
      query: (data) => ({
        url: "/user/email/change",
        method: "POST",
        body: data,
      }),
    }),

    verifyEmail: builder.mutation({
      query: ({ tokenId, code }) => ({
        url: `/user/email/verify/${tokenId}/${code}`,
        method: "POST",
      }),
    }),

    uploadImage: builder.mutation({
      query: (data) => ({
        url: "/user/profile/upload",
        method: "POST",
        body: data,
      }),
    }),

    sendOTP: builder.mutation({
      query: (data) => ({
        url: "/user/send/otp",
        method: "POST",
        body: {},
      }),
    }),

    verifyOTP: builder.mutation({
      query: (data) => ({
        url: "/user/verify/otp",
        method: "POST",
        body: data,
      }),
    }),

    updateQR: builder.query({
      query: () => `/user/update/generateqr`,
    }),

    verifyUpdatedTOTP: builder.mutation({
      query: (object) => ({
        url: "/user/verifyUpdatedTOTP",
        method: "POST",
        body: object,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useSigninMutation,
  useVerifyMutation,
  useResendVerificationEmailMutation,
  useGenerateQRQuery,
  useVerifyTOTPMutation,
  useLogoutUserMutation,
  useGetMyProfileQuery,
  useUpdateProfileMutation,
  useUpdateEmailMutation,
  useVerifyEmailMutation,
  useUploadImageMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
  useSessionActivateMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useUpdateQRQuery,
  useVerifyUpdatedTOTPMutation,
} = UserApi;
