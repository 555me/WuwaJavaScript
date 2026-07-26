"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueRoomReward = void 0;
class RoverRogueRoomReward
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
    get ChaosEntityId()
    {
        return this.chaosentityid()
    }
    get ChaosEntityBallId()
    {
        return this.chaosentityballid()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRoverRogueRoomReward(t, e)
    {
        return (e || new RoverRogueRoomReward).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    chaosentityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    chaosentityballid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RoverRogueRoomReward = RoverRogueRoomReward;
//# sourceMappingURL=RoverRogueRoomReward.js.map
