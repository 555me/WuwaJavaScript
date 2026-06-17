"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ExchangePopView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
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
    NumberSelectComponent_1 = require("../../../Common/NumberSelect/NumberSelectComponent"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    PayShopItem_1 = require("../../PayShopTab/TabItem/PayShopItem"),
    COLOR = "FED12E";
class ExchangePopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.i4i = void 0, this.Goods = void 0, this.o4i = !0, this.r4i = void 0, this
            .ResellTimerId = void 0, this.n4i = 0, this.WGe = void 0, this.bAt = () => {
                this.CloseMe()
            }, this.qAt = () => {
                var t, i = this.Goods.GetGoodsData();
                this.IsEnoughMoney() ? (t = this.OpenParam)
                    .CheckIfCanBuy && !t.CheckIfCanBuy() || ControllerHolder_1.ControllerHolder
                    .PayShopController.SendRequestPayShopBuy(i.Id, this.s4i) : (t = ConfigManager_1
                        .ConfigManager.InventoryConfig.GetItemConfigData(i.Price.Id), i = new LguiUtil_1
                        .TableTextArgNew(t.Name), ScrollingTipsController_1.ScrollingTipsController
                        .ShowTipsById("ShopResourceNotEnough", i))
            }, this.R3i = () => {
                this.Og()
            }, this.KGe = t => {
                var i = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("BugCount");
                return new LguiUtil_1.TableTextArgNew(i, t)
            }, this.QGe = t => {
                this.SetPrice()
            }, this.Pgi = () => {
                this.CloseMe()
            }, this.SetEndTime = () => {
                var t, i = this.Goods.GetCountDownData();
                0 !== i[2] && (t = this.Goods.GetCountDownData()[1], this.GetText(14)
                    .SetUIActive(3 === i[0]), 3 === i[0] ? this.GetText(14)
                    .ShowTextNew("DownShopItem") : 2 === i[0] ? this.GetText(14)
                    .ShowTextNew("ReUpShopItem") : 1 === i[0] && this.GetText(14)
                    .ShowTextNew("DiscountItem"), t) ? (this.GetItem(15)
                    .SetUIActive(!0), this.o4i = !0, i = this.GetText(1), "string" == typeof t ? i.SetText(
                        t) : LguiUtil_1.LguiUtil.SetLocalText(i, t.TextId, t.TimeValue)) : (this.GetItem(15)
                    .SetUIActive(!1), this.o4i = !1)
            }, this.P3i = () => {
                this.RemoveResellTimer();
                var t = this.Goods.GetExchangePopViewResellText();
                if (this.Goods.GetIfNeedExtraLimitText())(e = this.Goods.GetExtraLimitText()) && (this.GetItem(
                        11)
                    .SetUIActive(!0), this.GetText(12)
                    .ShowTextNew(e));
                else if (this.Goods.GetPriceData()
                    .Enough) {
                    var i, e = this.Goods.GetCountDownData();
                    if (2 !== e[0])
                        if (!this.Goods.GetPriceData()
                            .Enough) return this.GetItem(11)
                            .SetUIActive(!0), i = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(this
                                .Goods.GetPriceData()
                                .CurrencyId), i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i
                                .Name), void LguiUtil_1.LguiUtil.SetLocalText(this.GetText(12),
                                "CurrencyNotEnough", i);
                    e[1] ? (StringUtils_1.StringUtils.IsEmpty(t) ? this.GetItem(11)
                        .SetUIActive(!1) : (this.GetItem(11)
                            .SetUIActive(!0), this.GetText(12)
                            .ShowTextNew(t)), 0 < e[2] && (this.ResellTimerId = TimerSystem_1
                            .RealTimeTimerSystem.Delay(this.P3i, e[2] * CommonDefine_1
                                .MILLIONSECOND_PER_SECOND))) : (this.GetItem(11)
                        .SetUIActive(!1), this.GetText(12)
                        .SetUIActive(!1))
                } else this.GetItem(11)
                    .SetUIActive(!0), StringUtils_1.StringUtils.IsEmpty(t) ? (i = ConfigManager_1.ConfigManager
                        .InventoryConfig.GetItemConfigData(this.Goods.GetPriceData()
                            .CurrencyId), e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name),
                        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(12), "CurrencyNotEnough", e)) : this
                    .GetText(12)
                    .ShowTextNew(t)
            }
    }
    get s4i() {
        return this.WGe.GetSelectNumber()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIText],
            [17, UE.UIItem],
            [18, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.bAt],
            [7, this.qAt]
        ]
    }
    OnBeforeCreate() {
        var t = this.OpenParam;
        this.Goods = t.PayShopGoods
    }
    async OnCreateAsync() {
        var t = this.OpenParam;
        const i = new CustomPromise_1.CustomPromise;
        LguiResourceManager_1.LguiResourceManager.LoadPrefabByResourceId(t.ShopItemResource, void 0, t => {
            this.i4i = new PayShopItem_1.PayShopItem, this.i4i.CreateThenShowByActor(t), i.SetResult(!0)
        }), await i.Promise
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PayShopGoodsBuy, this.bAt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.DiscountShopTimerRefresh, this.R3i)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PayShopGoodsBuy, this.bAt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.DiscountShopTimerRefresh, this.R3i)
    }
    OnStart() {
        this.SetMaxCanBuyCount(), this.r4i = this.GetButton(7)
            .GetOwner()
            .GetComponentByClass(UE.UIInteractionGroup.StaticClass()), this.WGe = new NumberSelectComponent_1
            .NumberSelectComponent(this.GetItem(9));
        var t = {
            MaxNumber: this.n4i,
            GetExchangeTableText: this.KGe,
            ValueChangeFunction: this.QGe
        };
        this.WGe.Init(t), this.WGe.SetMaxBtnShowState(this.Goods.GetGoodsData()
                .IsBuyMaxButton), this.a4i(), this.GetItem(13)
            .SetUIActive(!0)
    }
    a4i() {
        this.WGe.GetIfLimit() && (this.WGe.SetAddReduceButtonActive(!0), this.WGe.SetAddReduceButtonInteractive(
            !1))
    }
    OnBeforeShow() {
        this.GetText(10)
            .SetUIActive(!1), this.GetText(16)
            .SetUIActive(!1), this.Og(), this.SetPriceIcon(), this.ITt()
    }
    Og() {
        var t = this.GetItem(2);
        this.i4i.GetOriginalItem()
            .SetUIParent(t), this.i4i.HideExchangePopViewElement(), this.Goods.GetGoodsData()
            .HasOnceBuyLimit() && this.i4i.SetNeedShowOnceBuyLimit(!0), this.i4i.Refresh(this.Goods, !1, 0),
            this.SetEndTime(), this.SetInteractionGroup(), this.SetNameAndDescribe(), this.P3i(), this.K3i(),
            this.h4i(), this.oYp()
    }
    async ITt() {
        var t = [this.Goods.GetPriceData()
                .CurrencyId
            ],
            i = this.ChildPopView.PopItem,
            t = (await i.SetCurrencyItemList(t), i.GetCurrencyComponent()
                .GetCurrencyItemList()[0]);
        t.SetBeforeButtonFunction(this.Pgi), t.SetToPayShopFunction()
    }
    OnBeforeDestroy() {
        this.WGe.Destroy(), this.i4i.Destroy(), this.RemoveResellTimer()
    }
    SetMaxCanBuyCount() {
        var t, i, e = this.OpenParam;
        e.GetMaxBuyCount ? this.n4i = e.GetMaxBuyCount() : (i = (e = this.Goods.GetGoodsData())
            .Price.Id, i = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i), i = Math
            .trunc(i / e.GetNowPrice()), e.HasBuyLimit() ? this.n4i = Math.min(e.GetRemainingCount(), i) :
            this.n4i = i, e.HasOnceBuyLimit() && (this.n4i = Math.min(this.n4i, e.OnceBuyLimit)), i =
            ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId), t = ConfigManager_1
            .ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e.ItemId), i && 1 === t && i.ShowTypes
            .includes(30) && (this.n4i = 1), i.ShowTypes.includes(30) && (t = ModelManager_1.ModelManager
                .RoleModel.GetResonantItemRoleId(e.ItemId), i = ModelManager_1.ModelManager.RoleModel
                .GetRoleLeftResonantCountWithInventoryItem(t[0]), this.n4i = this.n4i > (i = 0 === i ? 1 :
                    i) ? i : this.n4i))
    }
    SetInteractionGroup() {
        this.Goods.IsLocked() || this.Goods.IsSoldOut() || !this.Goods.IfCanBuy() || !this.Goods.GetPriceData()
            .Enough ? this.r4i.SetInteractable(!1) : this.r4i.SetInteractable(!0)
    }
    SetPriceIcon() {
        var t = this.Goods.GetGoodsData(),
            i = this.GetTexture(3),
            i = (this.SetItemIcon(i, t.Price.Id), this.GetText(4)),
            t = this.s4i * t.GetNowPrice();
        i.SetText(t.toString())
    }
    SetPrice() {
        var t = this.Goods.GetGoodsData(),
            i = this.GetText(4),
            t = this.s4i * t.GetNowPrice(),
            e = this.IsEnoughMoney();
        i.SetChangeColor(!e, i.changeColor), i.SetText(t.toString())
    }
    SetNameAndDescribe() {
        var t = this.Goods.GetGoodsData(),
            i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(t.ItemId);
        let e = "";
        e = 1 === i ? ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t.ItemId)
            .Introduction : ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.ItemId)
            .AttributesDescription, this.GetText(5)
            .ShowTextNew(e)
    }
    IsEnoughMoney() {
        var t = this.Goods.GetGoodsData()
            .GetItemConfig();
        if (t && t.ShowTypes?.includes(30)) {
            t = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(this.Goods.GetGoodsData()
                    .ItemId)[0], t = ModelManager_1.ModelManager.RoleModel
                .GetRoleLeftResonantCountWithInventoryItem(t);
            if (this.s4i > t) return !1
        }
        var t = this.Goods.GetGoodsData(),
            i = t.Price.Id;
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i) >= t.GetNowPrice() * this
            .s4i
    }
    h4i() {
        var t = this.Goods.GetBuyLimitText(),
            t = this.o4i || !StringUtils_1.StringUtils.IsEmpty(t);
        this.GetItem(8)
            .SetUIActive(t)
    }
    K3i() {
        var t = this.Goods.GetExchangeViewShopTipsText();
        let i = void 0;
        (i = this.o4i ? this.GetText(10) : this.GetText(16))
        .SetUIActive("" !== t), i.SetText(t), i?.SetColor(UE.Color.FromHex(COLOR))
    }
    oYp() {
        var t = this.Goods.GetGoodsData();
        t.IsShowHaveNum ? (t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t.ItemId), this
                .GetItem(17)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), "CurrentHoldText", t)) :
            this.GetItem(17)
            .SetUIActive(!1)
    }
    RemoveResellTimer() {
        void 0 !== this.ResellTimerId && (TimerSystem_1.RealTimeTimerSystem.Remove(this.ResellTimerId), this
            .ResellTimerId = void 0)
    }
}
exports.ExchangePopView = ExchangePopView;
//# sourceMappingURL=ExchangePopView.js.map
