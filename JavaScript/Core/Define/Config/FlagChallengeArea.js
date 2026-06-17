"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeArea = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FlagChallengeArea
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
    get LevelId()
    {

        return this.levelid()
    }
    get Name()
    {

        return this.name()
    }
    get Desc()
    {

        return this.desc()
    }
    get Strongholds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.strongholdsLength(); this.strongholds, this)
    }
    get RecommendLevels()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommendlevelsLength(); this.recommendlevels, this)
    }
    get IconPath()
    {

        return this.iconpath()
    }
    get UiPos()
    {

        return this.uipos()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsFlagChallengeArea(t, s)
    {

        return (s || new FlagChallengeArea).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetStrongholdsAt(t)
    {

        return this.strongholds(t)
    }
    strongholds(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    strongholdsLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    strongholdsArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecommendlevelsAt(t)
    {

        return this.recommendlevels(t)
    }
    recommendlevels(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    recommendlevelsLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendlevelsArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    iconpath(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    uipos()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.FlagChallengeArea = FlagChallengeArea;
//# sourceMappingURL=FlagChallengeArea.js.map
