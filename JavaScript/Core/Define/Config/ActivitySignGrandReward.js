"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySignGrandReward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ActivitySignGrandReward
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
    get GrandRewardIndex()
    {
        return this.grandrewardindex()
    }
    get GrandSourcePath()
    {
        return this.grandsourcepath()
    }
    get PreviewType()
    {
        return this.previewtype()
    }
    get PreviewList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.previewlistLength(); this.previewlist, this)
    }
    get GrandTitle()
    {
        return this.grandtitle()
    }
    get GrandDesc()
    {
        return this.granddesc()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsActivitySignGrandReward(t, i)
    {
        return (i || new ActivitySignGrandReward).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    grandrewardindex()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
    grandsourcepath(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    previewtype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPreviewlistAt(t)
    {
        return this.previewlist(t)
    }
    previewlist(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    previewlistLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    previewlistArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    grandtitle(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    granddesc(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.ActivitySignGrandReward = ActivitySignGrandReward;
//# sourceMappingURL=ActivitySignGrandReward.js.map
