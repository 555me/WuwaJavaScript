"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CustomizedThumbnail = void 0;
class CustomizedThumbnail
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
    get AreaId()
    {

        return this.areaid()
    }
    get MarkId()
    {

        return this.markid()
    }
    get DefaultSelected()
    {

        return this.defaultselected()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsCustomizedThumbnail(t, i)
    {

        return (i || new CustomizedThumbnail).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    areaid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultselected()
    {

        var t = this.J7.__offset(this.z7, 10);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.CustomizedThumbnail = CustomizedThumbnail;
//# sourceMappingURL=CustomizedThumbnail.js.map
