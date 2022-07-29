import { apiSlice } from "./api";
import querystring from "query-string";

export const SubscriptionApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSubscriptionList: builder.query({
      query: (object) => `/subscription?${querystring.stringify(object)}`,
    }),

    makePayment: builder.mutation({
      query: (data) => ({
        url: "/subscription/payment",
        method: "POST",
        body: data,
      }),
    }),

    checkout: builder.mutation({
      query: (data) => ({
        url: "/subscription/payment",
        method: "POST",
        body: data,
      }),
    }),

    getSubscriptionBoughtList: builder.query({
      query: (data) => "/subscription/bought",
    }),

    askReund: builder.mutation({
      query: (uuid) => ({
        url: `/subscription/refund/${uuid}`,
        method: "POST",
      }),
    }),
  }),
});

export const {
  useGetSubscriptionListQuery,
  useMakePaymentMutation,
  useCheckoutMutation,
  useGetSubscriptionBoughtListQuery,
  useAskReundMutation,
} = SubscriptionApi;
