import React, {useEffect} from 'react';
import styles from './index.module.scss';
import Dropdown from 'components/Dropdown/Dropdown';
import { useReactContext } from 'provider/ReactContext';

const Header = () => {
    const { setSelectedOption, employeesCount, mode, options } = useReactContext();

    useEffect(() => {
        setSelectedOption(prev => {
            if (prev && !options.find(opt => opt.id === prev.id)) {
                return null;
            }
            return prev;
        });
    }, [mode]);

    const handleSelect = (value: string) => {
        const selected = options.find(opt => opt.id === value);
        if (selected) {
            setSelectedOption(selected);
        }
    };

    return (
        <div className={styles.headerContainer}>
            <div className={styles.headerName}>
                <span>Майстри та Техніки ({employeesCount})</span>
            </div>
            <Dropdown options={options} onSelect={handleSelect} />
        </div>
    );
};

export default Header;
