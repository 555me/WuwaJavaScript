"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RealmBetweenPhantomGain = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RealmBetweenPhantomGain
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
    get MonsterInfoId()
    {
        return this.monsterinfoid()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get UnLockReward()
    {
        return this.unlockreward()
    }
    get Sort()
    {
        return this.sort()
    }
    get Name()
    {
        return this.name()
    }
    get TexPhantom()
    {
        return this.texphantom()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRealmBetweenPhantomGain(t, e)
    {
        return (e || new RealmBetweenPhantomGain).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    monsterinfoid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockreward()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sort()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    texphantom(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.RealmBetweenPhantomGain = RealmBetweenPhantomGain;
//# sourceMappingURL=RealmBetweenPhantomGain.js.map
