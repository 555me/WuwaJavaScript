"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaModelStuntInfo = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class MechaModelStuntInfo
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
    get FreeStunts()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.freestuntsLength(); this.freestunts, this)
    }
    get DynamicStunts()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dynamicstuntsLength(); this.dynamicstunts, this)
    }
    get DefaultFreeStunts()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.defaultfreestuntsLength(); this.defaultfreestunts, this)
    }
    get DefaultDynamicStunts()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.defaultdynamicstuntsLength(); this.defaultdynamicstuntsKey; this.defaultdynamicstuntsValue, this)
    }
    defaultdynamicstuntsKey(t)
    {
        return this.defaultdynamicstunts(t)?.key()
    }
    defaultdynamicstuntsValue(t)
    {
        return this.defaultdynamicstunts(t)?.value()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMechaModelStuntInfo(t, s)
    {
        return (s || new MechaModelStuntInfo).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFreestuntsAt(t)
    {
        return this.freestunts(t)
    }
    freestunts(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    freestuntsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    freestuntsArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDynamicstuntsAt(t)
    {
        return this.dynamicstunts(t)
    }
    dynamicstunts(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    dynamicstuntsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dynamicstuntsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDefaultfreestuntsAt(t)
    {
        return this.defaultfreestunts(t)
    }
    defaultfreestunts(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    defaultfreestuntsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    defaultfreestuntsArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDefaultdynamicstuntsAt(t, s)
    {
        return this.defaultdynamicstunts(t)
    }
    defaultdynamicstunts(t, s)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    defaultdynamicstuntsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.MechaModelStuntInfo = MechaModelStuntInfo;
//# sourceMappingURL=MechaModelStuntInfo.js.map
