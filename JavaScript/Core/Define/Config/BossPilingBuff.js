"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BossPilingBuff = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class BossPilingBuff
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
    get BuffId()
    {

        return this.buffid()
    }
    get Name()
    {

        return this.name()
    }
    get Icon()
    {

        return this.icon()
    }
    get Quality()
    {

        return this.quality()
    }
    get Desc()
    {

        return this.desc()
    }
    get DescArgs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descargsLength(); this.descargs, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsBossPilingBuff(t, s)
    {

        return (s || new BossPilingBuff).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buffid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt64(this.z7 + t) : BigInt("0")
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    icon(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    quality()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescargsAt(t)
    {

        return this.descargs(t)
    }
    descargs(t, s)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descargsLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.BossPilingBuff = BossPilingBuff;
//# sourceMappingURL=BossPilingBuff.js.map
