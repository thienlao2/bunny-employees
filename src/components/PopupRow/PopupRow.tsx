import React, { useState, useEffect } from 'react';
import styles from './index.module.scss';
import expand from '../../assets/expand.svg';

interface Props {
    title: string | string[]
    value: Record<string, string>
    onChange: (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
}

export const PopupRow: React.FC<Props> = ({ title, onChange, value }) => {
    const titles = Array.isArray(title) ? title : [title];

    const [emailError, setEmailError] = useState(false);

    useEffect(() => {
        const email = value['Email'] || '';
        const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        setEmailError(email !== '' && !isValidEmail);
    }, [value['Email']]);

    if (titles.length === 1 && titles[0] === 'Тип') {
        return (
            <div className={styles.wrapper}>
                <div className={styles.inputGroup}>
                    <span className={styles.span}>Тип</span>
                    <select
                        className={styles.select}
                        value={value['Тип'] || ''}
                        onChange={onChange('Тип')}
                    >
                        <option className={styles.option} value="Юридична особа">Юридична особа</option>
                    </select>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.wrapper}>
            {titles.map((t, index) => (
                <div key={index} className={styles.inputGroup}>
                    <span className={styles.span}>{t}</span>

                    {t === 'Коментар' ? (
                        <input
                            className={`${styles.input} ${styles.commentInput}`}
                            placeholder={`${t}...`}
                            value={value[t] || ''}
                            onChange={onChange(t)}
                        />
                    ) : (
                        <>
                            <input
                                className={`${styles.input} ${t === 'Email' && emailError ? styles.invalid : ''}`}
                                placeholder={`${t}...`}
                                value={value[t] || ''}
                                onChange={onChange(t)}
                                type={t === 'Email' ? 'email' : 'text'}
                            />
                            {t === 'Email' && emailError && (
                                <span className={styles.error}>Невірний формат email</span>
                            )}
                        </>
                    )}
                </div>
            ))}
        </div>
    );
};
