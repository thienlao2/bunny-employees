/* eslint-disable consistent-return */
import ky from 'ky'

export const $request = (accessToken: string, mode: string) => {
  return ky.create({
    prefixUrl: `${mode}/api`,
    timeout: 15000,
    headers: {
      Authorization: accessToken,
    },
    hooks: {
      beforeRetry: [
        // eslint-disable-next-line consistent-return
        async ({ request, options, error, retryCount }) => {
          if (retryCount > 1) {
            return ky.stop
          }
        },
      ],
    },
  })
}
