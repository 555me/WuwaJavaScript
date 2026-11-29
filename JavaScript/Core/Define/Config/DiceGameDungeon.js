"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameDungeon = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameDungeon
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
    get GroupId()
    {
        return this.groupid()
    }
    get Rank()
    {
        return this.rank()
    }
    get ChallengeCostItemId()
    {
        return this.challengecostitemid()
    }
    get EnemyHpList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.enemyhplistLength(); this.enemyhplist, this)
    }
    get WeatherId()
    {
        return this.weatherid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDiceGameDungeon(t, i)
    {
        return (i || new DiceGameDungeon).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rank()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    challengecostitemid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetEnemyhplistAt(t)
    {
        return this.enemyhplist(t)
    }
    enemyhplist(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    enemyhplistLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    enemyhplistArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    weatherid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DiceGameDungeon = DiceGameDungeon;
//# sourceMappingURL=DiceGameDungeon.js.map
