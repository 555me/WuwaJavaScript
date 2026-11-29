"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameDiceGrab = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameDiceGrab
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
    get Grab()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.grabLength(); this.grab, this)
    }
    get Decision()
    {
        return this.decision()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDiceGameDiceGrab(t, i)
    {
        return (i || new DiceGameDiceGrab).__init(t.readInt32(t.position()) + t.position(), t)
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
    GetGrabAt(t)
    {
        return this.grab(t)
    }
    grab(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    grabLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    grabArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    decision()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DiceGameDiceGrab = DiceGameDiceGrab;
//# sourceMappingURL=DiceGameDiceGrab.js.map
