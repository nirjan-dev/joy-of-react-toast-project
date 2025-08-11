import React from 'react';

import Toast from '../Toast';
import styles from './ToastShelf.module.css';

function ToastShelf({toasts, handleAddToast, handleRemoveToast}) {
  return (
    <ol className={styles.wrapper}>
      {toasts.map(({message, id, variant}) => (
        <li key={id} className={styles.toastWrapper}>
          <Toast variant={variant} onCloseClick={() => handleRemoveToast(id)}>
            {message}
          </Toast>
        </li>
      ))}
    </ol>
  );
}

export default ToastShelf;
