"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoTemplate = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhotoTemplate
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
    get GroupId()
    {
        return this.groupid()
    }
    get DAPath()
    {
        return this.dapath()
    }
    get TextureMale()
    {
        return this.texturemale()
    }
    get TextureFemale()
    {
        return this.texturefemale()
    }
    get IsDefault()
    {
        return this.isdefault()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsPhotoTemplate(t, e)
    {
        return (e || new PhotoTemplate).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dapath(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    texturemale(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    texturefemale(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    isdefault()
    {
        var t = this.J7.__offset(this.z7, 14);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.PhotoTemplate = PhotoTemplate;
//# sourceMappingURL=PhotoTemplate.js.map
