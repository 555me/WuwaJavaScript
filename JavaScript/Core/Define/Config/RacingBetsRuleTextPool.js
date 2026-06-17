"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RacingBetsRuleTextPool = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RacingBetsRuleTextPool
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
    get SeasonId()
    {

        return this.seasonid()
    }
    get LegMatchId()
    {

        return this.legmatchid()
    }
    get MatchState()
    {

        return this.matchstate()
    }
    get Type()
    {

        return this.type()
    }
    get RuleText()
    {

        return this.ruletext()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRacingBetsRuleTextPool(t, e)
    {

        return (e || new RacingBetsRuleTextPool).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    seasonid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    legmatchid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    matchstate()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ruletext(t)
    {

        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.RacingBetsRuleTextPool = RacingBetsRuleTextPool;
//# sourceMappingURL=RacingBetsRuleTextPool.js.map
