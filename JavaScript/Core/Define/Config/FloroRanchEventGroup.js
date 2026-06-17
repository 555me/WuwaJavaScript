"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchEventGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class FloroRanchEventGroup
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
    get Group()
    {

        return this.group()
    }
    get Period()
    {

        return this.period()
    }
    get Rate()
    {

        return this.rate()
    }
    get Event()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.eventLength(); this.event, this)
    }
    get Round()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.roundLength(); this.roundKey; this.roundValue, this)
    }
    roundKey(t)
    {

        return this.round(t)?.key()
    }
    roundValue(t)
    {

        return this.round(t)?.value()
    }
    get Protect()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.protectLength(); this.protectKey; this.protectValue, this)
    }
    protectKey(t)
    {

        return this.protect(t)?.key()
    }
    protectValue(t)
    {

        return this.protect(t)?.value()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsFloroRanchEventGroup(t, i)
    {

        return (i || new FloroRanchEventGroup).__init(t.readInt32(t.position()) + t.position(), t)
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
    group()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    period()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rate()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetEventAt(t)
    {

        return this.event(t)
    }
    event(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    eventLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    eventArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRoundAt(t, i)
    {

        return this.round(t)
    }
    round(t, i)
    {

        var r = this.J7.__offset(this.z7, 16);
        return r ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + r) + 4 * t); this.J7) : null
    }
    roundLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetProtectAt(t, i)
    {

        return this.protect(t)
    }
    protect(t, i)
    {

        var r = this.J7.__offset(this.z7, 18);
        return r ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + r) + 4 * t); this.J7) : null
    }
    protectLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.FloroRanchEventGroup = FloroRanchEventGroup;
//# sourceMappingURL=FloroRanchEventGroup.js.map
