"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameNewPlayer = void 0;
class DiceGameNewPlayer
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
    get PlayerHp()
    {
        return this.playerhp()
    }
    get PlayerRank()
    {
        return this.playerrank()
    }
    get PlayerPreset()
    {
        return this.playerpreset()
    }
    get PlayerThrow()
    {
        return this.playerthrow()
    }
    get NpcHp()
    {
        return this.npchp()
    }
    get NpcRank()
    {
        return this.npcrank()
    }
    get NpcPreset()
    {
        return this.npcpreset()
    }
    get NpcThrow()
    {
        return this.npcthrow()
    }
    get NpcGrab()
    {
        return this.npcgrab()
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsDiceGameNewPlayer(t, r)
    {
        return (r || new DiceGameNewPlayer).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    playerhp()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    playerrank()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    playerpreset()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    playerthrow()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    npchp()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    npcrank()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    npcpreset()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    npcthrow()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    npcgrab()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DiceGameNewPlayer = DiceGameNewPlayer;
//# sourceMappingURL=DiceGameNewPlayer.js.map
