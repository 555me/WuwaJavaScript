"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AvoidBlockReward = void 0;
class AvoidBlockReward
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get RewardId()
    {

        return this.rewardid()
    }
    get RewardGroupId()
    {

        return this.rewardgroupid()
    }
    get TargetScore()
    {

        return this.targetscore()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsAvoidBlockReward(t, r)
    {

        return (r || new AvoidBlockReward).__init(t.readInt32(t.position()) + t.position(), t)
    }
    rewardid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardgroupid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    targetscore()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.AvoidBlockReward = AvoidBlockReward;
//# sourceMappingURL=AvoidBlockReward.js.map
