import { apiSlice } from "./api";
import querystring from "query-string";

export const SubscriptionApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        getAllSubscriptionList: builder.query({
            query: () => ({
                url: `/subscription/list`,
                method: "GET",
            }),
        }),

        getSubscriptionList: builder.query({
            query: (object) => `/subscription?${querystring.stringify(object)}`,
        }),

        getSubscriptionPrice: builder.query({
            query: ({ uuid, type }) => ({
                url: `/subscription/price?${querystring.stringify({ uuid, type })}`,
                method: "GET",
            }),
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
    useGetAllSubscriptionListQuery,
    useGetSubscriptionListQuery,
    useLazyGetSubscriptionPriceQuery,
    useGetBetaSubscriptionListQuery,
    useMakePaymentMutation,
    useCheckoutMutation,
    useGetSubscriptionBoughtListQuery,
    useAskReundMutation,
    useCancelAutoRenewalMutation,
} = SubscriptionApi;