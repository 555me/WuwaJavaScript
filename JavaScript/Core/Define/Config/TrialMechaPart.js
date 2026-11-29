"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrialMechaPart = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class TrialMechaPart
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
    get TrialMechaId()
    {
        return this.trialmechaid()
    }
    get PartTypeId()
    {
        return this.parttypeid()
    }
    get PartId()
    {
        return this.partid()
    }
    get DyeZoneColors()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.dyezonecolorsLength(); this.dyezonecolorsKey; this.dyezonecolorsValue, this)
    }
    dyezonecolorsKey(t)
    {
        return this.dyezonecolors(t)?.key()
    }
    dyezonecolorsValue(t)
    {
        return this.dyezonecolors(t)?.value()
    }
    get ChromaId()
    {
        return this.chromaid()
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsTrialMechaPart(t, r)
    {
        return (r || new TrialMechaPart).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    trialmechaid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    parttypeid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    partid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDyezonecolorsAt(t, r)
    {
        return this.dyezonecolors(t)
    }
    dyezonecolors(t, r)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? (r || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    dyezonecolorsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    chromaid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TrialMechaPart = TrialMechaPart;
//# sourceMappingURL=TrialMechaPart.js.map
