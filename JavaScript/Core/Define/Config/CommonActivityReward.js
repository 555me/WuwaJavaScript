"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonActivityReward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class CommonActivityReward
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
    get BpExpItemId()
    {
        return this.bpexpitemid()
    }
    get BpGroup()
    {
        return this.bpgroup()
    }
    get BpPreviewLimitRewardList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.bppreviewlimitrewardlistLength(); this.bppreviewlimitrewardlist, this)
    }
    get BpPreviewRewardList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.bppreviewrewardlistLength(); this.bppreviewrewardlist, this)
    }
    get TaskGroup()
    {
        return this.taskgroup()
    }
    get TaskGroupList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.taskgrouplistLength(); this.taskgrouplist, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsCommonActivityReward(t, i)
    {
        return (i || new CommonActivityReward).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bpexpitemid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bpgroup()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBppreviewlimitrewardlistAt(t)
    {
        return this.bppreviewlimitrewardlist(t)
    }
    bppreviewlimitrewardlist(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    bppreviewlimitrewardlistLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bppreviewlimitrewardlistArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBppreviewrewardlistAt(t)
    {
        return this.bppreviewrewardlist(t)
    }
    bppreviewrewardlist(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    bppreviewrewardlistLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bppreviewrewardlistArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    taskgroup()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTaskgrouplistAt(t)
    {
        return this.taskgrouplist(t)
    }
    taskgrouplist(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    taskgrouplistLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    taskgrouplistArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.CommonActivityReward = CommonActivityReward;
//# sourceMappingURL=CommonActivityReward.js.map
