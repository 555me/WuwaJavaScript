"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueHotEntry = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RogueHotEntry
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
    get Name()
    {

        return this.name()
    }
    get EffectId()
    {

        return this.effectid()
    }
    get Icon()
    {

        return this.icon()
    }
    get Desc()
    {

        return this.desc()
    }
    get DescParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descparamLength(); this.descparam, this)
    }
    get OverviewId()
    {

        return this.overviewid()
    }
    get OverviewShowParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.overviewshowparamLength(); this.overviewshowparam, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRogueHotEntry(t, s)
    {

        return (s || new RogueHotEntry).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    effectid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescparamAt(t)
    {

        return this.descparam(t)
    }
    descparam(t, s)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descparamLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    overviewid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetOverviewshowparamAt(t)
    {

        return this.overviewshowparam(t)
    }
    overviewshowparam(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    overviewshowparamLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    overviewshowparamArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RogueHotEntry = RogueHotEntry;
//# sourceMappingURL=RogueHotEntry.js.map
