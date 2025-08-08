import { baseApi } from '@/redux/baseApi';

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // POST - Register
    register: builder.mutation({
      query: (userInfo) => ({
        url: '/user/register',
        method: 'POST',
        data: userInfo,
      }),
    }),
    // POST - Login
    login: builder.mutation({
      query: (authInfo) => ({
        url: '/auth/login',
        method: 'POST',
        data: authInfo,
      }),
    }),
  }),
});

export const { useRegisterMutation, useLoginMutation } = authApi;
