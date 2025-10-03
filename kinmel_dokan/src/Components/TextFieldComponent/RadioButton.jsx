import React from 'react'

const RadioButton = ({name, value, state, setState}) => {

    const handleRadioChange = (event) => {
        setState(event.target.value);
    };

    return (
        <div>
            <label>
                <input
                    type="radio"
                    name={name}
                    value={value}
                    checked={state === value}
                    onChange={handleRadioChange}
                />
              
            </label>
        </div>
    )
}

export default RadioButton