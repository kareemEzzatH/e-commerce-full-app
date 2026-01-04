
import { createRoot } from 'react-dom/client'

import { Provider } from 'react-redux'
import './index.css'
import { persistor, store } from './store'
import AppRouter from '@routes/AppRouter'
import "@services/axioc-globel"
import { PersistGate } from 'redux-persist/integration/react'


createRoot(document.getElementById('root')!).render(
<Provider store={store}>
    <PersistGate persistor={persistor}>
        <AppRouter/>
    </PersistGate>

    </Provider>

)
