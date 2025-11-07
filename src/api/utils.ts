class MyError extends Error {
  code: number

  constructor(message: string, code: number) {
    super(message)
    this.code = code
  }
}

export const CustomError = async (error: any) => {
  const myError = new MyError('На жаль щось пішло не так', 0)

  if (error?.name === 'HTTPError') {
    const { status } = await error.response

    if (status === 401) {
      myError.code = status
      return myError
    }
    const { message, title, detail } = await error.response.json()

    myError.message = message || detail || title || 'На жаль щось пішло не так'
    myError.code = status
    return myError
  }
  return myError
}
CustomError.prototype = Object.create(Error.prototype)
