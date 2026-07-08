"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewbieMainActTask = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class NewbieMainActTask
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
    get TabId()
    {
        return this.tabid()
    }
    get QuestId()
    {
        return this.questid()
    }
    get Quest()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.questLength(); this.quest, this)
    }
    get QuestType()
    {
        return this.questtype()
    }
    get Act()
    {
        return this.act()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsNewbieMainActTask(t, s)
    {
        return (s || new NewbieMainActTask).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tabid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetQuestAt(t)
    {
        return this.quest(t)
    }
    quest(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    questLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    questArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    questtype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    act()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.NewbieMainActTask = NewbieMainActTask;
//# sourceMappingURL=NewbieMainActTask.js.map
