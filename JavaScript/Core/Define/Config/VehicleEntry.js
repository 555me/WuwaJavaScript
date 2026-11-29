"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VehicleEntry = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class VehicleEntry
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get FunctionId()
    {
        return this.functionid()
    }
    get DisplayPriority()
    {
        return this.displaypriority()
    }
    get AccessPath()
    {
        return this.accesspath()
    }
    get IconTexturePath()
    {
        return this.icontexturepath()
    }
    get CardBaseTexturePath()
    {
        return this.cardbasetexturepath()
    }
    get CardGhostTexturePath()
    {
        return this.cardghosttexturepath()
    }
    get BackgroundWireframeTexturePath()
    {
        return this.backgroundwireframetexturepath()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsVehicleEntry(t, e)
    {
        return (e || new VehicleEntry).__init(t.readInt32(t.position()) + t.position(), t)
    }
    functionid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    displaypriority()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    accesspath()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icontexturepath(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    cardbasetexturepath(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    cardghosttexturepath(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    backgroundwireframetexturepath(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.VehicleEntry = VehicleEntry;
//# sourceMappingURL=VehicleEntry.js.map
