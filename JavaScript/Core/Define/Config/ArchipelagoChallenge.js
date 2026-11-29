"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ArchipelagoChallenge = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ArchipelagoChallenge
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
    get LevelPlayId()
    {
        return this.levelplayid()
    }
    get Name()
    {
        return this.name()
    }
    get NeedScore()
    {
        return this.needscore()
    }
    get Reward()
    {
        return this.reward()
    }
    get ScoreText()
    {
        return this.scoretext()
    }
    get JumpId()
    {
        return this.jumpid()
    }
    get ConditionalJumpId()
    {
        return this.conditionaljumpid()
    }
    get UnlockTravelLevel()
    {
        return this.unlocktravellevel()
    }
    get UnlockQuestId()
    {
        return this.unlockquestid()
    }
    get LockTips()
    {
        return this.locktips()
    }
    get ClassificationId()
    {
        return this.classificationid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsArchipelagoChallenge(t, i)
    {
        return (i || new ArchipelagoChallenge).__init(t.readInt32(t.position()) + t.position(), t)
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
    levelplayid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    needscore()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    reward()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scoretext(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    jumpid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditionaljumpid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlocktravellevel()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockquestid()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    locktips(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    classificationid()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.ArchipelagoChallenge = ArchipelagoChallenge;
//# sourceMappingURL=ArchipelagoChallenge.js.map
