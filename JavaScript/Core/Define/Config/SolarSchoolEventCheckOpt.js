"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolEventCheckOpt = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolEventCheckOpt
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
    get GroupId()
    {
        return this.groupid()
    }
    get DescKey()
    {
        return this.desckey()
    }
    get AttrRequire()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.attrrequireLength(); this.attrrequire, this)
    }
    get FocusAttr()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.focusattrLength(); this.focusattr, this)
    }
    get LowSuccessRate()
    {
        return this.lowsuccessrate()
    }
    get SuccessDescKey()
    {
        return this.successdesckey()
    }
    get FailDescKey()
    {
        return this.faildesckey()
    }
    get RewardSuccess()
    {
        return this.rewardsuccess()
    }
    get RewardFail()
    {
        return this.rewardfail()
    }
    get SuccessActionList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.successactionlistLength(); this.successactionlist, this)
    }
    get FailActionList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.failactionlistLength(); this.failactionlist, this)
    }
    get AddScore()
    {
        return this.addscore()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSolarSchoolEventCheckOpt(t, s)
    {
        return (s || new SolarSchoolEventCheckOpt).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desckey(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetAttrrequireAt(t)
    {
        return this.attrrequire(t)
    }
    attrrequire(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    attrrequireLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attrrequireArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetFocusattrAt(t)
    {
        return this.focusattr(t)
    }
    focusattr(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    focusattrLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    focusattrArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    lowsuccessrate()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 3e3
    }
    successdesckey(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    faildesckey(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    rewardsuccess()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardfail()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSuccessactionlistAt(t)
    {
        return this.successactionlist(t)
    }
    successactionlist(t)
    {
        var s = this.J7.__offset(this.z7, 24);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    successactionlistLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    successactionlistArray()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetFailactionlistAt(t)
    {
        return this.failactionlist(t)
    }
    failactionlist(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    failactionlistLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    failactionlistArray()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    addscore()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SolarSchoolEventCheckOpt = SolarSchoolEventCheckOpt;
//# sourceMappingURL=SolarSchoolEventCheckOpt.js.map
