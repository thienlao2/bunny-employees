import React, { FC, useEffect } from 'react'
import { Spin, message } from 'antd'
import { useReactContext } from 'provider'
import InvoiceTable from 'components/Table/Table'
import Header from "components/header/Header"

export const App: FC = () => {
  const { isLoading, error, } = useReactContext()
  const [messageApi, contextHolder] = message.useMessage()

  useEffect(() => {
    if (error) {
      messageApi.open({
        type: 'error',
        content: error.message || 'На жаль сталась помилка',
      })
    }
  }, [messageApi, error])

  return (
      <>
        {contextHolder}
          {!error && <Header/>}
          {!error && <InvoiceTable/>}
      </>

  )
}
