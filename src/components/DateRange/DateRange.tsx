import React, { useState, useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import styles from './index.module.scss';
import { useReactContext } from 'provider/ReactContext';

export const Period = () => {
    const { range, setRange } = useReactContext();

    const [startDate, setStartDate] = useState<string>(range?.startDate ?? '');
    const [endDate, setEndDate] = useState<string>(range?.endDate ?? '');

    useEffect(() => {
        setRange({
            startDate,
            endDate,
        });
    }, [startDate, endDate]);

    const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value) setStartDate(value);
    };

    const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value) setEndDate(value);
    };

    return (
        <div className={styles.headerContainer}>
            <div className={styles.headerFilters}>
                <div className={styles.dateCont}>
                    <div className={styles.customDateWrapper}>
                        <input
                            type="date"
                            className={styles.input}
                            value={startDate}
                            onChange={handleStartDateChange}
                            max={endDate}
                        />
                    </div>
                    <span className={styles.divider}>-</span>
                    <div className={styles.customDateWrapper}>
                        <input
                            type="date"
                            className={styles.input}
                            value={endDate}
                            onChange={handleEndDateChange}
                            min={startDate}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
