"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabItemComboCsv = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DollGrabItemComboCsv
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
    get Name()
    {
        return this.name()
    }
    get MainItemId()
    {
        return this.mainitemid()
    }
    get PartItemIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.partitemidsLength(); this.partitemids, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDollGrabItemComboCsv(t, s)
    {
        return (s || new DollGrabItemComboCsv).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    mainitemid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPartitemidsAt(t)
    {
        return this.partitemids(t)
    }
    partitemids(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    partitemidsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    partitemidsArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.DollGrabItemComboCsv = DollGrabItemComboCsv;
//# sourceMappingURL=DollGrabItemComboCsv.js.map
