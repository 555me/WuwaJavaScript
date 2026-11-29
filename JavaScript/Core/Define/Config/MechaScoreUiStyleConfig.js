"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaScoreUiStyleConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaScoreUiStyleConfig
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get UiStyleType()
    {
        return this.uistyletype()
    }
    get Tid()
    {
        return this.tid()
    }
    get WwiseEventName()
    {
        return this.wwiseeventname()
    }
    get ScoreItemStyleType()
    {
        return this.scoreitemstyletype()
    }
    get StyleUpgradeThreshold()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.styleupgradethresholdLength(); this.styleupgradethreshold, this)
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMechaScoreUiStyleConfig(t, e)
    {
        return (e || new MechaScoreUiStyleConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    uistyletype()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tid(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    wwiseeventname(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    scoreitemstyletype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetStyleupgradethresholdAt(t)
    {
        return this.styleupgradethreshold(t)
    }
    styleupgradethreshold(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    styleupgradethresholdLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    styleupgradethresholdArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MechaScoreUiStyleConfig = MechaScoreUiStyleConfig;
//# sourceMappingURL=MechaScoreUiStyleConfig.js.map
