"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LineCrossEntrance = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class LineCrossEntrance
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
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsLineCrossEntrance(t, s)
    {

        return (s || new LineCrossEntrance).__init(t.readInt32(t.position()) + t.position(), t)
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

        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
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
exports.LineCrossEntrance = LineCrossEntrance;
//# sourceMappingURL=LineCrossEntrance.js.map
