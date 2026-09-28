"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomRecommend = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhantomRecommend
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get RoleId()
    {
        return this.roleid()
    }
    get PhantomPlanParamId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.phantomplanparamidLength(); this.phantomplanparamid, this)
    }
    get RecommendFetterGroups()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendfettergroupsLength(); this.recommendfettergroups, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPhantomRecommend(t, s)
    {
        return (s || new PhantomRecommend).__init(t.readInt32(t.position()) + t.position(), t)
    }
    roleid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPhantomplanparamidAt(t)
    {
        return this.phantomplanparamid(t)
    }
    phantomplanparamid(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    phantomplanparamidLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    phantomplanparamidArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecommendfettergroupsAt(t)
    {
        return this.recommendfettergroups(t)
    }
    recommendfettergroups(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    recommendfettergroupsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendfettergroupsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.PhantomRecommend = PhantomRecommend;
//# sourceMappingURL=PhantomRecommend.js.map
