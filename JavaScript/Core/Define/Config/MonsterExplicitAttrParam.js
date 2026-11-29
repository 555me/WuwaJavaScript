"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MonsterExplicitAttrParam = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MonsterExplicitAttrParam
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
    get IntParamList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.intparamlistLength(); this.intparamlist, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMonsterExplicitAttrParam(t, i)
    {
        return (i || new MonsterExplicitAttrParam).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetIntparamlistAt(t)
    {
        return this.intparamlist(t)
    }
    intparamlist(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    intparamlistLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    intparamlistArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MonsterExplicitAttrParam = MonsterExplicitAttrParam;
//# sourceMappingURL=MonsterExplicitAttrParam.js.map
