import React from 'react';

import Button from '../Button';

import styles from './ToastPlayground.module.css';
import ToastShelf from '../ToastShelf';

const VARIANT_OPTIONS = ['notice', 'warning', 'success', 'error'];

function ToastPlayground() {
  const [message, setMessage] = React.useState('')
  const [toastMessages, setToastMessages] = React.useState([])
  const [selectedVariant, setSelectedVariant] = React.useState(VARIANT_OPTIONS[0])

  function addNewToast(toast){
    const newToastWithId = {
      ...toast,
      id: crypto.randomUUID()
    }
    setToastMessages([...toastMessages, newToastWithId])
  }

  function removeToast(id){
    const updatedToastMessages = toastMessages.filter(toast => toast.id !== id)
    setToastMessages(updatedToastMessages)
  }

  function handleSubmit(e) {
    e.preventDefault()
    addNewToast({ message, variant: selectedVariant })
    setMessage('')
    setSelectedVariant(VARIANT_OPTIONS[0])
  }

  return (
    <div className={styles.wrapper}>
      <header>
        <img alt="Cute toast mascot" src="/toast.png" />
        <h1>Toast Playground</h1>
      </header>




      <ToastShelf toasts={toastMessages} handleAddToast={addNewToast} handleRemoveToast={removeToast} />

      <form className={styles.controlsWrapper} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <label
            htmlFor="message"
            className={styles.label}
            style={{ alignSelf: 'baseline' }}
          >
            Message
          </label>
          <div className={styles.inputWrapper}>
            <textarea id="message" className={styles.messageInput} value={message} onChange={e => setMessage(e.target.value)} />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.label}>Variant</div>
          <div
            className={`${styles.inputWrapper} ${styles.radioWrapper}`}
          >
            {VARIANT_OPTIONS.map(variant => (

              <label htmlFor={`variant-${variant}`} key={variant}>
                <input
                  id={`variant-${variant}`}
                  type="radio"
                  name="variant"
                  value={variant}
                  checked={selectedVariant === variant}
                  onChange={e => setSelectedVariant(e.target.value)}
                />
                {variant}
              </label>

            ))}
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.label} />
          <div
            className={`${styles.inputWrapper} ${styles.radioWrapper}`}
          >
            <Button>Pop Toast!</Button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ToastPlayground;
