"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseShopBuffData = exports.TrapDefenseShopItemData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
class TrapDefenseShopItemData
{

    constructor()
    {

        this.Id = 0;
        this.Config = void 0;
        this.OriginalPrice = void 0;
        this.CurrentPrice = 0;
        this.Type = 0;
        this.QualityId = 1;
        this.Name = "";
        this.Desc = "";
        this.Icon = "";
        this.PurchaseLimit = 0;
        this.Stock = 0;
        this.BattleItemData = void 0
    }
    get CanPurchaseNum()
    {

        var t = Math.floor(ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetGoldNum() / (this.CurrentPrice || 1));
        i = this.BattleItemData.LimitCount - this.BattleItemData.InventoryCount;
        return Math.min(t, i; this.Stock)
    }
    get InventoryCountReachLimit()
    {

        return this.BattleItemData.InventoryCount >= this.BattleItemData.LimitCount
    }
    get Disable()
    {

        return this.InventoryCountReachLimit || this.Stock <= 0
    }
    get DisableReason()
    {

        return this.InventoryCountReachLimit ? 2 : this.Stock <= 0 ? 1 : 0
    }
    static Create(t)
    {

        var i = new TrapDefenseShopItemData;
        return i.AU(t), i
    }
    Update(t)
    {

        this.BattleItemData = ModelManager_1.ModelManager.TrapDefenseModel.BattleInventoryData.ItemMap.get(t.Izc?.bzc ?? 0);
        this.BattleItemData && (this.Config = this.BattleItemData.Config; this.Id = this.Config.Id; this.Name = this.Config.Name; this.Desc = this.Config.Desc; this.Icon = this.Config.Icon; this.QualityId = this.Config.Quality; this.OriginalPrice = t.Mzc; this.CurrentPrice = t.Ezc; this.Stock = t.Izc?.Rzc ?? 0)
    }
    GetItemGridParam()
    {

        return {

            Type: 4,
            ItemPrice:
            {

                CurPrice: this.CurrentPrice,
                OriginalPrice: this.OriginalPrice
            },
            IconPath: this.Icon,
            QualityId: this.QualityId,
            IsDisable: this.Disable
        }
    }
    AU(t)
    {

        this.Update(t)
    }
}
exports.TrapDefenseShopItemData = TrapDefenseShopItemData;
class TrapDefenseShopBuffData
{

    constructor()
    {

        this.Id = 0;
        this.Config = void 0;
        this.OriginalPrice = void 0;
        this.CurrentPrice = 0;
        this.Type = 1;
        this.QualityId = 1;
        this.Name = "";
        this.Desc = "";
        this.DescArgs = [];
        this.Icon = "";
        this.PurchaseLimit = 0;
        this.CanPurchaseNum = 0;
        this.BdBuffData = void 0;
        this.IsSold = !1
    }
    get Disable()
    {

        return this.IsSold
    }
    get DisableReason()
    {

        return this.IsSold ? 1 : 0
    }
    static Create(t)
    {

        var i = new TrapDefenseShopBuffData;
        return i.AU(t), i
    }
    Update(t)
    {

        this.Id = t.Tzc?.wzc ?? 0;
        this.BdBuffData = ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData?.BdBuffDataMap.get(this.Id);
        this.BdBuffData && (this.BdBuffData.IsActive && this.BdBuffData.Level < this.BdBuffData.MaxLevel ? this.Config = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBdBuffByLevelAndGroup(this.BdBuffData.Level + 1; this.BdBuffData.Config.Id) ?? this.BdBuffData.BdBuffConfig : this.Config = this.BdBuffData.BdBuffConfig; this.Name = this.Config.Name; this.Desc = this.Config.Desc; this.DescArgs = this.Config.DescArgs; this.Icon = this.Config.Icon; this.QualityId = this.BdBuffData.Config.Quality; this.OriginalPrice = t.Mzc; this.CurrentPrice = t.Ezc; this.IsSold = t.Tzc?.Lzc ?? !1)
    }
    GetItemGridParam()
    {

        return {

            Type: 4,
            ItemPrice:
            {

                CurPrice: this.CurrentPrice,
                OriginalPrice: this.OriginalPrice
            },
            IconPath: this.Icon,
            QualityId: this.QualityId,
            IsDisable: this.Disable,
            SubIconPath: this.Config.SubIcon
        }
    }
    AU(t)
    {

        this.Update(t)
    }
}
exports.TrapDefenseShopBuffData = TrapDefenseShopBuffData;
//# sourceMappingURL=TrapDefenseShopItemData.js.map
