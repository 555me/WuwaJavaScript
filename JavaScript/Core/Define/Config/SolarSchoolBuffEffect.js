"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolBuffEffect = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolBuffEffect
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
    get BehaviorId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.behavioridLength(); this.behaviorid, this)
    }
    get Type()
    {
        return this.type()
    }
    get Value()
    {
        return this.value()
    }
    get IsShowInBehavior()
    {
        return this.isshowinbehavior()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolBuffEffect(t, i)
    {
        return (i || new SolarSchoolBuffEffect).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBehavioridAt(t)
    {
        return this.behaviorid(t)
    }
    behaviorid(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    behavioridLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    behavioridArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    value()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isshowinbehavior()
    {
        var t = this.J7.__offset(this.z7, 12);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
}
exports.SolarSchoolBuffEffect = SolarSchoolBuffEffect;
//# sourceMappingURL=SolarSchoolBuffEffect.js.map
