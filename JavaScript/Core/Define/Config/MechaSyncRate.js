"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaSyncRate = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaSyncRate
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
    get LinkId()
    {
        return this.linkid()
    }
    get SyncLevel()
    {
        return this.synclevel()
    }
    get RoleBuffIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.rolebuffidsLength(); this.rolebuffids, this)
    }
    get MechaBuffIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.mechabuffidsLength(); this.mechabuffids, this)
    }
    get ScoreWindowMs()
    {
        return this.scorewindowms()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMechaSyncRate(t, s)
    {
        return (s || new MechaSyncRate).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    linkid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    synclevel()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRolebuffidsAt(t)
    {
        return this.rolebuffids(t)
    }
    rolebuffids(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readFloat64(this.J7.__vector(this.z7 + s) + 8 * t) : 0
    }
    rolebuffidsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rolebuffidsArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetMechabuffidsAt(t)
    {
        return this.mechabuffids(t)
    }
    mechabuffids(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readFloat64(this.J7.__vector(this.z7 + s) + 8 * t) : 0
    }
    mechabuffidsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mechabuffidsArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    scorewindowms()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MechaSyncRate = MechaSyncRate;
//# sourceMappingURL=MechaSyncRate.js.map
