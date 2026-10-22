"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TetrisSetting = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TetrisSetting
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Key()
    {
        return this.key()
    }
    get BasicScore()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.basicscoreLength(); this.basicscore, this)
    }
    get ComboAddation()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.comboaddationLength(); this.comboaddation, this)
    }
    get AllClear()
    {
        return this.allclear()
    }
    get BombScore()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.bombscoreLength(); this.bombscore, this)
    }
    get RotationLength()
    {
        return this.rotationlength()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTetrisSetting(t, s)
    {
        return (s || new TetrisSetting).__init(t.readInt32(t.position()) + t.position(), t)
    }
    key(t)
    {
        var s = this.J7.__offset(this.z7, 4);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetBasicscoreAt(t)
    {
        return this.basicscore(t)
    }
    basicscore(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    basicscoreLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    basicscoreArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetComboaddationAt(t)
    {
        return this.comboaddation(t)
    }
    comboaddation(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    comboaddationLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    comboaddationArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    allclear()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBombscoreAt(t)
    {
        return this.bombscore(t)
    }
    bombscore(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    bombscoreLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bombscoreArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    rotationlength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
}
exports.TetrisSetting = TetrisSetting;
//# sourceMappingURL=TetrisSetting.js.map
