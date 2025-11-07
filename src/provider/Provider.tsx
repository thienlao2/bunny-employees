/* eslint-disable consistent-return */
/* eslint-disable react/jsx-no-constructed-context-values */
import { ReactNode, createContext } from 'react'
import { ReactContextProvider, BubbleStateManager } from 'provider'
import { ConfigProvider } from 'antd'
import { ThemeConfig } from 'theme/createTheme'

export const BubbleContext = createContext({} as BubbleStateManager)

export const Providers = <T,>({
  children,
  stateManager,
}: {
  children: ReactNode
  stateManager: BubbleStateManager<T>
}) => {
  return (
    <ConfigProvider theme={ThemeConfig}>
      <BubbleContext.Provider value={stateManager}>
        <ReactContextProvider>{children}</ReactContextProvider>
      </BubbleContext.Provider>
    </ConfigProvider>
  )
}
