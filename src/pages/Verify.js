import styled from "styled-components";
import Confirm from "../components/Confirm";
import Logo from "../components/Logo";
import ValidateForm from "../components/ValidateForm";

const StyledH2 = styled.h2`
    font-size: 24px;
`

function Verify() {
    return (
        <div className="verifyHome">
            <div className="verify">
                <Logo />
                <StyledH2>Please enter your date of birth.</StyledH2>
                <ValidateForm />
                <Confirm />
                <styledP>By continuing, you agree to our Terms of Service and Privacy Policy.</styledP>
            </div>
        </div>
    )
}

export default Verify;