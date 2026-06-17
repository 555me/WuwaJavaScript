"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AvoidBlockLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class AvoidBlockLevel
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get InstId()
    {

        return this.instid()
    }
    get RewardGroupId()
    {

        return this.rewardgroupid()
    }
    get MainTitleText()
    {

        return this.maintitletext()
    }
    get AchieveText()
    {

        return this.achievetext()
    }
    get RewardTitleText()
    {

        return this.rewardtitletext()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsAvoidBlockLevel(t, e)
    {

        return (e || new AvoidBlockLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    instid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardgroupid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maintitletext(t)
    {

        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    achievetext(t)
    {

        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    rewardtitletext(t)
    {

        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.AvoidBlockLevel = AvoidBlockLevel;
//# sourceMappingURL=AvoidBlockLevel.js.map
