"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AdventureTaskV2 = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntString_1 = require("./SubType/DicIntString");
class AdventureTaskV2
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
    get TaskText()
    {
        return this.tasktext()
    }
    get ChapterId()
    {
        return this.chapterid()
    }
    get DropId()
    {
        return this.dropid()
    }
    get JumpTo()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.jumptoLength(); this.jumptoKey; this.jumptoValue, this)
    }
    jumptoKey(t)
    {
        return this.jumpto(t)?.key()
    }
    jumptoValue(t)
    {
        return this.jumpto(t)?.value()
    }
    get TaskType()
    {
        return this.tasktype()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsAdventureTaskV2(t, i)
    {
        return (i || new AdventureTaskV2).__init(t.readInt32(t.position()) + t.position(), t)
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
    tasktext(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    chapterid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetJumptoAt(t, i)
    {
        return this.jumpto(t)
    }
    jumpto(t, i)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? (i || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    jumptoLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    tasktype()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
}
exports.AdventureTaskV2 = AdventureTaskV2;
//# sourceMappingURL=AdventureTaskV2.js.map
