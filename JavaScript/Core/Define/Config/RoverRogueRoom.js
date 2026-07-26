"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueRoom = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoverRogueRoom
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
    get RoomTypeId()
    {
        return this.roomtypeid()
    }
    get SubLevels()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.sublevelsLength(); this.sublevels, this)
    }
    get BornEntityId()
    {
        return this.bornentityid()
    }
    get EnableRepeat()
    {
        return this.enablerepeat()
    }
    get RoleBuffList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.rolebufflistLength(); this.rolebufflist, this)
    }
    get EnemyBuffList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.enemybufflistLength(); this.enemybufflist, this)
    }
    get MusicState()
    {
        return this.musicstate()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoverRogueRoom(t, s)
    {
        return (s || new RoverRogueRoom).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roomtypeid(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetSublevelsAt(t)
    {
        return this.sublevels(t)
    }
    sublevels(t, s)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sublevelsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bornentityid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    enablerepeat()
    {
        var t = this.J7.__offset(this.z7, 12);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    GetRolebufflistAt(t)
    {
        return this.rolebufflist(t)
    }
    rolebufflist(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt64(this.J7.__vector(this.z7 + s) + 8 * t) : BigInt(0)
    }
    rolebufflistLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetEnemybufflistAt(t)
    {
        return this.enemybufflist(t)
    }
    enemybufflist(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt64(this.J7.__vector(this.z7 + s) + 8 * t) : BigInt(0)
    }
    enemybufflistLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    musicstate(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.RoverRogueRoom = RoverRogueRoom;
//# sourceMappingURL=RoverRogueRoom.js.map
