"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoActivityConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoActivityConfig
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
    get ScoreItem()
    {

        return this.scoreitem()
    }
    get CurrencyItemId()
    {

        return this.currencyitemid()
    }
    get UpgradeRewardCount()
    {

        return this.upgraderewardcount()
    }
    get ShopProductCount()
    {

        return this.shopproductcount()
    }
    get WeaponCount()
    {

        return this.weaponcount()
    }
    get DamageDefenseConst()
    {

        return this.damagedefenseconst()
    }
    get HarvestingParams()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.harvestingparamsLength(); this.harvestingparams, this)
    }
    get ConsecutiveKillMaxTimeInterval()
    {

        return this.consecutivekillmaxtimeinterval()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsKurotatoActivityConfig(t, i)
    {

        return (i || new KurotatoActivityConfig).__init(t.readInt32(t.position()) + t.position(), t)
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
    scoreitem()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    currencyitemid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    upgraderewardcount()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 4
    }
    shopproductcount()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 4
    }
    weaponcount()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 6
    }
    damagedefenseconst()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readFloat32(this.z7 + t) : 20
    }
    GetHarvestingparamsAt(t)
    {

        return this.harvestingparams(t)
    }
    harvestingparams(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    harvestingparamsLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    harvestingparamsArray()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    consecutivekillmaxtimeinterval()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 5
    }
}
exports.KurotatoActivityConfig = KurotatoActivityConfig;
//# sourceMappingURL=KurotatoActivityConfig.js.map
