import { apiSlice } from "./api";
import querystring from "query-string";

export const ExamApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getExamList: builder.query({
      query: (uuid) => `/exam/${uuid}`,
    }),

    getBetaExamList: builder.query({
      query: (uuid) => `/exam/beta/${uuid}`,
    }),

    getQuestionBank: builder.query({
      query: (body) => ({
        url: `/exam/questionBank/practice/${
          body.exam_id
        }?${querystring.stringify({
          numberofQuestion: body.numberofQuestion,
          user_subscription_id: body.uuid,
        })}`,
        method: "GET",
      }),
    }),

    getFinalExam: builder.query({
      query: ({ uuid, exam_id }) => ({
        url: `/exam/questionBank/final/${exam_id}?user_subscription_id=${uuid}`,
        method: "GET",
      }),
    }),

    getBetaFinalExam: builder.query({
      query: ({ uuid, exam_id }) => ({
        url: `/exam/questionBank/beta/final/${exam_id}`,
        method: "GET",
      }),
    }),

    answerQuestion: builder.mutation({
      query: (body) => ({
        url: `/exam/answer`,
        method: "POST",
        body,
      }),
    }),

    getExamResult: builder.query({
      query: (uuid) => ({
        url: `/exam/analysis/${uuid}`,
        method: "GET",
      }),
    }),

    getResultList: builder.query({
      query: (uuid) => ({
        url: `/exam/results/${uuid}`,
      }),
    }),

    reviewExam: builder.query({
      query: (uuid) => ({
        url: `/exam/review/${uuid}`,
      }),
    }),

    giveFeedback: builder.mutation({
      query: ({ uuid, feedback }) => ({
        url: `/exam/question/feedback/${uuid}`,
        method: "POST",
        body: { feedback },
      }),
    }),

    submitExam: builder.mutation({
      query: (uuid) => ({
        url: `/exam/submit/${uuid}`,
        method: "POST",
      }),
    }),
  }),
});

export const {
  useGetExamListQuery,
  useGetBetaExamListQuery,
  useGetQuestionBankQuery,
  useAnswerQuestionMutation,
  useGetFinalExamQuery,
  useGetBetaFinalExamQuery,
  useGetExamResultQuery,
  useGetResultListQuery,
  useReviewExamQuery,
  useGiveFeedbackMutation,
  useSubmitExamMutation,
} = ExamApi;
