import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  tagTypes: [
    "Category",
    "QuestionBank",
    "Question",
    "ExamCategory",
    "Exam",
    "SubscriptionCategory",
    "SubscriptionBought",
  ],
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.REACT_APP_BACKEND}/api/v1/`,
    credentials: "include",
    mode: "cors",
  }),
  endpoints: (builder) => ({}),
});
