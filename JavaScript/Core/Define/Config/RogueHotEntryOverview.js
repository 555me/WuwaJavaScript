"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueHotEntryOverview = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RogueHotEntryOverview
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
    get Type()
    {

        return this.type()
    }
    get ParamShowPercent()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.paramshowpercentLength(); this.paramshowpercent, this)
    }
    get Desc()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descLength(); this.desc, this)
    }
    get SortId()
    {

        return this.sortid()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRogueHotEntryOverview(t, s)
    {

        return (s || new RogueHotEntryOverview).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetParamshowpercentAt(t)
    {

        return this.paramshowpercent(t)
    }
    paramshowpercent(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        return !!s && !!this.J7.readInt8(this.J7.__vector(this.z7 + s) + t)
    }
    paramshowpercentLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    paramshowpercentArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int8Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDescAt(t)
    {

        return this.desc(t)
    }
    desc(t, s)
    {

        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    descLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    sortid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RogueHotEntryOverview = RogueHotEntryOverview;
//# sourceMappingURL=RogueHotEntryOverview.js.map
