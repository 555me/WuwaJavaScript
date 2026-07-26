"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueLoot = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntArray_1 = require("./SubType/IntArray");
class RoverRogueLoot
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
    get MaxLevel()
    {
        return this.maxlevel()
    }
    get EffectTrigger()
    {
        return this.effecttrigger()
    }
    get OutGameUnlockConditionId()
    {
        return this.outgameunlockconditionid()
    }
    get RoomPassedRequired()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roompassedrequiredLength(); this.roompassedrequired, this)
    }
    get Name()
    {
        return this.name()
    }
    get Desc()
    {
        return this.desc()
    }
    get DescParams()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.descparamsLength(); this.descparams, this)
    }
    get LevelDesc()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.leveldescLength(); this.leveldesc, this)
    }
    get LevelDescParams()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.leveldescparamsLength(); this.leveldescparams, this)
    }
    get Icon()
    {
        return this.icon()
    }
    get RarityId()
    {
        return this.rarityid()
    }
    get ApplyRoleType()
    {
        return this.applyroletype()
    }
    get ApplyRoleTypeLockDesc()
    {
        return this.applyroletypelockdesc()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoverRogueLoot(t, s)
    {
        return (s || new RoverRogueLoot).__init(t.readInt32(t.position()) + t.position(), t)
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
    maxlevel()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 2
    }
    effecttrigger()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    outgameunlockconditionid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRoompassedrequiredAt(t)
    {
        return this.roompassedrequired(t)
    }
    roompassedrequired(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    roompassedrequiredLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roompassedrequiredArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescparamsAt(t)
    {
        return this.descparams(t)
    }
    descparams(t, s)
    {
        var e = this.J7.__offset(this.z7, 20);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    descparamsLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetLeveldescAt(t)
    {
        return this.leveldesc(t)
    }
    leveldesc(t, s)
    {
        var e = this.J7.__offset(this.z7, 22);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    leveldescLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetLeveldescparamsAt(t, s)
    {
        return this.leveldescparams(t)
    }
    leveldescparams(t, s)
    {
        var e = this.J7.__offset(this.z7, 24);
        return e ? (s || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    leveldescparamsLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    icon(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    rarityid()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    applyroletype()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    applyroletypelockdesc(t)
    {
        var s = this.J7.__offset(this.z7, 32);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.RoverRogueLoot = RoverRogueLoot;
//# sourceMappingURL=RoverRogueLoot.js.map
