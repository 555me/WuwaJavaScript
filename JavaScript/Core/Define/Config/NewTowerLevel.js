"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewTowerLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class NewTowerLevel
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
    get Param()
    {
        return this.param()
    }
    get InstId()
    {
        return this.instid()
    }
    get Cond()
    {
        return this.cond()
    }
    get MaxLoopCount()
    {
        return this.maxloopcount()
    }
    get TeamLimit()
    {
        return this.teamlimit()
    }
    get Diff()
    {
        return this.diff()
    }
    get NewTowerBuffs()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.newtowerbuffsLength(); this.newtowerbuffs, this)
    }
    get NewTowerBuffCount()
    {
        return this.newtowerbuffcount()
    }
    get SpecialBuffs()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.specialbuffsLength(); this.specialbuffs, this)
    }
    get SpecialBuffCount()
    {
        return this.specialbuffcount()
    }
    get ScoreLevelRule()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.scorelevelruleLength(); this.scorelevelruleKey; this.scorelevelruleValue, this)
    }
    scorelevelruleKey(t)
    {
        return this.scorelevelrule(t)?.key()
    }
    scorelevelruleValue(t)
    {
        return this.scorelevelrule(t)?.value()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsNewTowerLevel(t, s)
    {
        return (s || new NewTowerLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    param()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cond()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxloopcount()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    teamlimit()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    diff()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetNewtowerbuffsAt(t)
    {
        return this.newtowerbuffs(t)
    }
    newtowerbuffs(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    newtowerbuffsLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    newtowerbuffsArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    newtowerbuffcount()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetSpecialbuffsAt(t)
    {
        return this.specialbuffs(t)
    }
    specialbuffs(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    specialbuffsLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    specialbuffsArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    specialbuffcount()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetScorelevelruleAt(t, s)
    {
        return this.scorelevelrule(t)
    }
    scorelevelrule(t, s)
    {
        var e = this.J7.__offset(this.z7, 26);
        return e ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    scorelevelruleLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.NewTowerLevel = NewTowerLevel;
//# sourceMappingURL=NewTowerLevel.js.map
