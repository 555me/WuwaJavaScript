"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HeadIconEnergyBar = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class HeadIconEnergyBar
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
    get AttributeId()
    {

        return this.attributeid()
    }
    get PrefabPath()
    {

        return this.prefabpath()
    }
    get EffectCd()
    {

        return this.effectcd()
    }
    get PlayIncreaseEffect()
    {

        return this.playincreaseeffect()
    }
    get PlayDecreaseEffect()
    {

        return this.playdecreaseeffect()
    }
    get FormationVisible()
    {

        return this.formationvisible()
    }
    get Params()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.paramsLength(); this.params, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsHeadIconEnergyBar(t, s)
    {

        return (s || new HeadIconEnergyBar).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attributeid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    prefabpath(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    effectcd()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    playincreaseeffect()
    {

        var t = this.J7.__offset(this.z7, 14);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    playdecreaseeffect()
    {

        var t = this.J7.__offset(this.z7, 16);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    formationvisible()
    {

        var t = this.J7.__offset(this.z7, 18);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetParamsAt(t)
    {

        return this.params(t)
    }
    params(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    paramsLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    paramsArray()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.HeadIconEnergyBar = HeadIconEnergyBar;
//# sourceMappingURL=HeadIconEnergyBar.js.map
