"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBdDraw = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntArray_1 = require("./SubType/IntArray");
class TrapDefenseBdDraw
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
    get DrawMode()
    {

        return this.drawmode()
    }
    get BdWeights()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bdweightsLength(); this.bdweights, this)
    }
    get QualityWeight()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.qualityweightLength(); this.qualityweight, this)
    }
    get MostBdBounusWeight()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.mostbdbounusweightLength(); this.mostbdbounusweight, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTrapDefenseBdDraw(t, s)
    {

        return (s || new TrapDefenseBdDraw).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    drawmode()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBdweightsAt(t, s)
    {

        return this.bdweights(t)
    }
    bdweights(t, s)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? (s || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    bdweightsLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetQualityweightAt(t)
    {

        return this.qualityweight(t)
    }
    qualityweight(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    qualityweightLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    qualityweightArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetMostbdbounusweightAt(t)
    {

        return this.mostbdbounusweight(t)
    }
    mostbdbounusweight(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    mostbdbounusweightLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mostbdbounusweightArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.TrapDefenseBdDraw = TrapDefenseBdDraw;
//# sourceMappingURL=TrapDefenseBdDraw.js.map
