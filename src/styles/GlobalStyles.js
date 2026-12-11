import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`

    @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap');

    * {
        margin: 0;
        padding: 0;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 16px;
        font-weight: 400;
        box-sizing: border-box;
        overflow-x:  visible;
    }

    a {
        text-decoration: none;
        color: black;
    }

    body {
        overflow-x: visible;
    }

    h1, h2 {
        font-size: 48px;
    }

    button {
        margin: 16px auto;
        font-family: 'Lora', serif;
        background-color: #6E260E;
        color: white;
        padding: 16px 64px;
        border: none;
        cursor: pointer;
    }
    
    div {
        display: block;
    }

    // verification page
    .verifyHome {
        width: 100%;
        height: 100vh;
        background: #f2f2f2;
        background: radial-gradient(circle, rgba(242, 242, 242, 1) 0%, rgba(232, 232, 232, 1) 100%);
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .verify {
        display: flex;
        flex-direction: column;
        text-align: center;
        align-items: center;
    }

    .verify > * {
        padding: 16px;
    }


`;

export default GlobalStyles;