import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import counterReducer from './reducers/counterSlice'
import {Provider} from 'react-redux'
import {configureStore} from '@reduxjs/toolkit'

const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
