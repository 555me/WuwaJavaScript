"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CoopSpReward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class CoopSpReward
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
    get Reward()
    {

        return this.reward()
    }
    get ShowText()
    {

        return this.showtext()
    }
    get RoleLevelSum()
    {

        return this.rolelevelsum()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsCoopSpReward(t, e)
    {

        return (e || new CoopSpReward).__init(t.readInt32(t.position()) + t.position(), t)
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
    reward()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showtext(t)
    {

        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    rolelevelsum()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.CoopSpReward = CoopSpReward;
//# sourceMappingURL=CoopSpReward.js.map
