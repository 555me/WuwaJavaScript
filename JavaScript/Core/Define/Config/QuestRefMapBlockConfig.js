"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestRefMapBlockConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class QuestRefMapBlockConfig
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get QuestId()
    {
        return this.questid()
    }
    get MapBlockId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.mapblockidLength(); this.mapblockid, this)
    }
    get OnlineBranch()
    {
        return this.onlinebranch()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsQuestRefMapBlockConfig(t, s)
    {
        return (s || new QuestRefMapBlockConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    questid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetMapblockidAt(t)
    {
        return this.mapblockid(t)
    }
    mapblockid(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    mapblockidLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mapblockidArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    onlinebranch(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.QuestRefMapBlockConfig = QuestRefMapBlockConfig;
//# sourceMappingURL=QuestRefMapBlockConfig.js.map
