"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueSeason = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntIntArray_1 = require("./SubType/DicIntIntArray");
DicIntString_1 = require("./SubType/DicIntString");
class RogueSeason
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
    get SeasonName()
    {

        return this.seasonname()
    }
    get PointItem()
    {

        return this.pointitem()
    }
    get InstanceDungeonEntrance()
    {

        return this.instancedungeonentrance()
    }
    get InstanceDungeonList()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.instancedungeonlistLength(); this.instancedungeonlistKey; this.instancedungeonlistValue, this)
    }
    instancedungeonlistKey(t)
    {

        return this.instancedungeonlist(t)?.key()
    }
    instancedungeonlistValue(t)
    {

        return this.instancedungeonlist(t)?.value()
    }
    get InstanceDungeonTypeName()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.instancedungeontypenameLength(); this.instancedungeontypenameKey; this.instancedungeontypenameValue, this)
    }
    instancedungeontypenameKey(t)
    {

        return this.instancedungeontypename(t)?.key()
    }
    instancedungeontypenameValue(t)
    {

        return this.instancedungeontypename(t)?.value()
    }
    get ChallengeInstanceId()
    {

        return this.challengeinstanceid()
    }
    get SaveDataMaxNum()
    {

        return this.savedatamaxnum()
    }
    get TabIcon()
    {

        return this.tabicon()
    }
    get ShopId()
    {

        return this.shopid()
    }
    get Achievement()
    {

        return this.achievement()
    }
    get ParamId()
    {

        return this.paramid()
    }
    get RogueThemeType()
    {

        return this.roguethemetype()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRogueSeason(t, e)
    {

        return (e || new RogueSeason).__init(t.readInt32(t.position()) + t.position(), t)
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
    seasonname(t)
    {

        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    pointitem()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instancedungeonentrance()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInstancedungeonlistAt(t, e)
    {

        return this.instancedungeonlist(t)
    }
    instancedungeonlist(t, e)
    {

        var i = this.J7.__offset(this.z7, 14);
        return i ? (e || new DicIntIntArray_1.DicIntIntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    instancedungeonlistLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetInstancedungeontypenameAt(t, e)
    {

        return this.instancedungeontypename(t)
    }
    instancedungeontypename(t, e)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? (e || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    instancedungeontypenameLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    challengeinstanceid()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    savedatamaxnum()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tabicon(t)
    {

        var e = this.J7.__offset(this.z7, 22);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    shopid()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    achievement()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paramid()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roguethemetype(t)
    {

        var e = this.J7.__offset(this.z7, 30);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.RogueSeason = RogueSeason;
//# sourceMappingURL=RogueSeason.js.map
