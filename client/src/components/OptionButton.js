import React, { useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';

const OptionButton = ({ name, options, onOptionSelect}) => {
    const [selectedOption, setSelectedOption] = useState(null);

    function handleOptionSelect(option) {
        setSelectedOption(option);
        onOptionSelect(option)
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
