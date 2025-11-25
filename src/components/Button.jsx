
function Button({text, disabled}) {



    function print() {
        console.log(text);
    }

    return (
        <button onClick={print} disabled={disabled} >{text} </button>
    );
}

export default Button;
