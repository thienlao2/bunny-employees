import React, { FC, ReactNode, useEffect } from 'react'
import styles from './index.module.scss'

interface PopupProps {
    isOpen: boolean
    onClose: () => void
    isCancelDisabled?: boolean;
    children: ReactNode
    header: string
    buttonText: string
    closeOnOverlayClick?: boolean
    isFormValid: boolean
    onCancel: () => void
    formData: Record<string, string>
    onSubmit: () => Promise<void>
}

export const Popup: FC<PopupProps> = ({
                                   isOpen,
                                   onClose,
                                   children,
    onSubmit,
    onCancel,
    formData,
    isFormValid,
    buttonText,
    header,
    isCancelDisabled,
                                   closeOnOverlayClick = true,
                               }) => {
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }

        if (isOpen) {
            document.addEventListener('keydown', handleEsc)
        }

        return () => {
            document.removeEventListener('keydown', handleEsc)
        }
    }, [isOpen, onClose])

    useEffect(() => {
        console.log('isFormValid',isFormValid)
    }, [isFormValid]);

    if (!isOpen) return null

    return (
        <div className={styles.overlay} onClick={closeOnOverlayClick ? onClose : undefined}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                {children}
                <div className={styles.buttonCont}>
                    <button
                        disabled={isCancelDisabled}
                        onClick={() => {
                            console.log('click')
                            onCancel();
                        }}
                        className={`${styles.cancelButton} ${isCancelDisabled ? styles.disabled : ''}`}
                    >Видалити
                    </button>
                    <button
                        className={`${styles.addButton} ${!isFormValid ? styles.disabled : ''}`}
                        disabled={!isFormValid}
                        onClick={() => {
                            if (isFormValid) {
                                onSubmit()
                                onClose()
                            } ;
                        }}
                    >
                        {buttonText}
                    </button>

                </div>
            </div>
        </div>
    )
}

