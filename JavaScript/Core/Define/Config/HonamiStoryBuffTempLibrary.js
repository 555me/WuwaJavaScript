"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryBuffTempLibrary = void 0;
class HonamiStoryBuffTempLibrary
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
    get BuffTermpId()
    {

        return this.bufftermpid()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsHonamiStoryBuffTempLibrary(t, r)
    {

        return (r || new HonamiStoryBuffTempLibrary).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bufftermpid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.HonamiStoryBuffTempLibrary = HonamiStoryBuffTempLibrary;
//# sourceMappingURL=HonamiStoryBuffTempLibrary.js.map
