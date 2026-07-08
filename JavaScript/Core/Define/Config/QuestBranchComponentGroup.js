"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestBranchComponentGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class QuestBranchComponentGroup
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
    get BranchComponents()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.branchcomponentsLength(); this.branchcomponents, this)
    }
    get ShownArea()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.shownareaLength(); this.shownarea, this)
    }
    get UnlockCondition()
    {
        return this.unlockcondition()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsQuestBranchComponentGroup(t, s)
    {
        return (s || new QuestBranchComponentGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBranchcomponentsAt(t)
    {
        return this.branchcomponents(t)
    }
    branchcomponents(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    branchcomponentsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    branchcomponentsArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetShownareaAt(t)
    {
        return this.shownarea(t)
    }
    shownarea(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    shownareaLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shownareaArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    unlockcondition()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.QuestBranchComponentGroup = QuestBranchComponentGroup;
//# sourceMappingURL=QuestBranchComponentGroup.js.map
