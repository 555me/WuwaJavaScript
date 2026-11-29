"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MainlineRewardActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MainlineRewardActivity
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
    get RewardList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.rewardlistLength(); this.rewardlist, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMainlineRewardActivity(t, i)
    {
        return (i || new MainlineRewardActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRewardlistAt(t)
    {
        return this.rewardlist(t)
    }
    rewardlist(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rewardlistLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rewardlistArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MainlineRewardActivity = MainlineRewardActivity;
//# sourceMappingURL=MainlineRewardActivity.js.map
