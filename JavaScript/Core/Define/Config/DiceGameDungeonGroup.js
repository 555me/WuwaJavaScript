"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameDungeonGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameDungeonGroup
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
    get NpcId()
    {
        return this.npcid()
    }
    get ChallengeType()
    {
        return this.challengetype()
    }
    get InsList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.inslistLength(); this.inslist, this)
    }
    get UnlockCondition()
    {
        return this.unlockcondition()
    }
    get RecommandRank()
    {
        return this.recommandrank()
    }
    get UnlockDesc()
    {
        return this.unlockdesc()
    }
    get ChallengeCostItemId()
    {
        return this.challengecostitemid()
    }
    get FirstClearDropId()
    {
        return this.firstcleardropid()
    }
    get SceneType()
    {
        return this.scenetype()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDiceGameDungeonGroup(t, i)
    {
        return (i || new DiceGameDungeonGroup).__init(t.readInt32(t.position()) + t.position(), t)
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
    npcid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    challengetype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInslistAt(t)
    {
        return this.inslist(t)
    }
    inslist(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    inslistLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    inslistArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    unlockcondition()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommandrank()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockdesc(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    challengecostitemid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    firstcleardropid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scenetype()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DiceGameDungeonGroup = DiceGameDungeonGroup;
//# sourceMappingURL=DiceGameDungeonGroup.js.map
