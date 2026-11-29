"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameDiceThrow = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameDiceThrow
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {
        return this.id()
    }
    get Loop()
    {
        return this.loop()
    }
    get ThrowList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.throwlistLength(); this.throwlist, this)
    }
    get ThrowLimit()
    {
        return this.throwlimit()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDiceGameDiceThrow(t, i)
    {
        return (i || new DiceGameDiceThrow).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    loop()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetThrowlistAt(t)
    {
        return this.throwlist(t)
    }
    throwlist(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    throwlistLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    throwlistArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    throwlimit()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DiceGameDiceThrow = DiceGameDiceThrow;
//# sourceMappingURL=DiceGameDiceThrow.js.map
