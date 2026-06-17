"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchRarityData = void 0;
const GOLD_RARITY_ID = 4;
SPECIAL_RARITY_ID = 5;
class FloroRanchRarityData
{

    constructor(t)
    {

        this.Lo = void 0;
        this.Lo = t
    }
    get Id()
    {

        return this.Lo.Id
    }
    GetRarityName()
    {

        return this.Lo.Name
    }
    GetRarityColor()
    {

        return this.Lo.Color
    }
    GetRarityDetailCardBigBg()
    {

        return this.Lo.DetailCardBigBg
    }
    GetRarityDetailCardSmallBg()
    {

        return this.Lo.DetailCardSmallBg
    }
    GetRaritySmallBg()
    {

        return this.Lo.SmallCardBg
    }
    GetRarityShopItemBg()
    {

        return this.Lo.ShopCardBg
    }
    GetSelectTexture()
    {

        return this.Lo.SelectTexture
    }
    IsGoldRarity()
    {

        return this.Lo.Id === GOLD_RARITY_ID
    }
    IsSpecialRarity()
    {

        return this.Lo.Id === SPECIAL_RARITY_ID
    }
}
exports.FloroRanchRarityData = FloroRanchRarityData;
//# sourceMappingURL=FloroRanchRarityData.js.map
