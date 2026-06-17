"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueHotEntryGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RogueHotEntryGroup
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get GroupId()
    {

        return this.groupid()
    }
    get Group1()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.group1Length(); this.group1, this)
    }
    get Group2()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.group2Length(); this.group2, this)
    }
    get Group3()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.group3Length(); this.group3, this)
    }
    get Rate()
    {

        return this.rate()
    }
    get RateColor()
    {

        return this.ratecolor()
    }
    get SettleIcon()
    {

        return this.settleicon()
    }
    get SettleTextColor()
    {

        return this.settletextcolor()
    }
    get SettleAudioState()
    {

        return this.settleaudiostate()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRogueHotEntryGroup(t, s)
    {

        return (s || new RogueHotEntryGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    groupid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetGroup1At(t)
    {

        return this.group1(t)
    }
    group1(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    group1Length()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    group1Array()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetGroup2At(t)
    {

        return this.group2(t)
    }
    group2(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    group2Length()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    group2Array()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetGroup3At(t)
    {

        return this.group3(t)
    }
    group3(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    group3Length()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    group3Array()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    rate()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ratecolor(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    settleicon(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    settletextcolor(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    settleaudiostate()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
}
exports.RogueHotEntryGroup = RogueHotEntryGroup;
//# sourceMappingURL=RogueHotEntryGroup.js.map
