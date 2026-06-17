"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GiftPackageDetailsView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    LguiResourceManager_1 = require("../../../../Ui/LguiResourceManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../../../Item/Data/ItemDefines"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    PayShopFlySkinItem_1 = require("../../PayShopTab/TabItem/PayShopFlySkinItem"),
    PayShopItem_1 = require("../../PayShopTab/TabItem/PayShopItem"),
    PayShopOrnamentItem_1 = require("../../PayShopTab/TabItem/PayShopOrnamentItem"),
    PayShopSkinItem_1 = require("../../PayShopTab/TabItem/PayShopSkinItem"),
    GiftPackageMonthlyCardItem_1 = require("./GiftPackageMonthlyCardItem"),
    GiftPackageSupplyPackItem_1 = require("./GiftPackageSupplyPackItem"),
    giftItemRegistry = [{
        Check: e => e.CheckIfRoleSkinGoods(),
        Resource: "UiItem_ShopSkinItem",
        Create: () => new PayShopSkinItem_1.PayShopSkinItem
    }, {
        Check: e => e.CheckIfFlySkinGoods(),
        Resource: "UiItem_ShopSkinItem",
        Create: () => new PayShopFlySkinItem_1.PayShopFlySkinItem
    }, {
        Check: e => e.CheckIfOrnamentGoods(),
        Resource: "UiItem_ShopSkinItem",
        Create: () => new PayShopOrnamentItem_1.PayShopOrnamentItem
    }];
class GiftPackageDetailsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this._yl = void 0, this.jJp = void 0, this.Goods = void 0, this.GoodsData = void 0,
            this.ResellTimerId = void 0, this.ConfirmBtn = void 0, this.l4i = ItemDefines_1.EItemFunctionType
            .ManualOpenGift, this._4i = void 0, this.xe = void 0, this.bAt = () => {
                this.CloseMe()
            }, this.qAt = () => {
                var e;
                8 === this.GoodsData.PayPackageType ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(521))
                    .FunctionMap.set(2, this.$u0), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                    .ShowConfirmBoxNew(e)) : this.$u0()
            }, this.$u0 = () => {
                var e;
                this.IsEnoughMoney() && this.GoodsData.IfPayGift() ? (ControllerHolder_1.ControllerHolder
                        .PayGiftController.SdkPay(this.GoodsData.Id), this.CloseMe()) : this.IsEnoughMoney() &&
                    !this.GoodsData.IfPayGift() ? (ControllerHolder_1.ControllerHolder.PayShopController
                        .SendRequestPayShopBuy(this.GoodsData.Id), this.CloseMe()) : this.GoodsData.Price.Id ===
                    ItemDefines_1.EItemId.PayGold ? (ControllerHolder_1.ControllerHolder.PayShopController
                        .OpenPayShopViewToRecharge(), this.CloseMe()) : (e = ConfigManager_1.ConfigManager
                        .InventoryConfig.GetItemConfig(this.GoodsData.Price.Id), e = new LguiUtil_1
                        .TableTextArgNew(e.Name), ScrollingTipsController_1.ScrollingTipsController
                        .ShowTipsById("ShopResourceNotEnough", e))
            }, this.Pgi = () => {
                this.CloseMe()
            }, this.P3i = () => {
                this.RemoveResellTimer();
                var e, t, i, s = this.Goods.GetExchangePopViewResellText();
                this.Goods.GetIfNeedExtraLimitText() ? (t = this.Goods.GetExtraLimitText()) && (this.ndm(!0),
                        this.GetText(8)
                        .ShowTextNew(t)) : (t = this.Goods.GetPriceData())
                    .Enough ? 2 !== (i = this.Goods.GetCountDownData())[0] ? (this.ndm(!1), this.GetText(8)
                        .SetUIActive(!1)) : (this.ndm(!0), StringUtils_1.StringUtils.IsEmpty(s) || this.GetText(
                            8)
                        .ShowTextNew(s), this.ResellTimerId = TimerSystem_1.RealTimeTimerSystem.Delay(this.P3i,
                            i[2] * CommonDefine_1.MILLIONSECOND_PER_SECOND)) : StringUtils_1.StringUtils
                    .IsEmpty(s) ? (this.ndm(!0), (i = ConfigManager_1.ConfigManager.InventoryConfig
                        .GetItemConfigData(t.CurrencyId)) && (i = MultiTextLang_1.configMultiTextLang
                        .GetLocalTextNew(i.Name), e = ModelManager_1.ModelManager.InventoryModel
                        .GetItemCountByConfigId(t.CurrencyId), t = t.NowPrice - e, LguiUtil_1.LguiUtil
                        .SetLocalTextNew(this.GetText(8), "CurrencyNotEnoughDetailed", i, t))) : this.GetText(8)
                    .ShowTextNew(s)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIInteractionGroup],
            [8, UE.UIText],
            [7, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [12, UE.UITexture],
            [11, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIText],
            [17, UE.UITexture]
        ], this.BtnBindInfo = [
            [4, this.bAt]
        ]
    }
    OnBeforeCreate() {
        var e, t, i = this.OpenParam,
            i = (this.Goods = i.PayShopGoods, this.GoodsData = this.Goods.GetGoodsData(), ConfigManager_1
                .ConfigManager.InventoryConfig.GetItemConfigData(this.GoodsData.ItemId));
        this.xe = void 0;
        for ([e, t] of i.Parameters) {
            var s = ItemDefines_1.EItemFunctionType[e];
            if (!StringUtils_1.StringUtils.IsEmpty(s)) {
                this.l4i = e, this.xe = t;
                break
            }
        }
        this.xe || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 43,
            "检查道具ID的参数（Parameters）字段 是否 表示为正确的指向道具id的参数", ["道具ID", this.GoodsData.ItemId])
    }
    async OnCreateAsync() {
        await this.sGe(this.Goods)
    }
    async sGe(t) {
        const i = new CustomPromise_1.CustomPromise,
            s = giftItemRegistry.find(e => e.Check(t));
        s ? LguiResourceManager_1.LguiResourceManager.LoadPrefabByResourceId(s.Resource, void 0, e => {
            this.jJp = s.Create(), this.jJp.CreateByActorAsync(e)
                .finally(() => {
                    i.SetResult(!0)
                })
        }) : LguiResourceManager_1.LguiResourceManager.LoadPrefabByResourceId("UiItem_ShopItem", void 0,
            e => {
                this._yl = new PayShopItem_1.PayShopItem, this._yl.CreateByActorAsync(e)
                    .finally(() => {
                        i.SetResult(!0)
                    })
            }), await i.Promise
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PayShopGoodsBuy, this.bAt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PayShopGoodsBuy, this.bAt)
    }
    OnStart() {
        var e;
        this.xe && (this.ConfirmBtn = new ButtonItem_1.ButtonItem(this.GetItem(5)), this.ConfirmBtn.SetFunction(
                this.qAt), e = this.GetItem(1), this.l4i === ItemDefines_1.EItemFunctionType
            .AutoOpenMonthCard ? this._4i = new GiftPackageMonthlyCardItem_1.GiftPackageMonthlyCardItem(this
                .xe, e) : this.l4i !== ItemDefines_1.EItemFunctionType.AutoOpenGift && this.l4i !==
            ItemDefines_1.EItemFunctionType.ManualOpenGift || (this._4i = new GiftPackageSupplyPackItem_1
                .GiftPackageSupplyPackItem(this.xe, e, this.Goods)), this._yl?.GetOriginalItem()
            ?.SetUIParent(this.GetItem(0), !1), this.jJp?.GetOriginalItem()
            ?.SetUIParent(this.GetItem(0), !1), this._yl?.SetActive(!0), this.jJp?.SetActive(!0))
    }
    OnBeforeShow() {
        this._yl?.HidePackageViewElement(), this.myl(), this._yl?.Refresh(this.Goods, !1, 0), this.jJp?.Refresh(
                this.Goods, !1, 0), this.SetInteractionGroup(), this.P3i(), this.ITt(), this.kV_(), this.pK1(),
            this.IBg()
    }
    myl() {
        var e = ConfigManager_1.ConfigManager.PayShopConfig.GetMonthCardShopId();
        this.Goods?.GetGoodsId() === e && this._yl?.SetLeftTimeTextShowState(!0)
    }
    async ITt() {
        var e;
        this.Goods.IsDirect() || 0 !== this.GoodsData.GetNowPrice() && (0 < this.Goods.GetPriceData()
            .CurrencyId && ((e = new Array)
                .push(this.Goods.GetPriceData()
                    .CurrencyId), await this.ChildPopView?.PopItem.SetCurrencyItemList(e)), (this
                .ChildPopView?.PopItem.GetCurrencyComponent()
                .GetCurrencyItemList())
            .forEach(e => {
                e.SetBeforeButtonFunction(this.Pgi), e.SetToPayShopFunction()
            }))
    }
    kV_() {
        this.GetItem(9)
            .SetUIActive(this.Goods.HasCloudGameInfo() && !this.Goods.GetIfNeedExtraLimitText())
    }
    pK1() {
        var e, t = this.GetItem(10),
            i = this.GetTexture(12),
            s = this.GetText(11),
            r = this.Goods.GetAvailableCouponItem();
        !r || this.Goods.IsDirect() || !this.Goods.GetPriceData()
            .Enough || this.Goods.GetIfNeedExtraLimitText() ? t.SetUIActive(!1) : (t.SetUIActive(!0), t = this
                .Goods.GetAvailableCouponDiscount(), e = this.Goods.GetPriceData()
                .CurrencyId, e =
                `<texture=${ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(e)?.IconSmall??""},0.6/>`,
                LguiUtil_1.LguiUtil.SetLocalTextNew(s, "ItemInfo_50020_Tip", t, e), this.SetTextureByPath(r
                    .GetConfig()
                    .IconSmall, i))
    }
    IBg() {
        var e, t = this.GetItem(15),
            i = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController
            ?.GetSingleActivityData();
        !i || (e = i.GoodsScoreMap?.get(this.GoodsData.Id) ?? 0) <= 0 ? t.SetUIActive(!1) : (t.SetUIActive(!0),
            this.GetText(16)
            .SetText(e.toString()), e = this.GetTexture(17), (i = i.ViewConfig?.ScoreIcon) && this
            .SetTextureByPath(i, e))
    }
    OnBeforeDestroy() {
        this._4i && this._4i.Destroy(), this.RemoveResellTimer()
    }
    RemoveResellTimer() {
        void 0 !== this.ResellTimerId && (TimerSystem_1.RealTimeTimerSystem.Remove(this.ResellTimerId), this
            .ResellTimerId = void 0)
    }
    ndm(e) {
        this.GetItem(7)
            .SetUIActive(e), this.vJd(e)
    }
    vJd(e) {
        var t = this.GoodsData?.DisclaimerText,
            e = !StringUtils_1.StringUtils.IsEmpty(t) && !e;
        this.GetItem(13)
            .SetUIActive(e), e && this.GetText(14)
            .SetText(t)
    }
    IsEnoughMoney() {
        return !!this.GoodsData.IsDirect() || this.Goods.GetPriceData()
            .Enough
    }
    SetInteractionGroup() {
        var e = this.GetInteractionGroup(6),
            t = this.Goods.GetPriceData(),
            i = !(t.CurrencyId === ItemDefines_1.EItemId.PayGold) && !t.Enough;
        this.Goods.IsLocked() || this.Goods.IsSoldOut() || !this.Goods.IfCanBuy() || i ? e.SetInteractable(!1) :
            (e.SetInteractable(!0), this.ConfirmBtn?.SetLocalTextNew(t.Enough ?
                "PrefabTextItem_2105804973_Text" : "CurrencyNotEnoughGo"))
    }
}
exports.GiftPackageDetailsView = GiftPackageDetailsView;
//# sourceMappingURL=GiftPackageDetailsView.js.map
