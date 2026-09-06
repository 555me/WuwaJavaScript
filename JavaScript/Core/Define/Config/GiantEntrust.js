"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantEntrust = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GiantEntrust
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
    get QuestId()
    {
        return this.questid()
    }
    get UnlockCondition()
    {
        return this.unlockcondition()
    }
    get AddValue()
    {
        return this.addvalue()
    }
    get ItemId()
    {
        return this.itemid()
    }
    get ItemId2()
    {
        return this.itemid2()
    }
    get EntrustDesc()
    {
        return this.entrustdesc()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsGiantEntrust(t, i)
    {
        return (i || new GiantEntrust).__init(t.readInt32(t.position()) + t.position(), t)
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
    questid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockcondition()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    addvalue()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemid2()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    entrustdesc(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.GiantEntrust = GiantEntrust;
//# sourceMappingURL=GiantEntrust.js.map
