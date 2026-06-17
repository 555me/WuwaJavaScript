"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryEffect = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class HonamiStoryEffect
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
    get EffectType()
    {

        return this.effecttype()
    }
    get Param()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.paramLength(); this.param, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsHonamiStoryEffect(t, s)
    {

        return (s || new HonamiStoryEffect).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    effecttype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetParamAt(t)
    {

        return this.param(t)
    }
    param(t, s)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    paramLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.HonamiStoryEffect = HonamiStoryEffect;
//# sourceMappingURL=HonamiStoryEffect.js.map
