"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FlagChallengeLevel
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
    get ActivityId()
    {

        return this.activityid()
    }
    get InstId()
    {

        return this.instid()
    }
    get UnlockLevel()
    {

        return this.unlocklevel()
    }
    get PreLevelId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.prelevelidLength(); this.prelevelid, this)
    }
    get Name()
    {

        return this.name()
    }
    get Desc()
    {

        return this.desc()
    }
    get UiStyle()
    {

        return this.uistyle()
    }
    get IsHiddenLevel()
    {

        return this.ishiddenlevel()
    }
    get RecommendLevels()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommendlevelsLength(); this.recommendlevels, this)
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsFlagChallengeLevel(t, e)
    {

        return (e || new FlagChallengeLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlocklevel()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPrelevelidAt(t)
    {

        return this.prelevelid(t)
    }
    prelevelid(t)
    {

        var e = this.J7.__offset(this.z7, 12);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    prelevelidLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    prelevelidArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {

        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    desc(t)
    {

        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    uistyle()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ishiddenlevel()
    {

        var t = this.J7.__offset(this.z7, 20);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetRecommendlevelsAt(t)
    {

        return this.recommendlevels(t)
    }
    recommendlevels(t)
    {

        var e = this.J7.__offset(this.z7, 22);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    recommendlevelsLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendlevelsArray()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.FlagChallengeLevel = FlagChallengeLevel;
//# sourceMappingURL=FlagChallengeLevel.js.map
