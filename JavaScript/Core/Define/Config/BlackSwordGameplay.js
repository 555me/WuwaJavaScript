"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BlackSwordGameplay = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class BlackSwordGameplay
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
    get UIConfigId()
    {

        return this.uiconfigid()
    }
    get TitleText()
    {

        return this.titletext()
    }
    get GoalText()
    {

        return this.goaltext()
    }
    get MapGoalText()
    {

        return this.mapgoaltext()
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
    static getRootAsBlackSwordGameplay(t, e)
    {

        return (e || new BlackSwordGameplay).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uiconfigid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    titletext(t)
    {

        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    goaltext(t)
    {

        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    mapgoaltext(t)
    {

        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    ruletext(t)
    {

        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.BlackSwordGameplay = BlackSwordGameplay;
//# sourceMappingURL=BlackSwordGameplay.js.map
