"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleTowerStage = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class RoleTowerStage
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
    get Stage()
    {
        return this.stage()
    }
    get LevelPlayId()
    {
        return this.levelplayid()
    }
    get RoleTowerStageName()
    {
        return this.roletowerstagename()
    }
    get RoleTowerStageIcon()
    {
        return this.roletowerstageicon()
    }
    get RoleTowerStageIconBg()
    {
        return this.roletowerstageiconbg()
    }
    get RoleTowerStageDesc()
    {
        return this.roletowerstagedesc()
    }
    get RoleTowerStageDescParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roletowerstagedescparamLength(); this.roletowerstagedescparam, this)
    }
    get StarUpPreview()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.staruppreviewLength(); this.staruppreview, this)
    }
    get RecommendTokenIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendtokenidsLength(); this.recommendtokenids, this)
    }
    get FatigueCost()
    {
        return this.fatiguecost()
    }
    get TokenPreview()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.tokenpreviewLength(); this.tokenpreviewKey; this.tokenpreviewValue, this)
    }
    tokenpreviewKey(t)
    {
        return this.tokenpreview(t)?.key()
    }
    tokenpreviewValue(t)
    {
        return this.tokenpreview(t)?.value()
    }
    get NextTokenDes()
    {
        return this.nexttokendes()
    }
    get NextStarDes()
    {
        return this.nextstardes()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRoleTowerStage(t, e)
    {
        return (e || new RoleTowerStage).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    stage()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelplayid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roletowerstagename(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    roletowerstageicon(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    roletowerstageiconbg(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    roletowerstagedesc(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetRoletowerstagedescparamAt(t)
    {
        return this.roletowerstagedescparam(t)
    }
    roletowerstagedescparam(t, e)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, e) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    roletowerstagedescparamLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetStaruppreviewAt(t)
    {
        return this.staruppreview(t)
    }
    staruppreview(t)
    {
        var e = this.J7.__offset(this.z7, 20);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    staruppreviewLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    staruppreviewArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecommendtokenidsAt(t)
    {
        return this.recommendtokenids(t)
    }
    recommendtokenids(t)
    {
        var e = this.J7.__offset(this.z7, 22);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    recommendtokenidsLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendtokenidsArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    fatiguecost()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTokenpreviewAt(t, e)
    {
        return this.tokenpreview(t)
    }
    tokenpreview(t, e)
    {
        var s = this.J7.__offset(this.z7, 26);
        return s ? (e || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    tokenpreviewLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    nexttokendes()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    nextstardes()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RoleTowerStage = RoleTowerStage;
//# sourceMappingURL=RoleTowerStage.js.map
