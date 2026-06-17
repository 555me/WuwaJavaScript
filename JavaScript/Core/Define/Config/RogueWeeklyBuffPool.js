"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueWeeklyBuffPool = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RogueWeeklyBuffPool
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
    get RelatedArtifactId()
    {

        return this.relatedartifactid()
    }
    get BuffId()
    {

        return this.buffid()
    }
    get PerIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.peridsLength(); this.perids, this)
    }
    get BuffType()
    {

        return this.bufftype()
    }
    get BuffTriggerTagId()
    {

        return this.bufftriggertagid()
    }
    get BuffTriggerActionName()
    {

        return this.bufftriggeractionname()
    }
    get BuffTagId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bufftagidLength(); this.bufftagid, this)
    }
    get Quality()
    {

        return this.quality()
    }
    get BuffIcon()
    {

        return this.bufficon()
    }
    get ButtonIcon()
    {

        return this.buttonicon()
    }
    get BuffDesc()
    {

        return this.buffdesc()
    }
    get BuffDescParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.buffdescparamLength(); this.buffdescparam, this)
    }
    get BuffDescSimple()
    {

        return this.buffdescsimple()
    }
    get BuffName()
    {

        return this.buffname()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRogueWeeklyBuffPool(t, i)
    {

        return (i || new RogueWeeklyBuffPool).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    relatedartifactid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buffid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readFloat64(this.z7 + t) : 0
    }
    GetPeridsAt(t)
    {

        return this.perids(t)
    }
    perids(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    peridsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    peridsArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    bufftype()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 3
    }
    bufftriggertagid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bufftriggeractionname(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetBufftagidAt(t)
    {

        return this.bufftagid(t)
    }
    bufftagid(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    bufftagidLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bufftagidArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    quality()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 3
    }
    bufficon(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    buttonicon(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    buffdesc(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetBuffdescparamAt(t)
    {

        return this.buffdescparam(t)
    }
    buffdescparam(t, i)
    {

        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    buffdescparamLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    buffdescsimple(t)
    {

        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    buffname(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.RogueWeeklyBuffPool = RogueWeeklyBuffPool;
//# sourceMappingURL=RogueWeeklyBuffPool.js.map
