"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LifePointEntrance = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class LifePointEntrance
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
    get GroupList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.grouplistLength(); this.grouplist, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsLifePointEntrance(t, i)
    {

        return (i || new LifePointEntrance).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetGrouplistAt(t)
    {

        return this.grouplist(t)
    }
    grouplist(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    grouplistLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    grouplistArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.LifePointEntrance = LifePointEntrance;
//# sourceMappingURL=LifePointEntrance.js.map
