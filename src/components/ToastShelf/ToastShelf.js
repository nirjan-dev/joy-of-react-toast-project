import React from 'react';

import Toast from '../Toast';
import styles from './ToastShelf.module.css';
import { ToastContext } from '../ToastProvider';

function ToastShelf() {
  const {toastMessages, resetToasts} = React.useContext(ToastContext)

  React.useEffect(() => {
    const eventListener = window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        resetToasts();
      }
    })

    return () => {
      window.removeEventListener('keydown', eventListener);
    };
  }, [resetToasts])
  return (
    <ol className={styles.wrapper} aria-live='polite' aria-label='notifications'>
      {toastMessages.map(({message, id, variant}) => (
        <li key={id} className={styles.toastWrapper}>
          <Toast variant={variant} id={id}>
            {message}
          </Toast>
        </li>
      ))}
    </ol>
  );
}

export default ToastShelf;
