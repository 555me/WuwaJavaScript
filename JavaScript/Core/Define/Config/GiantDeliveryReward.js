"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantDeliveryReward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GiantDeliveryReward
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
    get ItemIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.itemidsLength(); this.itemids, this)
    }
    get Goal()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.goalLength(); this.goal, this)
    }
    get DropIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dropidsLength(); this.dropids, this)
    }
    get UnlockCondition()
    {
        return this.unlockcondition()
    }
    get MaxLevelCost()
    {
        return this.maxlevelcost()
    }
    get MaxLevelDropId()
    {
        return this.maxleveldropid()
    }
    get MaxStableValue()
    {
        return this.maxstablevalue()
    }
    get MaxDeliveryCount()
    {
        return this.maxdeliverycount()
    }
    get AltarMarkId()
    {
        return this.altarmarkid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsGiantDeliveryReward(t, i)
    {
        return (i || new GiantDeliveryReward).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetItemidsAt(t)
    {
        return this.itemids(t)
    }
    itemids(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemidsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemidsArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetGoalAt(t)
    {
        return this.goal(t)
    }
    goal(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    goalLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    goalArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDropidsAt(t)
    {
        return this.dropids(t)
    }
    dropids(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    dropidsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dropidsArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    unlockcondition()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxlevelcost()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxleveldropid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxstablevalue()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxdeliverycount()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    altarmarkid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.GiantDeliveryReward = GiantDeliveryReward;
//# sourceMappingURL=GiantDeliveryReward.js.map
