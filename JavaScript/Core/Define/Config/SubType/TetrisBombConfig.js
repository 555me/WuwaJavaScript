"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TetrisBombConfig = void 0;
class TetrisBombConfig
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get BombProbability()
    {
        return this.bombprobability()
    }
    get SuperBombProbability()
    {
        return this.superbombprobability()
    }
    get AllBombProbability()
    {
        return this.allbombprobability()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTetrisBombConfig(t, i)
    {
        return (i || new TetrisBombConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    bombprobability()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    superbombprobability()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    allbombprobability()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TetrisBombConfig = TetrisBombConfig;
//# sourceMappingURL=TetrisBombConfig.js.map
