"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryEquip = void 0;
class HonamiStoryEquip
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
    get EnhanceLevel()
    {

        return this.enhancelevel()
    }
    get RoleId()
    {

        return this.roleid()
    }
    get RoleEnhanceLevel()
    {

        return this.roleenhancelevel()
    }
    get Tag()
    {

        return this.tag()
    }
    get TagEnhanceLevel()
    {

        return this.tagenhancelevel()
    }
    get GroupId()
    {

        return this.groupid()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsHonamiStoryEquip(t, e)
    {

        return (e || new HonamiStoryEquip).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    enhancelevel()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleenhancelevel()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tag()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tagenhancelevel()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.HonamiStoryEquip = HonamiStoryEquip;
//# sourceMappingURL=HonamiStoryEquip.js.map
