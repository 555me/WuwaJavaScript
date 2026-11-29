"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WanderingTrailsZone = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntIntArray_1 = require("./SubType/DicIntIntArray");
class WanderingTrailsZone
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
    get UnlockConditionGroup()
    {
        return this.unlockconditiongroup()
    }
    get QuestTreeNodeIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.questtreenodeidsLength(); this.questtreenodeids, this)
    }
    get ListSort()
    {
        return this.listsort()
    }
    get Name()
    {
        return this.name()
    }
    get ListImage()
    {
        return this.listimage()
    }
    get ZoneIcon()
    {
        return this.zoneicon()
    }
    get ZoneSmallIcon()
    {
        return this.zonesmallicon()
    }
    get ZoneLogo()
    {
        return this.zonelogo()
    }
    get ZoneDecorationIcon()
    {
        return this.zonedecorationicon()
    }
    get BgImage()
    {
        return this.bgimage()
    }
    get BgImageMask()
    {
        return this.bgimagemask()
    }
    get AreaList()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.arealistLength(); this.arealistKey; this.arealistValue, this)
    }
    arealistKey(t)
    {
        return this.arealist(t)?.key()
    }
    arealistValue(t)
    {
        return this.arealist(t)?.value()
    }
    get TerminalGroupId()
    {
        return this.terminalgroupid()
    }
    get ShowCondition()
    {
        return this.showcondition()
    }
    get AreaId()
    {
        return this.areaid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsWanderingTrailsZone(t, i)
    {
        return (i || new WanderingTrailsZone).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockconditiongroup()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetQuesttreenodeidsAt(t)
    {
        return this.questtreenodeids(t)
    }
    questtreenodeids(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    questtreenodeidsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    questtreenodeidsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    listsort()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    listimage(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    zoneicon(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    zonesmallicon(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    zonelogo(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    zonedecorationicon(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgimage(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgimagemask(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetArealistAt(t, i)
    {
        return this.arealist(t)
    }
    arealist(t, i)
    {
        var s = this.J7.__offset(this.z7, 28);
        return s ? (i || new DicIntIntArray_1.DicIntIntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    arealistLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    terminalgroupid()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showcondition()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    areaid()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.WanderingTrailsZone = WanderingTrailsZone;
//# sourceMappingURL=WanderingTrailsZone.js.map
