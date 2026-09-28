"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoWindDirection = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhotoWindDirection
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
    get IsDefault()
    {
        return this.isdefault()
    }
    get Direction()
    {
        return this.direction()
    }
    get DefaultStrength()
    {
        return this.defaultstrength()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPhotoWindDirection(t, i)
    {
        return (i || new PhotoWindDirection).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    isdefault()
    {
        var t = this.J7.__offset(this.z7, 10);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    direction()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultstrength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 50
    }
}
exports.PhotoWindDirection = PhotoWindDirection;
//# sourceMappingURL=PhotoWindDirection.js.map
