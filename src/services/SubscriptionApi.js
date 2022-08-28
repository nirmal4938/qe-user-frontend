import { apiSlice } from "./api";
import querystring from "query-string";

export const SubscriptionApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSubscriptionList: builder.query({
      query: (object) => `/subscription?${querystring.stringify(object)}`,
    }),

    getBetaSubscriptionList: builder.query({
      query: (object) => `/subscription/beta?${querystring.stringify(object)}`,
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
      providesTags: ["SubscriptionBought"],
    }),

    askReund: builder.mutation({
      query: (uuid) => ({
        url: `/subscription/refund/${uuid}`,
        method: "POST",
      }),
    }),

    cancelAutoRenewal: builder.mutation({
      query: (uuid) => ({
        url: `/subscription/cancel_auto_renewal/${uuid}`,
        method: "POST",
      }),
      invalidatesTags: ["SubscriptionBought"],
    }),
  }),
});

export const {
  useGetSubscriptionListQuery,
  useGetBetaSubscriptionListQuery,
  useMakePaymentMutation,
  useCheckoutMutation,
  useGetSubscriptionBoughtListQuery,
  useAskReundMutation,
  useCancelAutoRenewalMutation,
} = SubscriptionApi;
