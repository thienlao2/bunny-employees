// eslint-disable-next-line import/no-extraneous-dependencies
import ReactDOM from 'react-dom/client'
import { Providers, BubbleStateManager } from 'provider'
import { App } from './App'
import './index.scss'

const mode = import.meta.env.VITE_MODE

const initState = {
  apiKey: mode === 'develop' ? 'Bearer eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJzdXNlciIsImlhdCI6MTc1NDQwMDI3MywidXNlclR5cGUiOiJFTVBMT1lFRSIsImVudmlyb25tZW50IjoidXN1YWwiLCJleHAiOjE3NTUyNjQyNzN9.2DPSZTinDVqvOc98qjPmlEZFfuzEDHtVyVK30Aep8UxnVR3FQaz2t1vDzj4ozhP8eYdNe_ymIXURh36hRnAvIQ' : null,
  mode: mode === 'develop' ? 'https://api-dev.bunny.ua' : null,
    location: mode === 'develop' ? "da995f8e-dd08-4a27-9b0e-f000ebd9e936" : null
}
export type ComponentStateType = typeof initState

declare global {
  interface Window {
    initPlugin: (id: string) => BubbleStateManager
  }
}
const stateManager = new BubbleStateManager(initState)

  window.initPlugin = (id: string) => {
    const root = ReactDOM.createRoot(document.getElementById(id) as HTMLElement)
    root.render(
          <Providers stateManager={stateManager}>
            <App />
          </Providers>,
    )
    return stateManager
  }


if (mode === 'develop') {
  ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
        <Providers stateManager={stateManager}>
          <App />
        </Providers>,
  )
}
