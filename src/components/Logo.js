import styled from 'styled-components';

const StyledLogo = styled.h1`
    font-family: 'Lora', serif;
    font-size: 32px;
    font-weight: 800;
    color: #6E260E;    
`

function Logo() {
    return (
        <>
        <StyledLogo>Glenmalter</StyledLogo>
        </>
    )
}

export default Logo;