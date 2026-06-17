"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KingShipBuff = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class KingShipBuff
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
    get Icon()
    {

        return this.icon()
    }
    get NameText()
    {

        return this.nametext()
    }
    get DesText()
    {

        return this.destext()
    }
    get Type()
    {

        return this.type()
    }
    get Param()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.paramLength(); this.param, this)
    }
    get ParamMap()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.parammapLength(); this.parammapKey; this.parammapValue, this)
    }
    parammapKey(t)
    {

        return this.parammap(t)?.key()
    }
    parammapValue(t)
    {

        return this.parammap(t)?.value()
    }
    get Rrounds()
    {

        return this.rrounds()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsKingShipBuff(t, i)
    {

        return (i || new KingShipBuff).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    nametext(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    destext(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetParamAt(t)
    {

        return this.param(t)
    }
    param(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    paramLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    paramArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetParammapAt(t, i)
    {

        return this.parammap(t)
    }
    parammap(t, i)
    {

        var s = this.J7.__offset(this.z7, 16);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    parammapLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rrounds()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.KingShipBuff = KingShipBuff;
//# sourceMappingURL=KingShipBuff.js.map
