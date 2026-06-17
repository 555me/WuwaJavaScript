"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseGaining = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class TrapDefenseGaining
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
    get GainingType()
    {

        return this.gainingtype()
    }
    get Buffs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.buffsLength(); this.buffs, this)
    }
    get TowerTypeFilter()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.towertypefilterLength(); this.towertypefilter, this)
    }
    get MonsterTypeFilter()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.monstertypefilterLength(); this.monstertypefilter, this)
    }
    get Params()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.paramsLength(); this.params, this)
    }
    get MapParams()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.mapparamsLength(); this.mapparamsKey; this.mapparamsValue, this)
    }
    mapparamsKey(t)
    {

        return this.mapparams(t)?.key()
    }
    mapparamsValue(t)
    {

        return this.mapparams(t)?.value()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTrapDefenseGaining(t, s)
    {

        return (s || new TrapDefenseGaining).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    gainingtype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBuffsAt(t)
    {

        return this.buffs(t)
    }
    buffs(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    buffsLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    buffsArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetTowertypefilterAt(t)
    {

        return this.towertypefilter(t)
    }
    towertypefilter(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    towertypefilterLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    towertypefilterArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetMonstertypefilterAt(t)
    {

        return this.monstertypefilter(t)
    }
    monstertypefilter(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    monstertypefilterLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    monstertypefilterArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetParamsAt(t)
    {

        return this.params(t)
    }
    params(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    paramsLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    paramsArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetMapparamsAt(t, s)
    {

        return this.mapparams(t)
    }
    mapparams(t, s)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    mapparamsLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.TrapDefenseGaining = TrapDefenseGaining;
//# sourceMappingURL=TrapDefenseGaining.js.map
