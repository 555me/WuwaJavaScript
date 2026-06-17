"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballWeaponMainEntry = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PinballWeaponMainEntry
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
    get ProperDesc()
    {

        return this.properdesc()
    }
    get ProperVal()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.propervalLength(); this.properval, this)
    }
    get Buff()
    {

        return this.buff()
    }
    get KscAttrType()
    {

        return this.kscattrtype()
    }
    get KscAttrValue()
    {

        return this.kscattrvalue()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPinballWeaponMainEntry(t, s)
    {

        return (s || new PinballWeaponMainEntry).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    properdesc(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetPropervalAt(t)
    {

        return this.properval(t)
    }
    properval(t, s)
    {

        var r = this.J7.__offset(this.z7, 8);
        r = r ? this.J7.__string(this.J7.__vector(this.z7 + r) + 4 * t, s) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    propervalLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    buff()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    kscattrtype()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    kscattrvalue()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PinballWeaponMainEntry = PinballWeaponMainEntry;
//# sourceMappingURL=PinballWeaponMainEntry.js.map
