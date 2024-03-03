import React, { useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';

const OptionButton = ({ name, options }) => {
    const [selectedOption, setSelectedOption] = useState(null);

    const handleOptionSelect = (option) => {
        setSelectedOption(option);
    };

    return (
        <Dropdown onSelect={handleOptionSelect}>
            <Dropdown.Toggle variant="success">
                {selectedOption ? selectedOption : name}
            </Dropdown.Toggle>
            <Dropdown.Menu>
                {options.map(option => (
                    <Dropdown.Item key={option} eventKey={option}>{option}</Dropdown.Item>
                ))}
            </Dropdown.Menu>
        </Dropdown>
    );
};

export default OptionButton;
