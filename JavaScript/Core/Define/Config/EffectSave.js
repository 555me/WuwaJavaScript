"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EffectSave = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class EffectSave
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get EffectId()
    {

        return this.effectid()
    }
    get EffectPath()
    {

        return this.effectpath()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsEffectSave(t, e)
    {

        return (e || new EffectSave).__init(t.readInt32(t.position()) + t.position(), t)
    }
    effectid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    effectpath(t)
    {

        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.EffectSave = EffectSave;
//# sourceMappingURL=EffectSave.js.map
