import styled from "styled-components";

// Button to confirm and continue
const ButtonConfirm = styled.button`
    background-color: #6E260E;
    color: white;
    padding: 16px 64px;
    border: none;
`

function Confirm() {
    return (
        <div>
            <ButtonConfirm>Confirm & Continue</ButtonConfirm>
        </div>
    );
}

export default Confirm;