"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorLinkageQuest = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class MotorLinkageQuest
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get TaskId()
    {

        return this.taskid()
    }
    get Ip()
    {

        return this.ip()
    }
    get Sort()
    {

        return this.sort()
    }
    get TaskName()
    {

        return this.taskname()
    }
    get AccessId()
    {

        return this.accessid()
    }
    get RewardInfo()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.rewardinfoLength(); this.rewardinfoKey; this.rewardinfoValue, this)
    }
    rewardinfoKey(t)
    {

        return this.rewardinfo(t)?.key()
    }
    rewardinfoValue(t)
    {

        return this.rewardinfo(t)?.value()
    }
    get HasSticker()
    {

        return this.hassticker()
    }
    get StickerIcon()
    {

        return this.stickericon()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMotorLinkageQuest(t, s)
    {

        return (s || new MotorLinkageQuest).__init(t.readInt32(t.position()) + t.position(), t)
    }
    taskid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ip()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sort()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    taskname(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    accessid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRewardinfoAt(t, s)
    {

        return this.rewardinfo(t)
    }
    rewardinfo(t, s)
    {

        var i = this.J7.__offset(this.z7, 14);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    rewardinfoLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    hassticker()
    {

        var t = this.J7.__offset(this.z7, 16);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    stickericon(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.MotorLinkageQuest = MotorLinkageQuest;
//# sourceMappingURL=MotorLinkageQuest.js.map
