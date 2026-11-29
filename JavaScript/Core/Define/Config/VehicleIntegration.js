"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VehicleIntegration = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class VehicleIntegration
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
    get UsableCountryIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.usablecountryidsLength(); this.usablecountryids, this)
    }
    get UsableStateIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.usablestateidsLength(); this.usablestateids, this)
    }
    get SortId()
    {
        return this.sortid()
    }
    get PermittedTags()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.permittedtagsLength(); this.permittedtags, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsVehicleIntegration(t, s)
    {
        return (s || new VehicleIntegration).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetUsablecountryidsAt(t)
    {
        return this.usablecountryids(t)
    }
    usablecountryids(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    usablecountryidsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    usablecountryidsArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUsablestateidsAt(t)
    {
        return this.usablestateids(t)
    }
    usablestateids(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    usablestateidsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    usablestateidsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPermittedtagsAt(t)
    {
        return this.permittedtags(t)
    }
    permittedtags(t, s)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    permittedtagsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.VehicleIntegration = VehicleIntegration;
//# sourceMappingURL=VehicleIntegration.js.map
