"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestBranchPageConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntVector2D_1 = require("./SubType/IntVector2D");
class QuestBranchPageConfig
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
    get Branch()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.branchLength(); this.branch, this)
    }
    get QuestNodes()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.questnodesLength(); this.questnodes, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsQuestBranchPageConfig(t, s)
    {
        return (s || new QuestBranchPageConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBranchAt(t)
    {
        return this.branch(t)
    }
    branch(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    branchLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    branchArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetQuestnodesAt(t, s)
    {
        return this.questnodes(t)
    }
    questnodes(t, s)
    {
        var e = this.J7.__offset(this.z7, 8);
        return e ? (s || new IntVector2D_1.IntVector2D).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    questnodesLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.QuestBranchPageConfig = QuestBranchPageConfig;
//# sourceMappingURL=QuestBranchPageConfig.js.map
