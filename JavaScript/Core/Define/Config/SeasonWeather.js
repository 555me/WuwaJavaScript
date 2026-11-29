"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SeasonWeather = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
DicIntString_1 = require("./SubType/DicIntString");
class SeasonWeather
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
    get Duration()
    {
        return this.duration()
    }
    get UnlockCondition()
    {
        return this.unlockcondition()
    }
    get SmallIcon()
    {
        return this.smallicon()
    }
    get BigIcon()
    {
        return this.bigicon()
    }
    get ListBg()
    {
        return this.listbg()
    }
    get ProgressBarColor()
    {
        return this.progressbarcolor()
    }
    get NextSeasonWeights()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.nextseasonweightsLength(); this.nextseasonweightsKey; this.nextseasonweightsValue, this)
    }
    nextseasonweightsKey(t)
    {
        return this.nextseasonweights(t)?.key()
    }
    nextseasonweightsValue(t)
    {
        return this.nextseasonweights(t)?.value()
    }
    get TransitionCurves()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.transitioncurvesLength(); this.transitioncurvesKey; this.transitioncurvesValue, this)
    }
    transitioncurvesKey(t)
    {
        return this.transitioncurves(t)?.key()
    }
    transitioncurvesValue(t)
    {
        return this.transitioncurves(t)?.value()
    }
    get Name()
    {
        return this.name()
    }
    get Description()
    {
        return this.description()
    }
    get SortId()
    {
        return this.sortid()
    }
    get MpcValue()
    {
        return this.mpcvalue()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSeasonWeather(t, s)
    {
        return (s || new SeasonWeather).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    duration()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockcondition()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    smallicon(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    bigicon(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    listbg(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    progressbarcolor(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetNextseasonweightsAt(t, s)
    {
        return this.nextseasonweights(t)
    }
    nextseasonweights(t, s)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    nextseasonweightsLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetTransitioncurvesAt(t, s)
    {
        return this.transitioncurves(t)
    }
    transitioncurves(t, s)
    {
        var i = this.J7.__offset(this.z7, 20);
        return i ? (s || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    transitioncurvesLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    description(t)
    {
        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mpcvalue()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SeasonWeather = SeasonWeather;
//# sourceMappingURL=SeasonWeather.js.map
