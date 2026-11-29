"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrialMecha = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class TrialMecha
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
    get ModelId()
    {
        return this.modelid()
    }
    get BindToTrialRole()
    {
        return this.bindtotrialrole()
    }
    get Buffs()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.buffsLength(); this.buffs, this)
    }
    get Level()
    {
        return this.level()
    }
    get SkillLevels()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.skilllevelsLength(); this.skilllevelsKey; this.skilllevelsValue, this)
    }
    skilllevelsKey(t)
    {
        return this.skilllevels(t)?.key()
    }
    skilllevelsValue(t)
    {
        return this.skilllevels(t)?.value()
    }
    get UsePlayerDiy()
    {
        return this.useplayerdiy()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTrialMecha(t, s)
    {
        return (s || new TrialMecha).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    modelid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bindtotrialrole()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBuffsAt(t)
    {
        return this.buffs(t)
    }
    buffs(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readFloat64(this.J7.__vector(this.z7 + s) + 8 * t) : 0
    }
    buffsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    buffsArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    level()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSkilllevelsAt(t, s)
    {
        return this.skilllevels(t)
    }
    skilllevels(t, s)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    skilllevelsLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    useplayerdiy()
    {
        var t = this.J7.__offset(this.z7, 16);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.TrialMecha = TrialMecha;
//# sourceMappingURL=TrialMecha.js.map
