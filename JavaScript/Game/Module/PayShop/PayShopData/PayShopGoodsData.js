"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PayShopGoodsData = void 0;
const LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem");
Log_1 = require("../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
LevelGeneralCommons_1 = require("../../../LevelGamePlay/LevelGeneralCommons");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
ItemDefines_1 = require("../../Item/Data/ItemDefines");
PayShopDefine_1 = require("../PayShopDefine");
PayShopGoodsPrice_1 = require("./PayShopGoodsPrice");
class PayShopGoodsData
{
    constructor()
    {
        this.Id = 0;
        this.TabId = 0;
        this.ShopId = 0;
        this.ItemId = 0;
        this.ShopItemQuality = 0;
        this.ItemCount = 0;
        this.Locked = !1;
        this.yFi = !0;
        this.BuyLimit = 0;
        this.OnceBuyLimit = 0;
        this.BoughtCount = 0;
        this.Price = new PayShopGoodsPrice_1.PayShopGoodsPrice;
        this.UpdateType = 0;
        this.ShopItemType = 0;
        this.BeginTime = 0;
        this.EndTime = 0;
        this.BeginPromotionTime = 0;
        this.EndPromotionTime = 0;
        this.UpdateTime = 0;
        this.LabelId = 0;
        this.LabelBeginTime = 0;
        this.LabelEndTime = 0;
        this.Sort = 0;
        this.DiscountSort = 0;
        this.Show = !0;
        this.PromotionShow = 0;
        this.he = "";
        this.StageImage = "";
        this.IFi = 0;
        this.OBn = "";
        this.Kjs = !1;
        this.UnFinishedCondition = void 0;
        this.LimitBuyConditionId = 0;
        this.WZa = !1;
        this.ww0 = 0;
        this.yhh = "";
        this.gK1 = [];
        this.CloudGameTime = 0;
        this.CloudGameIcon = "";
        this.CloudGameDesc = "";
        this.pk = 0;
        this.ShowStageImage = "";
        this.DisclaimerText = "";
        this.ShowRecommendTag = !1;
        this.IsShowHaveNum = !1;
        this.IsBuyMaxButton = !1;
        this.PayPackageType = void 0;
        this.ConfirmLimitCount = 0
    }
    Phrase(t)
    {
        this.Id = t.s5n;
        this.TabId = t.mBs;
        this.ShopId = t.tjn;
        this.ItemId = t.L8n;
        this.ShopItemQuality = t.ATs;
        this.ItemCount = t.n9n;
        this.Locked = t.pBs;
        this.yFi = t.LBs;
        this.BuyLimit = t.dBs;
        this.OnceBuyLimit = t.kYC;
        this.LimitBuyConditionId = t.GH1;
        this.BoughtCount = t.X7n;
        this.Price.Phrase(t.MBs);
        this.gK1 = t._51;
        this.BeginTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.cps));
        this.EndTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.dps));
        var i = t.w6n;
        if (0 < i)
        {
            var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(i);
            if (!e) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Shop", 72, "活动商品对应的活动数据为空", ["goodsId";
this.Id], ["activityId", i]));
            this.EndTime = e.EndShowTime
        }
        this.BeginPromotionTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.SBs));
        this.EndPromotionTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.EBs));
        this.UpdateTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.Lxs));
        this.UpdateType = Number(t.OAs);
        this.ShopItemType = Number(t.yBs);
        this.pk = Number(MathUtils_1.MathUtils.LongToBigInt(t.JT_));
        this.LabelId = t.uLu;
        this.LabelBeginTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.IBs));
        this.LabelEndTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.TBs));
        this.Sort = t.cBs;
        this.DiscountSort = t.VWC;
        this.PromotionShow = t.cLu;
        this.Kjs = t.iXc;
        this.WZa = t.zb_;
        this.StageImage = t._Bs;
        this.ShowStageImage = t.h2u;
        this.Show = t.mJc;
        this.DisclaimerText = t.Wzd;
        this.ShowRecommendTag = t.S9u;
        this.IsShowHaveNum = t.kBp;
        this.IsBuyMaxButton = t.qBp;
        this.ConfirmLimitCount = t.CHv;
        this.MFi();
        this.bw0()
    }
    GetIfCanBuy()
    {
        if (this.IfRoleCallBackItem()) return !(!this.IfHaveRoleCallBackItemNeedRole() || !this.IfCanResonant());
        if (this.IfRoleItem()) return this.IfCanBuyRoleItem();
        if (this.CheckIfMonthCardItem() && !ModelManager_1.ModelManager.MonthCardModel.CheckMonthCardIfCanBuy()) return !1;
        return !!this.yFi
    }
    GetCanBuyValue()
    {
        return this.yFi
    }
    IfRoleItem()
    {
        return 1 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(this.ItemId)
    }
    IfRoleCallBackItem()
    {
        var t = this.GetItemConfig();
        return !!t && !!t.ShowTypes && t.ShowTypes.includes(30)
    }
    IfCanBuyRoleItem()
    {
        return !ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.ItemId) || 0 < ModelManager_1.ModelManager.RoleModel.GetRoleLeftResonantCountWithInventoryItem(this.ItemId)
    }
    IfHaveRoleCallBackItemNeedRole()
    {
        if (this.IfRoleCallBackItem())
        {
            var t = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(this.ItemId)[0];
            if (void 0 === ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(t)) return !1
        }
        return !0
    }
    IfCanResonant()
    {
        if (this.IfRoleCallBackItem())
        {
            var t = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(this.ItemId)[0];
            if (ModelManager_1.ModelManager.RoleModel.GetRoleLeftResonantCountWithInventoryItem(t) <= 0) return !1
        }
        return !0
    }
    GetBuyConditionId()
    {
        return 1 === this.IFi ? this.UnFinishedCondition && 0 < this.UnFinishedCondition.length ? this.UnFinishedCondition[0] : 0 : this.LimitBuyConditionId
    }
    GetUnFinishConditionText()
    {
        if (this.IfRoleCallBackItem())
        {
            if (!this.IfHaveRoleCallBackItemNeedRole()) return MultiTextLang_1.configMultiTextLang.GetLocalTextNew("DontHaveRole");
            if (!this.IfCanResonant()) return MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RoleBrenchItemMax")
        }
        var t;
        return this.IfRoleItem() ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RoleBrenchItemMax") : this.CheckIfMonthCardItem() ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_MonthlyCardMax_Text") : 0 !== (t = this.GetBuyConditionId()) ? (t = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t) ?? "", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t)) : ""
    }
    CheckIfMonthCardItem()
    {
        return this.Id === ConfigManager_1.ConfigManager.PayShopConfig.GetMonthCardShopId()
    }
    MFi()
    {
        let t = "";
        var i;
        "" === t && (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.ItemId).Name)), 1 < this.ItemCount && (i = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("GoodsName"); i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i); t = StringUtils_1.StringUtils.Format(i, t; this.ItemCount.toString()));
        this.OBn = LanguageSystem_1.LanguageSystem.PackageLanguage;
        this.he = t
    }
    PhraseFromPayPackageData(t)
    {
        this.Id = t.Id;
        this.ItemId = t.ItemId;
        this.ItemCount = t.ItemCount;
        this.Locked = t.IsLock;
        this.yFi = t.IsCanBuy;
        this.BuyLimit = t.BuyLimit;
        this.BoughtCount = t.BoughtCount;
        this.Price.Id = t.PayId;
        this.BeginTime = t.BeginTime;
        this.EndTime = t.EndTime;
        this.UpdateTime = t.UpdateTime;
        this.pk = t.LastUpdateTime;
        this.UpdateType = t.UpdateType;
        this.ShopItemType = 1;
        this.LabelId = t.LabelId;
        this.LabelBeginTime = 0;
        this.LabelEndTime = 0;
        this.Sort = t.Sort;
        this.PromotionShow = 0;
        this.TabId = t.TabId;
        this.StageImage = t.StageImage;
        this.ShowStageImage = t.ShowStageImage;
        this.IFi = 1;
        this.WZa = t.IsRemind;
        this.ww0 = t.VersionGroupId;
        this.CloudGameTime = t.CloudGameTime;
        this.CloudGameIcon = t.CloudGameIcon;
        this.CloudGameDesc = t.CloudGameDesc;
        this.PayPackageType = t.Type, 0 < t.BuyCondition && (this.UnFinishedCondition = []; this.UnFinishedCondition.push(t.BuyCondition));
        this.yhh = t.ProductId;
        this.DisclaimerText = t.DisclaimerText, ModelManager_1.ModelManager.RechargeModel.SetRechargeInfo(t.PayId, t.Amount, t.ProductId);
        this.he = t.GetName();
        this.bw0()
    }
    PhraseFromTempData(t, i)
    {
        this.ItemId = t;
        this.ItemCount = i;
        this.IFi = -1;
        i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t);
        this.he = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name)
    }
    GetItemConfig()
    {
        return ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.ItemId)
    }
    GetGoodsName(t)
    {
        return this.OBn !== LanguageSystem_1.LanguageSystem.PackageLanguage && this.MFi();
        this.he
    }
    IfMayReSell()
    {
        if (0 !== this.UpdateType && 4 !== this.UpdateType)
        {
            if (0 === Number(this.EndTime)) return !0;
            if (Number(this.UpdateTime) < Number(this.EndTime)) return !0
        }
        return !1
    }
    InLabelShowTime()
    {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return 0 !== this.LabelId && (0 < this.LabelBeginTime && t >= Number(this.LabelBeginTime) && 0 === this.LabelEndTime || 0 === this.LabelBeginTime && 0 === this.LabelEndTime || Number(this.LabelEndTime) > t && t >= Number(this.LabelBeginTime))
    }
    GetSortValue()
    {
        return this.Nsp() ? this.DiscountSort : this.Sort
    }
    Nsp()
    {
        return !(!this.HasDiscount() || 0 === this.DiscountSort || !this.GetIfCanBuy() || 0 === this.GetRemainingCount() || this.IsDirect())
    }
    IsWeeklyRefresh()
    {
        return 0 !== this.UpdateType && 4 !== this.UpdateType
    }
    SetShowAfterSoldOut(t)
    {
        this.Kjs = t
    }
    IfShowAfterSoldOut()
    {
        return this.Kjs
    }
    HasDiscount()
    {
        var t, i;
        return !(this.Price.PromotionCount <= 0) && (i = TimeUtil_1.TimeUtil.GetServerTime(); 0 === this.EndPromotionTime && 0 === this.BeginPromotionTime || 0 === this.EndPromotionTime && 0 < this.BeginPromotionTime && i >= Number(this.BeginPromotionTime) || (t = TimeUtil_1.TimeUtil.IsExceededServerTime(this.EndPromotionTime); i = Number(this.EndPromotionTime) > i && i >= Number(this.BeginPromotionTime), t && i))
    }
    GetOriginalPrice()
    {
        if (this.HasDiscount()) return this.Price.Count
    }
    GetDiscount()
    {
        return 0 < this.PromotionShow ? this.PromotionShow / 100 : this.Price.GetDiscount()
    }
    GetDiscountNew()
    {
        return 0 < this.PromotionShow ? this.PromotionShow / 100 : this.Price.GetDiscountNew()
    }
    GetRemainingCount()
    {
        return this.BuyLimit - this.BoughtCount
    }
    GetRemainingTextId()
    {
        return PayShopDefine_1.payShopUpdateTypeTextId[this.UpdateType]
    }
    HasBuyLimit()
    {
        return 0 < this.BuyLimit
    }
    HasOnceBuyLimit()
    {
        return 0 < this.OnceBuyLimit
    }
    SetUnLock()
    {
        this.Locked = !1
    }
    IsDirect()
    {
        return 1 === this.ShopItemType
    }
    GetNowPrice()
    {
        return this.HasDiscount() ? this.Price.PromotionCount : this.Price.Count
    }
    IsShowInShop()
    {
        return 0 === this.IFi ? this.Show && !this.Locked : 1 !== this.IFi || !this.Locked
    }
    IfPayGift()
    {
        return 1 === this.IFi
    }
    GetGiftId()
    {
        let t = void 0;
        var i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.ItemId);
        return t = 11 === i.ItemType ? (t = i.Parameters.get(ItemDefines_1.EItemFunctionType.ManualOpenGift)) || i.Parameters.get(ItemDefines_1.EItemFunctionType.AutoOpenGift) : t
    }
    GetRewardItemType()
    {
        return ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.ItemId).ItemType
    }
    GetProductId()
    {
        return this.yhh
    }
    GetIfNeedRemind()
    {
        if (0 < this.ww0)
        {
            const e = this.Pw0();
            var t = e.Get(this.Id);
            return this.WZa && t !== this.ww0
        }
        let i = !0;
        if (1 !== this.IFi && (t = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoById(this.ShopId); i = !!t && t.EnableServerRedDot), !i) return !1;
        const e = this.Aw0();
        var t = e.Get(this.Id);
        t = void 0 === t ? void 0 : t >>> 0;
        s = Math.floor(this.pk / PayShopDefine_1.MS_PER_SECOND);
        h = Math.floor(this.UpdateTime / PayShopDefine_1.MS_PER_SECOND);
        if (0 < this.pk && void 0 !== t)
        {
            if (0 < t && s < t && t < h) return !1
        }
        else if (void 0 !== t && 0 < t) return !1;
        return this.WZa
    }
    SaveRemindState(t)
    {
        if (0 < this.ww0)
        {
            const r = this.Pw0();
            return r.Get(this.Id) === this.ww0 ? -1 : (r.Set(this.Id; this.ww0), 0)
        }
        let i = !0;
        if (1 !== this.IFi && (e = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoById(this.ShopId); i = !!e && e.EnableServerRedDot), i)
        {
            const r = this.Aw0();
            var e = r.Get(this.Id);
            e = void 0 === e ? void 0 : e >>> 0;
            s = Math.floor(this.pk / PayShopDefine_1.MS_PER_SECOND);
            h = Math.floor(this.UpdateTime / PayShopDefine_1.MS_PER_SECOND);
            if (0 === this.pk)
            {
                if (void 0 !== e && 0 < e) return -1
            }
            else if (void 0 !== e && s < e && e < h) return -1;
            s = Math.floor(t / PayShopDefine_1.MS_PER_SECOND);
            r.Set(this.Id, 0 | s)
        }
        return 0
    }
    Pw0()
    {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_VersionPayGiftRedDot)
    }
    Aw0()
    {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_NormalPayGiftRedDot)
    }
    bw0()
    {
        0 < this.ww0 && 0 !== this.UpdateType && Log_1.Log.CheckError() && Log_1.Log.Error("Shop", 107, "版本礼包不应同时配置周期刷新", ["goodsId";
this.Id], ["versionGroupId";
this.ww0], ["updateType";
this.UpdateType])
    }
    GetCouponList()
    {
        var t = [];
        for (const i of this.gK1) 0 < i && t.push(i);
        return t
    }
}
exports.PayShopGoodsData = PayShopGoodsData;
//# sourceMappingURL=PayShopGoodsData.js.map
