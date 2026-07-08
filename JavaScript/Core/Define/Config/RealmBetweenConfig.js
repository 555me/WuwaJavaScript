"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RealmBetweenConfig = void 0;
class RealmBetweenConfig
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get MaxLevel()
    {
        return this.maxlevel()
    }
    get ExpItemId()
    {
        return this.expitemid()
    }
    get FinalRewardId()
    {
        return this.finalrewardid()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRealmBetweenConfig(t, e)
    {
        return (e || new RealmBetweenConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxlevel()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    expitemid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finalrewardid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RealmBetweenConfig = RealmBetweenConfig;
//# sourceMappingURL=RealmBetweenConfig.js.map
