const fToC = (temp) => {
    return (Number(((5 / 9) * (temp - 32)).toFixed(2)));
}

export {fToC}