"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsMainWeight = void 0;
class SurvivorsMainWeight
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
    get WeaponId()
    {

        return this.weaponid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSurvivorsMainWeight(t, i)
    {

        return (i || new SurvivorsMainWeight).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weaponid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SurvivorsMainWeight = SurvivorsMainWeight;
//# sourceMappingURL=SurvivorsMainWeight.js.map
