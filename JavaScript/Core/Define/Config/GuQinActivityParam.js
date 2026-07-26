"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuQinActivityParam = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GuQinActivityParam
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
    get RecommendQuestId()
    {
        return this.recommendquestid()
    }
    get RecommendQuestLinkList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendquestlinklistLength(); this.recommendquestlinklist, this)
    }
    get RecommendQuestLabel()
    {
        return this.recommendquestlabel()
    }
    get MaleMontagePaths()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.malemontagepathsLength(); this.malemontagepaths, this)
    }
    get FemaleMontagePaths()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.femalemontagepathsLength(); this.femalemontagepaths, this)
    }
    get UiCameraId()
    {
        return this.uicameraid()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGuQinActivityParam(t, s)
    {
        return (s || new GuQinActivityParam).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendquestid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRecommendquestlinklistAt(t)
    {
        return this.recommendquestlinklist(t)
    }
    recommendquestlinklist(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    recommendquestlinklistLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendquestlinklistArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    recommendquestlabel(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetMalemontagepathsAt(t)
    {
        return this.malemontagepaths(t)
    }
    malemontagepaths(t, s)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    malemontagepathsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFemalemontagepathsAt(t)
    {
        return this.femalemontagepaths(t)
    }
    femalemontagepaths(t, s)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    femalemontagepathsLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    uicameraid(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.GuQinActivityParam = GuQinActivityParam;
//# sourceMappingURL=GuQinActivityParam.js.map
