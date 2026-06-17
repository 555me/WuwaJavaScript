"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseDeathrattle = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TrapDefenseDeathrattle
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
    get NearbyMonsterRadius()
    {

        return this.nearbymonsterradius()
    }
    get NearbyMonsterBuffs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.nearbymonsterbuffsLength(); this.nearbymonsterbuffs, this)
    }
    get PolluteRadius()
    {

        return this.polluteradius()
    }
    get PolluteCellCount()
    {

        return this.pollutecellcount()
    }
    get SpawnMonsters()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.spawnmonstersLength(); this.spawnmonsters, this)
    }
    get SpawnGoldenCoins()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.spawngoldencoinsLength(); this.spawngoldencoins, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTrapDefenseDeathrattle(t, s)
    {

        return (s || new TrapDefenseDeathrattle).__init(t.readInt32(t.position()) + t.position(), t)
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
    nearbymonsterradius()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetNearbymonsterbuffsAt(t)
    {

        return this.nearbymonsterbuffs(t)
    }
    nearbymonsterbuffs(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    nearbymonsterbuffsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    nearbymonsterbuffsArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    polluteradius()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    pollutecellcount()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSpawnmonstersAt(t)
    {

        return this.spawnmonsters(t)
    }
    spawnmonsters(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    spawnmonstersLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    spawnmonstersArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSpawngoldencoinsAt(t)
    {

        return this.spawngoldencoins(t)
    }
    spawngoldencoins(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    spawngoldencoinsLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    spawngoldencoinsArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.TrapDefenseDeathrattle = TrapDefenseDeathrattle;
//# sourceMappingURL=TrapDefenseDeathrattle.js.map
