"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WanderingTrailsBGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class WanderingTrailsBGroup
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
    get ZoneId()
    {
        return this.zoneid()
    }
    get QuestTreeNodeIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.questtreenodeidsLength(); this.questtreenodeids, this)
    }
    get QuestType()
    {
        return this.questtype()
    }
    get FinishType()
    {
        return this.finishtype()
    }
    get AreaId()
    {
        return this.areaid()
    }
    get SortId()
    {
        return this.sortid()
    }
    get ShowItems()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.showitemsLength(); this.showitems, this)
    }
    get SeriesName()
    {
        return this.seriesname()
    }
    get QuestImage()
    {
        return this.questimage()
    }
    get EstimateTime()
    {
        return this.estimatetime()
    }
    get FinishText()
    {
        return this.finishtext()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsWanderingTrailsBGroup(t, s)
    {
        return (s || new WanderingTrailsBGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    zoneid()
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
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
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
    questtype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishtype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    areaid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetShowitemsAt(t)
    {
        return this.showitems(t)
    }
    showitems(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    showitemsLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    showitemsArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    seriesname(t)
    {
        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    questimage(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    estimatetime()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishtext(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.WanderingTrailsBGroup = WanderingTrailsBGroup;
//# sourceMappingURL=WanderingTrailsBGroup.js.map
