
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
    return { sign: sign, exponent: exponent, mantissa: mantissa, error: "" };
}

function splitFields(bits) {
  return {
    sign: bits.slice(0, 1),
    exponent: bits.slice(1, 9),
    mantissa: bits.slice(9, 32)
  };
}
