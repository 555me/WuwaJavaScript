"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaScoreMultiplierConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaScoreMultiplierConfig
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get TagName()
    {
        return this.tagname()
    }
    get ScoreMultiplier()
    {
        return this.scoremultiplier()
    }
    get WwiseEventName()
    {
        return this.wwiseeventname()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMechaScoreMultiplierConfig(t, e)
    {
        return (e || new MechaScoreMultiplierConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    tagname(t)
    {
        var e = this.J7.__offset(this.z7, 4);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    scoremultiplier()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    wwiseeventname(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.MechaScoreMultiplierConfig = MechaScoreMultiplierConfig;
//# sourceMappingURL=MechaScoreMultiplierConfig.js.map
