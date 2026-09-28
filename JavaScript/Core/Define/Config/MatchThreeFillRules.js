"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeFillRules = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MatchThreeFillRules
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
    get Count()
    {
        return this.count()
    }
    get EliminateProbability()
    {
        return this.eliminateprobability()
    }
    get RandomProbability()
    {
        return this.randomprobability()
    }
    get Pool()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.poolLength(); this.pool, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMatchThreeFillRules(t, i)
    {
        return (i || new MatchThreeFillRules).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    count()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    eliminateprobability()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    randomprobability()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    GetPoolAt(t)
    {
        return this.pool(t)
    }
    pool(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    poolLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    poolArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MatchThreeFillRules = MatchThreeFillRules;
//# sourceMappingURL=MatchThreeFillRules.js.map
