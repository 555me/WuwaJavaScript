"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballCreature = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PinballCreature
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
    get KscEntityId()
    {

        return this.kscentityid()
    }
    get AttrId()
    {

        return this.attrid()
    }
    get BornBuff()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bornbuffLength(); this.bornbuff, this)
    }
    get SummonBuffId()
    {

        return this.summonbuffid()
    }
    get SummonLifeInherit()
    {

        return this.summonlifeinherit()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPinballCreature(t, i)
    {

        return (i || new PinballCreature).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    kscentityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attrid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBornbuffAt(t)
    {

        return this.bornbuff(t)
    }
    bornbuff(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    bornbuffLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bornbuffArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    summonbuffid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    summonlifeinherit()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PinballCreature = PinballCreature;
//# sourceMappingURL=PinballCreature.js.map
