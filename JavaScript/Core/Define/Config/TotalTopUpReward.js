"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpReward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TotalTopUpReward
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
    get PreviewFunction()
    {
        return this.previewfunction()
    }
    get ShowPreviewIcon()
    {
        return this.showpreviewicon()
    }
    get ShowRewardCount()
    {
        return this.showrewardcount()
    }
    get PreviewButtonRegistry()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.previewbuttonregistryLength(); this.previewbuttonregistry, this)
    }
    get MotorPreviewId()
    {
        return this.motorpreviewid()
    }
    get PreviewContentId()
    {
        return this.previewcontentid()
    }
    get ClaimFunction()
    {
        return this.claimfunction()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTotalTopUpReward(t, i)
    {
        return (i || new TotalTopUpReward).__init(t.readInt32(t.position()) + t.position(), t)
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
    previewfunction()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showpreviewicon()
    {
        var t = this.J7.__offset(this.z7, 10);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    showrewardcount()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPreviewbuttonregistryAt(t)
    {
        return this.previewbuttonregistry(t)
    }
    previewbuttonregistry(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    previewbuttonregistryLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    previewbuttonregistryArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    motorpreviewid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    previewcontentid(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    claimfunction()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TotalTopUpReward = TotalTopUpReward;
//# sourceMappingURL=TotalTopUpReward.js.map
