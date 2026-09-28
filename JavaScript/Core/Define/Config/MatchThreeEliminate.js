"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeEliminate = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MatchThreeEliminate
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
    get Shape()
    {
        return this.shape()
    }
    get MatchDir()
    {
        return this.matchdir()
    }
    get SpawnType()
    {
        return this.spawntype()
    }
    get SpawnExtraComponents()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.spawnextracomponentsLength(); this.spawnextracomponents, this)
    }
    get PieceEnergy()
    {
        return this.pieceenergy()
    }
    get PieceScore()
    {
        return this.piecescore()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMatchThreeEliminate(t, e)
    {
        return (e || new MatchThreeEliminate).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shape()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    matchdir()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    spawntype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSpawnextracomponentsAt(t)
    {
        return this.spawnextracomponents(t)
    }
    spawnextracomponents(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    spawnextracomponentsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    spawnextracomponentsArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    pieceenergy()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    piecescore()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MatchThreeEliminate = MatchThreeEliminate;
//# sourceMappingURL=MatchThreeEliminate.js.map
