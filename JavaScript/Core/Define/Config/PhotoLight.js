"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoLight = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhotoLight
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
    get IconMale()
    {
        return this.iconmale()
    }
    get IconFemale()
    {
        return this.iconfemale()
    }
    get Name()
    {
        return this.name()
    }
    get RelativeItem()
    {
        return this.relativeitem()
    }
    get DefaultStrength()
    {
        return this.defaultstrength()
    }
    get IsDefault()
    {
        return this.isdefault()
    }
    get Direction()
    {
        return this.direction()
    }
    get HighlightHue()
    {
        return this.highlighthue()
    }
    get HighlightSaturation()
    {
        return this.highlightsaturation()
    }
    get HighlightValue()
    {
        return this.highlightvalue()
    }
    get ShadowHue()
    {
        return this.shadowhue()
    }
    get ShadowSaturation()
    {
        return this.shadowsaturation()
    }
    get ShadowValue()
    {
        return this.shadowvalue()
    }
    get RimLightHue()
    {
        return this.rimlighthue()
    }
    get RimLightSaturation()
    {
        return this.rimlightsaturation()
    }
    get RimLightValue()
    {
        return this.rimlightvalue()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPhotoLight(t, i)
    {
        return (i || new PhotoLight).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    iconmale(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconfemale(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    relativeitem()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultstrength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 50
    }
    isdefault()
    {
        var t = this.J7.__offset(this.z7, 16);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    direction()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    highlighthue()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    highlightsaturation()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    highlightvalue()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    shadowhue()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    shadowsaturation()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    shadowvalue()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    rimlighthue()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    rimlightsaturation()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    rimlightvalue()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
}
exports.PhotoLight = PhotoLight;
//# sourceMappingURL=PhotoLight.js.map
