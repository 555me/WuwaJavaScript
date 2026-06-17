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
    get RefDungeonIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.refdungeonidsLength(); this.refdungeonids, this)
    }
    get ReachableBlockIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.reachableblockidsLength(); this.reachableblockids, this)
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
    GetRefdungeonidsAt(t)
    {
        return this.refdungeonids(t)
    }
    refdungeonids(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    refdungeonidsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    refdungeonidsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetReachableblockidsAt(t)
    {
        return this.reachableblockids(t)
    }
    reachableblockids(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    reachableblockidsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    reachableblockidsArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.QuestRefMapBlockConfig = QuestRefMapBlockConfig;
//# sourceMappingURL=QuestRefMapBlockConfig.js.map
