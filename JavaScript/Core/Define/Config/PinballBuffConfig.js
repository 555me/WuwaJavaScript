"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballBuffConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PinballBuffConfig
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get BuffId()
    {

        return this.buffid()
    }
    get Sort()
    {

        return this.sort()
    }
    get BuffIcon()
    {

        return this.bufficon()
    }
    get BuffName()
    {

        return this.buffname()
    }
    get BuffDesc()
    {

        return this.buffdesc()
    }
    get BuffParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.buffparamLength(); this.buffparam, this)
    }
    get BuffType()
    {

        return this.bufftype()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPinballBuffConfig(t, i)
    {

        return (i || new PinballBuffConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    buffid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sort()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bufficon(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    buffname(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    buffdesc(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetBuffparamAt(t)
    {

        return this.buffparam(t)
    }
    buffparam(t, i)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    buffparamLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bufftype()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PinballBuffConfig = PinballBuffConfig;
//# sourceMappingURL=PinballBuffConfig.js.map
