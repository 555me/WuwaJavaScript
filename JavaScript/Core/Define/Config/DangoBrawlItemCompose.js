"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlItemCompose = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DangoBrawlItemCompose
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
    get NeedItems()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.needitemsLength(); this.needitems, this)
    }
    get MainItemId()
    {
        return this.mainitemid()
    }
    get ResultItemId()
    {
        return this.resultitemid()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDangoBrawlItemCompose(t, s)
    {
        return (s || new DangoBrawlItemCompose).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetNeeditemsAt(t)
    {
        return this.needitems(t)
    }
    needitems(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    needitemsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    needitemsArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    mainitemid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    resultitemid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DangoBrawlItemCompose = DangoBrawlItemCompose;
//# sourceMappingURL=DangoBrawlItemCompose.js.map
