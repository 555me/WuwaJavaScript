"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolLetter = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolLetter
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
    get PageList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.pagelistLength(); this.pagelist, this)
    }
    get PageStart()
    {
        return this.pagestart()
    }
    get PageEnd()
    {
        return this.pageend()
    }
    get StartAnimStyle()
    {
        return this.startanimstyle()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSolarSchoolLetter(t, s)
    {
        return (s || new SolarSchoolLetter).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPagelistAt(t)
    {
        return this.pagelist(t)
    }
    pagelist(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    pagelistLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    pagelistArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    pagestart()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    pageend()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    startanimstyle()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
}
exports.SolarSchoolLetter = SolarSchoolLetter;
//# sourceMappingURL=SolarSchoolLetter.js.map
