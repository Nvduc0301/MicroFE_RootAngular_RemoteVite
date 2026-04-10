import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

let root: ReactDOM.Root | null = null;

export function mount(element: HTMLElement, props: any = {}) {
  root = ReactDOM.createRoot(element);
  root.render(
    <React.StrictMode>
      <App {...props} />
    </React.StrictMode>
  );
}

export function unmount() {
  if (root) {
    root.unmount();
    root = null;
  }
}