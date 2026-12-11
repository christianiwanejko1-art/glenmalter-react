import { useState } from 'react';
import styled from 'styled-components';

function ValidateForm() {
    const [formData, setFormData] = useState({
        dd: '',
        mm: '',
        yyyy: ''
    });

    function handleChange(event) {
        const {name, value} = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const StyledInput = styled.input`
        padding: 16px 32px;
        margin: 4px;
        min-width: 75px;
        border: none;
    `

    function Input({id, name, placeholder, type, min, max}) {


        return (
            <StyledInput
                id={id}
                name={name}
                placeholder={placeholder}
                type={type}
                min={min}
                max={max}
            />
        )
    }


    


    return (
        <form>
            <Input 
                id="dd"
                name="dd"
                placeholder="DD"
                type="number"
                min={1}
                max={31}
                value={formData.dd}
                onChange={handleChange}
            />
            <Input 
                id="mm"
                name="mm"
                placeholder="MM"
                type="number"
                min={1}
                max={12}
                value={formData.mm}
                onChange={handleChange}
            />
            <Input 
                id="yyyy"
                name="yyyy"
                placeholder="YYYY"
                type="number"
                min={1900}
                max={2026}
                value={formData.dd}
                onChange={handleChange}
            />
        </form>
    )
}

export default ValidateForm;