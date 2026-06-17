"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntString_1 = require("./SubType/DicIntString");
class SurvivorsLevel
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
    get InstId()
    {

        return this.instid()
    }
    get UnlockConditionId()
    {

        return this.unlockconditionid()
    }
    get EndlessMode()
    {

        return this.endlessmode()
    }
    get InitRoles()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.initrolesLength(); this.initroles, this)
    }
    get InitWeapons()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.initweaponsLength(); this.initweapons, this)
    }
    get Diff()
    {

        return this.diff()
    }
    get Icon()
    {

        return this.icon()
    }
    get Name()
    {

        return this.name()
    }
    get InstDesc()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.instdescLength(); this.instdescKey; this.instdescValue, this)
    }
    instdescKey(t)
    {

        return this.instdesc(t)?.key()
    }
    instdescValue(t)
    {

        return this.instdesc(t)?.value()
    }
    get TargetDesc()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.targetdescLength(); this.targetdescKey; this.targetdescValue, this)
    }
    targetdescKey(t)
    {

        return this.targetdesc(t)?.key()
    }
    targetdescValue(t)
    {

        return this.targetdesc(t)?.value()
    }
    get MonsterSpawnPoints()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.monsterspawnpointsLength(); this.monsterspawnpoints, this)
    }
    get ComboCfgId()
    {

        return this.combocfgid()
    }
    get RewardId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rewardidLength(); this.rewardid, this)
    }
    get BoundsPath()
    {

        return this.boundspath()
    }
    get LevelInfoType()
    {

        return this.levelinfotype()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSurvivorsLevel(t, i)
    {

        return (i || new SurvivorsLevel).__init(t.readInt32(t.position()) + t.position(), t)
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
    instid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockconditionid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    endlessmode()
    {

        var t = this.J7.__offset(this.z7, 12);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetInitrolesAt(t)
    {

        return this.initroles(t)
    }
    initroles(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    initrolesLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initrolesArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetInitweaponsAt(t)
    {

        return this.initweapons(t)
    }
    initweapons(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    initweaponsLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initweaponsArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    diff()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetInstdescAt(t, i)
    {

        return this.instdesc(t)
    }
    instdesc(t, i)
    {

        var s = this.J7.__offset(this.z7, 24);
        return s ? (i || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    instdescLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetTargetdescAt(t, i)
    {

        return this.targetdesc(t)
    }
    targetdesc(t, i)
    {

        var s = this.J7.__offset(this.z7, 26);
        return s ? (i || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    targetdescLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetMonsterspawnpointsAt(t)
    {

        return this.monsterspawnpoints(t)
    }
    monsterspawnpoints(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    monsterspawnpointsLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    monsterspawnpointsArray()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    combocfgid()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRewardidAt(t)
    {

        return this.rewardid(t)
    }
    rewardid(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rewardidLength()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rewardidArray()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    boundspath(t)
    {

        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    levelinfotype()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SurvivorsLevel = SurvivorsLevel;
//# sourceMappingURL=SurvivorsLevel.js.map
