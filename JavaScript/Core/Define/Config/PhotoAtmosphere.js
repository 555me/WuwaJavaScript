"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoAtmosphere = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhotoAtmosphere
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
    get Icon()
    {
        return this.icon()
    }
    get Name()
    {
        return this.name()
    }
    get RelativeItem()
    {
        return this.relativeitem()
    }
    get IsDefault()
    {
        return this.isdefault()
    }
    get EffectType()
    {
        return this.effecttype()
    }
    get DefaultStrength()
    {
        return this.defaultstrength()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsPhotoAtmosphere(t, e)
    {
        return (e || new PhotoAtmosphere).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    name(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    relativeitem()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isdefault()
    {
        var t = this.J7.__offset(this.z7, 12);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    effecttype()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultstrength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 50
    }
}
exports.PhotoAtmosphere = PhotoAtmosphere;
//# sourceMappingURL=PhotoAtmosphere.js.map
