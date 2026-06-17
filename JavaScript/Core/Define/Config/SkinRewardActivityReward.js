"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkinRewardActivityReward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SkinRewardActivityReward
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
    get ConditionGroup()
    {

        return this.conditiongroup()
    }
    get TargetQuestID()
    {

        return this.targetquestid()
    }
    get DirectTrainActivityId()
    {

        return this.directtrainactivityid()
    }
    get PathQuestArray()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.pathquestarrayLength(); this.pathquestarray, this)
    }
    get MaleSkinId()
    {

        return this.maleskinid()
    }
    get FemaleSkinId()
    {

        return this.femaleskinid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSkinRewardActivityReward(t, i)
    {

        return (i || new SkinRewardActivityReward).__init(t.readInt32(t.position()) + t.position(), t)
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
    conditiongroup()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    targetquestid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    directtrainactivityid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPathquestarrayAt(t)
    {

        return this.pathquestarray(t)
    }
    pathquestarray(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    pathquestarrayLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    pathquestarrayArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    maleskinid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    femaleskinid()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SkinRewardActivityReward = SkinRewardActivityReward;
//# sourceMappingURL=SkinRewardActivityReward.js.map
