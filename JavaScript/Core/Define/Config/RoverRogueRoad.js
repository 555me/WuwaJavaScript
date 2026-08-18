"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueRoad = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class RoverRogueRoad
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
    get RoadType()
    {
        return this.roadtype()
    }
    get Layer()
    {
        return this.layer()
    }
    get Floor()
    {
        return this.floor()
    }
    get LayerType()
    {
        return this.layertype()
    }
    get AiTeamLevel()
    {
        return this.aiteamlevel()
    }
    get FinishReward()
    {
        return this.finishreward()
    }
    get FinishRewardItem()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.finishrewarditemLength(); this.finishrewarditemKey; this.finishrewarditemValue, this)
    }
    finishrewarditemKey(t)
    {
        return this.finishrewarditem(t)?.key()
    }
    finishrewarditemValue(t)
    {
        return this.finishrewarditem(t)?.value()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoverRogueRoad(t, i)
    {
        return (i || new RoverRogueRoad).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roadtype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    layer()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    floor()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    layertype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    aiteamlevel()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishreward()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFinishrewarditemAt(t, i)
    {
        return this.finishrewarditem(t)
    }
    finishrewarditem(t, i)
    {
        var e = this.J7.__offset(this.z7, 18);
        return e ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    finishrewarditemLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.RoverRogueRoad = RoverRogueRoad;
//# sourceMappingURL=RoverRogueRoad.js.map
