"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffZone = void 0;
class SheriffZone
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
    get AnomalyFuncId()
    {
        return this.anomalyfuncid()
    }
    get QuestFuncId()
    {
        return this.questfuncid()
    }
    get ItemId()
    {
        return this.itemid()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get MapId()
    {
        return this.mapid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSheriffZone(t, i)
    {
        return (i || new SheriffZone).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    anomalyfuncid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questfuncid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SheriffZone = SheriffZone;
//# sourceMappingURL=SheriffZone.js.map
