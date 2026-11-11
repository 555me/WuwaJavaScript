"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolItem = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolItem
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
    get SortId()
    {
        return this.sortid()
    }
    get Name()
    {
        return this.name()
    }
    get ItemType()
    {
        return this.itemtype()
    }
    get Icon()
    {
        return this.icon()
    }
    get Desc()
    {
        return this.desc()
    }
    get SourceDesc()
    {
        return this.sourcedesc()
    }
    get StackLimit()
    {
        return this.stacklimit()
    }
    get ShowFirstGetTip()
    {
        return this.showfirstgettip()
    }
    get CanUse()
    {
        return this.canuse()
    }
    get EffectIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.effectidsLength(); this.effectids, this)
    }
    get BitFlag()
    {
        return this.bitflag()
    }
    get FavorRoleList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.favorrolelistLength(); this.favorrolelist, this)
    }
    get DailyMax()
    {
        return this.dailymax()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolItem(t, i)
    {
        return (i || new SolarSchoolItem).__init(t.readInt32(t.position()) + t.position(), t)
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
    sortid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    itemtype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sourcedesc(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    stacklimit()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showfirstgettip()
    {
        var t = this.J7.__offset(this.z7, 22);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    canuse()
    {
        var t = this.J7.__offset(this.z7, 24);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    GetEffectidsAt(t)
    {
        return this.effectids(t)
    }
    effectids(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    effectidsLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    effectidsArray()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    bitflag()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFavorrolelistAt(t)
    {
        return this.favorrolelist(t)
    }
    favorrolelist(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    favorrolelistLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    favorrolelistArray()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    dailymax()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 99
    }
}
exports.SolarSchoolItem = SolarSchoolItem;
//# sourceMappingURL=SolarSchoolItem.js.map
