"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RomanNumeralUtils = void 0;
const StringBuilder_1 = require("./StringBuilder");
class RomanNumeralUtils
{

    static ConvertToRoman(l)
    {

        if (!this.del(l)) return "";
        var e = RomanNumeralUtils.jz;
        e.Clear();
        let a = l;
        for (const r of RomanNumeralUtils.tVg)
        {

            var t = Math.floor(a / r.Value);
            0 < t && (e.Append(r.Symbol.repeat(t)), a -= r.Value * t)
        }
        return e.ToString()
    }
    static del(l)
    {

        return Number.isInteger(l) && 0 < l && l <= RomanNumeralUtils.iVg
    }
    static IsValidRange(l)
    {

        return this.del(l)
    }
}(exports.RomanNumeralUtils = RomanNumeralUtils).jz = new StringBuilder_1.StringBuilder;
RomanNumeralUtils.tVg = [
{

    Value: 1e3,
    Symbol: "M"
},
{

    Value: 900,
    Symbol: "CM"
},
{

    Value: 500,
    Symbol: "D"
},
{

    Value: 400,
    Symbol: "CD"
},
{

    Value: 100,
    Symbol: "C"
},
{

    Value: 90,
    Symbol: "XC"
},
{

    Value: 50,
    Symbol: "L"
},
{

    Value: 40,
    Symbol: "XL"
},
{

    Value: 10,
    Symbol: "X"
},
{

    Value: 9,
    Symbol: "IX"
},
{

    Value: 5,
    Symbol: "V"
},
{

    Value: 4,
    Symbol: "IV"
},
{

    Value: 1,
    Symbol: "I"
}];
RomanNumeralUtils.iVg = 3999;
//# sourceMappingURL=RomanNumeralUtils.js.map
