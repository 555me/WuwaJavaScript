"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplay = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DropCatchGameplay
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
    get OpenDay()
    {

        return this.openday()
    }
    get RewardIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rewardidsLength(); this.rewardids, this)
    }
    get RoleId()
    {

        return this.roleid()
    }
    get GameplayTime()
    {

        return this.gameplaytime()
    }
    get DropPoolList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.droppoollistLength(); this.droppoollist, this)
    }
    get DropItemList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.dropitemlistLength(); this.dropitemlist, this)
    }
    get Area()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.areaLength(); this.area, this)
    }
    get RoleBornPos()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rolebornposLength(); this.rolebornpos, this)
    }
    get GameplayTimeCommands()
    {

        return this.gameplaytimecommands()
    }
    get RemainingTimeCommands()
    {

        return this.remainingtimecommands()
    }
    get SkillCommands()
    {

        return this.skillcommands()
    }
    get NextGameplayId()
    {

        return this.nextgameplayid()
    }
    get Name()
    {

        return this.name()
    }
    get Desc()
    {

        return this.desc()
    }
    get IsSpecial()
    {

        return this.isspecial()
    }
    get IsNeedSettle()
    {

        return this.isneedsettle()
    }
    get BgRoleId()
    {

        return this.bgroleid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDropCatchGameplay(t, i)
    {

        return (i || new DropCatchGameplay).__init(t.readInt32(t.position()) + t.position(), t)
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
    openday()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRewardidsAt(t)
    {

        return this.rewardids(t)
    }
    rewardids(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rewardidsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rewardidsArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    gameplaytime()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDroppoollistAt(t)
    {

        return this.droppoollist(t)
    }
    droppoollist(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    droppoollistLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    droppoollistArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDropitemlistAt(t)
    {

        return this.dropitemlist(t)
    }
    dropitemlist(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    dropitemlistLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dropitemlistArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetAreaAt(t)
    {

        return this.area(t)
    }
    area(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    areaLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    areaArray()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRolebornposAt(t)
    {

        return this.rolebornpos(t)
    }
    rolebornpos(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rolebornposLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rolebornposArray()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    gameplaytimecommands(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    remainingtimecommands(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    skillcommands(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    nextgameplayid()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {

        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    isspecial()
    {

        var t = this.J7.__offset(this.z7, 36);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    isneedsettle()
    {

        var t = this.J7.__offset(this.z7, 38);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    bgroleid()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DropCatchGameplay = DropCatchGameplay;
//# sourceMappingURL=DropCatchGameplay.js.map
