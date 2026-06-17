"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguePokemon = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoguePokemon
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
    get PhantomItem()
    {

        return this.phantomitem()
    }
    get UnlockInst()
    {

        return this.unlockinst()
    }
    get UnlockTips()
    {

        return this.unlocktips()
    }
    get Quality()
    {

        return this.quality()
    }
    get PokemonIcon()
    {

        return this.pokemonicon()
    }
    get PokemonName()
    {

        return this.pokemonname()
    }
    get PokemonSettleIcon()
    {

        return this.pokemonsettleicon()
    }
    get PokemonSkillDesc()
    {

        return this.pokemonskilldesc()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoguePokemon(t, s)
    {

        return (s || new RoguePokemon).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    phantomitem()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockinst()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlocktips(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    quality()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    pokemonicon(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    pokemonname(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    pokemonsettleicon(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    pokemonskilldesc(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.RoguePokemon = RoguePokemon;
//# sourceMappingURL=RoguePokemon.js.map
