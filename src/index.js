import React from 'react';
import { createRoot } from 'react-dom/client'; // Коректний імпорт
import { Provider } from 'react-redux';
import store from './redux/store';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import './styles/SlotMaster.scss';
import reportWebVitals from './reportWebVitals';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <Provider store={store}>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </Provider>
);

reportWebVitals((metric) => console.log(metric));