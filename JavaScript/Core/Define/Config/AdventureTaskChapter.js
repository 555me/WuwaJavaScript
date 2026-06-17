"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AdventureTaskChapter = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class AdventureTaskChapter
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
    get Name()
    {

        return this.name()
    }
    get DropIds()
    {

        return this.dropids()
    }
    get UnLockCondition()
    {

        return this.unlockcondition()
    }
    get LevelUnlockCount()
    {

        return this.levelunlockcount()
    }
    get RewardUnlockCount()
    {

        return this.rewardunlockcount()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsAdventureTaskChapter(t, e)
    {

        return (e || new AdventureTaskChapter).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    dropids()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockcondition()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelunlockcount()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardunlockcount()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.AdventureTaskChapter = AdventureTaskChapter;
//# sourceMappingURL=AdventureTaskChapter.js.map
