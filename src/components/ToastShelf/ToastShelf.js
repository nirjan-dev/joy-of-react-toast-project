import React from 'react';

import Toast from '../Toast';
import styles from './ToastShelf.module.css';
import { ToastContext } from '../ToastProvider';
import { useKeydown } from '../../hooks/use-keydown';

function ToastShelf() {
  const {toastMessages, resetToasts} = React.useContext(ToastContext)

  const handleEscpe = React.useCallback(() => {
    resetToasts()
  }, [resetToasts])

    useKeydown('Escape', handleEscpe);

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
