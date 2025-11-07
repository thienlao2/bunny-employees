import React, { useEffect, useState } from 'react';
import styles from './index.module.scss';
import Expand from '../../assets/expand.svg';
import { DropdownOption } from "types/index";
import { useReactContext } from "provider/ReactContext";

type DropdownProps = {
    options: DropdownOption[];
    onSelect: (value: string) => void;
};

const Dropdown: React.FC<DropdownProps> = ({ options, onSelect }) => {
    const { selectedOption, setSelectedOption, location } = useReactContext();
    const [isOpen, setOpen] = useState(false);

    const handleSelect = (option: DropdownOption) => {
        setSelectedOption(option);
        onSelect(option.id);
        setOpen(false);
    };

    return (
        <div className={styles.dropdown}>
            <div className={styles.selected} onClick={() => setOpen(!isOpen)}>
                {selectedOption?.name}
                <span className={styles.arrow}>
                    <img src={Expand} alt="expand" />
                </span>
            </div>
            {isOpen && (
                <div className={styles.options}>
                    {options.map((opt) => (
                        <div
                            key={opt.id}
                            className={styles.option}
                            onClick={() => handleSelect(opt)}
                        >
                            {opt.name}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dropdown;
