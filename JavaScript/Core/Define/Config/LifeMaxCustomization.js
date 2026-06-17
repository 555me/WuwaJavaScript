"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LifeMaxCustomization = void 0;
class LifeMaxCustomization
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
    get SingleTubeLife()
    {

        return this.singletubelife()
    }
    get LifeCount()
    {

        return this.lifecount()
    }
    get RageMaxCustom()
    {

        return this.ragemaxcustom()
    }
    get InitLifeCount()
    {

        return this.initlifecount()
    }
    get LifeCustomType()
    {

        return this.lifecustomtype()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsLifeMaxCustomization(t, i)
    {

        return (i || new LifeMaxCustomization).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    singletubelife()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lifecount()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ragemaxcustom()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initlifecount()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lifecustomtype()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.LifeMaxCustomization = LifeMaxCustomization;
//# sourceMappingURL=LifeMaxCustomization.js.map
