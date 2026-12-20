function toIEEE(x) {
    if (String(x).trim() === "") {
        return { sign: "", exponent: "", mantissa: "", error: "Please type a number" };
    }
    x = Number(x);
    if (isNaN(x)) {
        return { sign: "", exponent: "", mantissa: "", error: "Please type a valid number" };
    }
    if (x === 0) {
        return { sign: "0", exponent: "00000000", mantissa: "00000000000000000000000", error: "" };
    }
    let sign = x < 0 ? "1" : "0";
    let n = Math.abs(x);
    let bin = n.toString(2);
    let parts = bin.split(".");
    let power, fraction;
    if (parts[0] !== "0") {
        power = parts[0].length - 1;
        fraction = parts[0].slice(1) + (parts[1] || "");
    } else {
        let pos = parts[1].indexOf("1");
        power = -(pos + 1);
        fraction = parts[1].slice(pos + 1);
    }
    let exponent = (power + 127).toString(2).padStart(8, "0");
    let mantissa = fraction.padEnd(23, "0").slice(0, 23);
    return { sign: sign, exponent: exponent, mantissa: mantissa, error: "", power: power, bin: bin, fraction: fraction };
}

function convertNumber() {
    let input = document.getElementById("decimalInput").value;
    let result = toIEEE(input);
    document.getElementById("errorMsg").innerText = "";

    if (result.error) {
        document.getElementById("errorMsg").innerText = result.error;
        return;
    }

    let binary = result.sign + result.exponent + result.mantissa;
    let hex = parseInt(binary, 2).toString(16).toUpperCase().padStart(8, '0');

    // 1. Top Boxes
    document.getElementById("signBits").innerHTML = `<span class="bit">${result.sign}</span>`;
    document.getElementById("exponentBits").innerHTML = `<span class="bit">${result.exponent}</span>`;
    document.getElementById("mantissaBits").innerHTML = `<span class="bit">${result.mantissa}</span>`;

    // 2. Result Boxes
    document.getElementById("binaryResult").innerText = binary;
    document.getElementById("hexResult").innerText = "0x" + hex;

    // 3. Steps
    if (Number(input) === 0) {
        document.getElementById("step1").innerText = "0 in binary is 0";
        document.getElementById("step2").innerText = "Zero is a special case, no normalization";
        document.getElementById("step3").innerText = "Exponent = 00000000 (Special Case)";
        document.getElementById("step4").innerText = binary;
    } else {
        document.getElementById("step1").innerText = `${input} in binary = ${result.bin}`;
        document.getElementById("step2").innerText = `Normalized: 1.${result.fraction} x 2^${result.power}`;
        document.getElementById("step3").innerText = `Exponent = ${result.power} + 127 (Bias) = ${result.power + 127} = ${result.exponent} in binary`;
        document.getElementById("step4").innerText = `Sign (${result.sign}) + Exponent (${result.exponent}) + Mantissa (${result.mantissa}) = ${binary}`;
    }
}
