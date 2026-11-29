"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameNpcParam = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameNpcParam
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
    get MapId()
    {
        return this.mapid()
    }
    get BigMapDefaultScale()
    {
        return this.bigmapdefaultscale()
    }
    get BigMapMinScale()
    {
        return this.bigmapminscale()
    }
    get BigMapMaxScale()
    {
        return this.bigmapmaxscale()
    }
    get TileRange()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.tilerangeLength(); this.tilerange, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDiceGameNpcParam(t, i)
    {
        return (i || new DiceGameNpcParam).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bigmapdefaultscale()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bigmapminscale()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bigmapmaxscale()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTilerangeAt(t)
    {
        return this.tilerange(t)
    }
    tilerange(t, i)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, i) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    tilerangeLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.DiceGameNpcParam = DiceGameNpcParam;
//# sourceMappingURL=DiceGameNpcParam.js.map
