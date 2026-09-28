"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoSticker = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhotoSticker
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
    get RelativeItem()
    {
        return this.relativeitem()
    }
    get IsDefault()
    {
        return this.isdefault()
    }
    get IsMultilingual()
    {
        return this.ismultilingual()
    }
    get Icon()
    {
        return this.icon()
    }
    get LangIcon()
    {
        return this.langicon()
    }
    get PicturePath()
    {
        return this.picturepath()
    }
    get LangPicturePath()
    {
        return this.langpicturepath()
    }
    get MinScale()
    {
        return this.minscale()
    }
    get MaxScale()
    {
        return this.maxscale()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPhotoSticker(t, i)
    {
        return (i || new PhotoSticker).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    relativeitem()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isdefault()
    {
        var t = this.J7.__offset(this.z7, 10);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    ismultilingual()
    {
        var t = this.J7.__offset(this.z7, 12);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    langicon(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    picturepath(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    langpicturepath(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    minscale()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    maxscale()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
}
exports.PhotoSticker = PhotoSticker;
//# sourceMappingURL=PhotoSticker.js.map
