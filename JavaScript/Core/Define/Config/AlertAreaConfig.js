"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlertAreaConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class AlertAreaConfig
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
    get Description()
    {
        return this.description()
    }
    get CreatorId()
    {
        return this.creatorid()
    }
    get MinValue()
    {
        return this.minvalue()
    }
    get MaxValue()
    {
        return this.maxvalue()
    }
    get AreaType()
    {
        return this.areatype()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsAlertAreaConfig(t, e)
    {
        return (e || new AlertAreaConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    description(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    creatorid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    minvalue()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    maxvalue()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : 100
    }
    areatype(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.AlertAreaConfig = AlertAreaConfig;
//# sourceMappingURL=AlertAreaConfig.js.map
