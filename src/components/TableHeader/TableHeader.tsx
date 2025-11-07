import React, {useContext} from 'react';
import styles from './index.module.scss';
import {useReactContext} from "provider/ReactContext";

export const baseCols = [
    {
        id: '1',
        name: 'Категорія',
    },
    {
        id: '2',
        name: 'Кі-сть',
    },
    {
        id: '3',
        name: 'Майстер',
    },
]


const TableHeader = () => {
    const {columnNames} = useReactContext();
    console.log(123,columnNames);
    return (
        <div className={styles.headerContainer}>
            {baseCols.map((col, i) => {
                return (
                    <div
                        key={i}
                        className={`${styles.columnCont}`}
                    >
                        {col.name}
                    </div>
                )
            })}
            {columnNames.map((column, i) => {
                return (
                    <div
                        key={i}
                        className={`${styles.columnCont}`}
                    >
                        {column.techniqueName}
                    </div>
                )
            })}
        </div>
    );
};

export default TableHeader;