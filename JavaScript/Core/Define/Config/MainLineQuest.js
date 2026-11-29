"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MainLineQuest = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MainLineQuest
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
    get RegionId()
    {
        return this.regionid()
    }
    get ReorderId()
    {
        return this.reorderid()
    }
    get NodeIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.nodeidsLength(); this.nodeids, this)
    }
    get Title()
    {
        return this.title()
    }
    get SummaryText()
    {
        return this.summarytext()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMainLineQuest(t, i)
    {
        return (i || new MainLineQuest).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    regionid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    reorderid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetNodeidsAt(t)
    {
        return this.nodeids(t)
    }
    nodeids(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    nodeidsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    nodeidsArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    title()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    summarytext()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MainLineQuest = MainLineQuest;
//# sourceMappingURL=MainLineQuest.js.map
