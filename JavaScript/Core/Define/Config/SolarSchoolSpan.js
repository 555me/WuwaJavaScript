"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolSpan = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicStringString_1 = require("./SubType/DicStringString");
class SolarSchoolSpan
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
    get ActivityId()
    {
        return this.activityid()
    }
    get StartDayIndex()
    {
        return this.startdayindex()
    }
    get EndDayIndex()
    {
        return this.enddayindex()
    }
    get ModifierType()
    {
        return this.modifiertype()
    }
    get ModifierParams()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.modifierparamsLength(); this.modifierparamsKey; this.modifierparamsValue, this)
    }
    modifierparamsKey(t)
    {
        return this.modifierparams(t)?.key()
    }
    modifierparamsValue(t)
    {
        return this.modifierparams(t)?.value()
    }
    get Priority()
    {
        return this.priority()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolSpan(t, i)
    {
        return (i || new SolarSchoolSpan).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    startdayindex()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    enddayindex()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    modifiertype(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetModifierparamsAt(t, i)
    {
        return this.modifierparams(t)
    }
    modifierparams(t, i)
    {
        var r = this.J7.__offset(this.z7, 14);
        return r ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + r) + 4 * t); this.J7) : null
    }
    modifierparamsLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    priority()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SolarSchoolSpan = SolarSchoolSpan;
//# sourceMappingURL=SolarSchoolSpan.js.map
