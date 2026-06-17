"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringFestival = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SpringFestival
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
    get InstanceId()
    {

        return this.instanceid()
    }
    get ScoreItemId()
    {

        return this.scoreitemid()
    }
    get ShopId()
    {

        return this.shopid()
    }
    get ShopNpcEntityId()
    {

        return this.shopnpcentityid()
    }
    get SpareShopNpcEntityId()
    {

        return this.spareshopnpcentityid()
    }
    get ShopNpcName()
    {

        return this.shopnpcname()
    }
    get ShopNpcSpeak()
    {

        return this.shopnpcspeak()
    }
    get ShopNpcStartMontage()
    {

        return this.shopnpcstartmontage()
    }
    get VisionSkinItemId()
    {

        return this.visionskinitemid()
    }
    get TrackRewardIconPath()
    {

        return this.trackrewardiconpath()
    }
    get EntityWhiteList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.entitywhitelistLength(); this.entitywhitelist, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSpringFestival(t, i)
    {

        return (i || new SpringFestival).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instanceid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scoreitemid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopnpcentityid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    spareshopnpcentityid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopnpcname(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    shopnpcspeak(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    shopnpcstartmontage(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    visionskinitemid()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    trackrewardiconpath(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetEntitywhitelistAt(t)
    {

        return this.entitywhitelist(t)
    }
    entitywhitelist(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    entitywhitelistLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    entitywhitelistArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.SpringFestival = SpringFestival;
//# sourceMappingURL=SpringFestival.js.map
