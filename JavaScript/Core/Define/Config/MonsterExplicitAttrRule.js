"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MonsterExplicitAttrRule = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MonsterExplicitAttrRule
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
    get AttrIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.attridlistLength(); this.attridlist, this)
    }
    get RuleType()
    {
        return this.ruletype()
    }
    get Priority()
    {
        return this.priority()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMonsterExplicitAttrRule(t, i)
    {
        return (i || new MonsterExplicitAttrRule).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAttridlistAt(t)
    {
        return this.attridlist(t)
    }
    attridlist(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    attridlistLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attridlistArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    ruletype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    priority()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MonsterExplicitAttrRule = MonsterExplicitAttrRule;
//# sourceMappingURL=MonsterExplicitAttrRule.js.map
