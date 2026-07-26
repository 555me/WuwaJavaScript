"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueRoomType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoverRogueRoomType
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
    get EnterEntityId()
    {
        return this.enterentityid()
    }
    get RoomType()
    {
        return this.roomtype()
    }
    get EnableRoomReward()
    {
        return this.enableroomreward()
    }
    get EnableLootChange()
    {
        return this.enablelootchange()
    }
    get EnableBlessGroupe()
    {
        return this.enableblessgroupe()
    }
    get Name()
    {
        return this.name()
    }
    get Icon()
    {
        return this.icon()
    }
    get MusicState()
    {
        return this.musicstate()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRoverRogueRoomType(t, e)
    {
        return (e || new RoverRogueRoomType).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    enterentityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roomtype(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    enableroomreward()
    {
        var t = this.J7.__offset(this.z7, 10);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    enablelootchange()
    {
        var t = this.J7.__offset(this.z7, 12);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    enableblessgroupe()
    {
        var t = this.J7.__offset(this.z7, 14);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    name(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    icon(t)
    {
        var e = this.J7.__offset(this.z7, 18);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    musicstate(t)
    {
        var e = this.J7.__offset(this.z7, 20);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.RoverRogueRoomType = RoverRogueRoomType;
//# sourceMappingURL=RoverRogueRoomType.js.map
