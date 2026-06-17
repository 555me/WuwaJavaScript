"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballDeathrattle = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PinballDeathrattle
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
    get Type()
    {

        return this.type()
    }
    get SpawnDrops()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.spawndropsLength(); this.spawndrops, this)
    }
    get SpawnDropWeights()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.spawndropweightsLength(); this.spawndropweights, this)
    }
    get BuffIdList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.buffidlistLength(); this.buffidlist, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPinballDeathrattle(t, s)
    {

        return (s || new PinballDeathrattle).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetSpawndropsAt(t)
    {

        return this.spawndrops(t)
    }
    spawndrops(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    spawndropsLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    spawndropsArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSpawndropweightsAt(t)
    {

        return this.spawndropweights(t)
    }
    spawndropweights(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    spawndropweightsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    spawndropweightsArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBuffidlistAt(t)
    {

        return this.buffidlist(t)
    }
    buffidlist(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    buffidlistLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    buffidlistArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.PinballDeathrattle = PinballDeathrattle;
//# sourceMappingURL=PinballDeathrattle.js.map
