"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomManagePlanV2 = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhantomManagePlanV2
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
    get FetterId()
    {

        return this.fetterid()
    }
    get Cost()
    {

        return this.cost()
    }
    get LockGroup()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.lockgroupLength(); this.lockgroup, this)
    }
    get DiscardGroup()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.discardgroupLength(); this.discardgroup, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPhantomManagePlanV2(t, s)
    {

        return (s || new PhantomManagePlanV2).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    fetterid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cost()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetLockgroupAt(t)
    {

        return this.lockgroup(t)
    }
    lockgroup(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    lockgroupLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    lockgroupArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDiscardgroupAt(t)
    {

        return this.discardgroup(t)
    }
    discardgroup(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    discardgroupLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    discardgroupArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.PhantomManagePlanV2 = PhantomManagePlanV2;
//# sourceMappingURL=PhantomManagePlanV2.js.map
