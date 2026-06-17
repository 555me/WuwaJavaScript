"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoDeathrattle = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoDeathrattle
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
    get SpawnDropProbability()
    {

        return this.spawndropprobability()
    }
    get SpawnMonsters()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.spawnmonstersLength(); this.spawnmonsters, this)
    }
    get SpawnEntityRadius()
    {

        return this.spawnentityradius()
    }
    get SpawnEntityDelay()
    {

        return this.spawnentitydelay()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsKurotatoDeathrattle(t, s)
    {

        return (s || new KurotatoDeathrattle).__init(t.readInt32(t.position()) + t.position(), t)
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
    spawndropprobability()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 100
    }
    GetSpawnmonstersAt(t)
    {

        return this.spawnmonsters(t)
    }
    spawnmonsters(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    spawnmonstersLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    spawnmonstersArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    spawnentityradius()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 100
    }
    spawnentitydelay()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
}
exports.KurotatoDeathrattle = KurotatoDeathrattle;
//# sourceMappingURL=KurotatoDeathrattle.js.map
