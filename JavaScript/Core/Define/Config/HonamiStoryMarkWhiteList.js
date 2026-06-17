"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryMarkWhiteList = void 0;
class HonamiStoryMarkWhiteList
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
    get MultiMapId()
    {

        return this.multimapid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsHonamiStoryMarkWhiteList(t, i)
    {

        return (i || new HonamiStoryMarkWhiteList).__init(t.readInt32(t.position()) + t.position(), t)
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
    multimapid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.HonamiStoryMarkWhiteList = HonamiStoryMarkWhiteList;
//# sourceMappingURL=HonamiStoryMarkWhiteList.js.map
