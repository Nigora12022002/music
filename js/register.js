$btn.addEventListener("click", () => {
    console.log('ok');

    const name = $inpName.value
    const email = $inpEmail.value
    const pass = $inppass.value
    if (name === "Nigora" && email === "obidovqodirjon342@gmail.com" && pass === "20021220") {
        console.log("ok");
        setTimeout(() => {
            console.log("ro`yxatdan o`ttingiz");

        }, 3000)
    } else {
        console.log("bad");

    }
})