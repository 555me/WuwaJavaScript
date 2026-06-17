"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballWeaponAttr = void 0;
class PinballWeaponAttr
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
    get ProperKey()
    {

        return this.properkey()
    }
    get KscAttrType()
    {

        return this.kscattrtype()
    }
    get ProperVal()
    {

        return this.properval()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsPinballWeaponAttr(t, r)
    {

        return (r || new PinballWeaponAttr).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    properkey()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    kscattrtype()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    properval()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
}
exports.PinballWeaponAttr = PinballWeaponAttr;
//# sourceMappingURL=PinballWeaponAttr.js.map
