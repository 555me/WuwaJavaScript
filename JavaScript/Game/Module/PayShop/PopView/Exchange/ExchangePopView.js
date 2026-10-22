"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExchangePopView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
LguiResourceManager_1 = require("../../../../Ui/LguiResourceManager");
NumberSelectComponent_1 = require("../../../Common/NumberSelect/NumberSelectComponent");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
LguiUtil_1 = require("../../../Util/LguiUtil");
PayShopItem_1 = require("../../PayShopTab/TabItem/PayShopItem");
COLOR = "FED12E";
class ExchangePopView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.i4i = void 0;
        this.Goods = void 0;
        this.o4i = !0;
        this.r4i = void 0;
        this.ResellTimerId = void 0;
        this.n4i = 0;
        this.WGe = void 0;
        this.bAt = () =>
        {
            this.CloseMe()
        };
        this.qAt = () =>
        {
            var i;
            t = this.Goods.GetGoodsData();
            this.IsEnoughMoney() ? (i = this.OpenParam).CheckIfCanBuy && !i.CheckIfCanBuy() || (this.g_y() ? this.C_y() : this.p_y()) : (i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.Price.Id); t = new LguiUtil_1.TableTextArgNew(i.Name), ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ShopResourceNotEnough", t))
        };
        this.p_y = () =>
        {
            var i = this.Goods.GetGoodsData();
            ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopBuy(i.Id; this.s4i)
        };
        this.R3i = () =>
        {
            this.Og()
        };
        this.KGe = i =>
        {
            var t = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("BugCount");
            return new LguiUtil_1.TableTextArgNew(t, i)
        };
        this.QGe = i =>
        {
            this.SetPrice()
        };
        this.Pgi = () =>
        {
            this.CloseMe()
        };
        this.SetEndTime = () =>
        {
            var i;
            t = this.Goods.GetCountDownData();
            0 !== t[2] && (i = this.Goods.GetCountDownData()[1]; this.GetText(14).SetUIActive(3 === t[0]); 3 === t[0] ? this.GetText(14).ShowTextNew("DownShopItem") : 2 === t[0] ? this.GetText(14).ShowTextNew("ReUpShopItem") : 1 === t[0] && this.GetText(14).ShowTextNew("DiscountItem"), i) ? (this.GetItem(15).SetUIActive(!0); this.o4i = !0; t = this.GetText(1), "string" == typeof i ? t.SetText(i) : LguiUtil_1.LguiUtil.SetLocalText(t, i.TextId, i.TimeValue)) : (this.GetItem(15).SetUIActive(!1); this.o4i = !1)
        };
        this.P3i = () =>
        {
            this.RemoveResellTimer();
            var i = this.Goods.GetExchangePopViewResellText();
            if (this.Goods.GetIfNeedExtraLimitText())(e = this.Goods.GetExtraLimitText()) && (this.GetItem(11).SetUIActive(!0); this.GetText(12).ShowTextNew(e));
            else if (this.Goods.GetPriceData().Enough)
            {
                var t;
                e = this.Goods.GetCountDownData();
                if (2 !== e[0])
                    if (!this.Goods.GetPriceData().Enough) return this.GetItem(11).SetUIActive(!0);
                t = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(this.Goods.GetPriceData().CurrencyId);
                t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name), void LguiUtil_1.LguiUtil.SetLocalText(this.GetText(12), "CurrencyNotEnough", t);
                e[1] ? (StringUtils_1.StringUtils.IsEmpty(i) ? this.GetItem(11).SetUIActive(!1) : (this.GetItem(11).SetUIActive(!0); this.GetText(12).ShowTextNew(i)), 0 < e[2] && (this.ResellTimerId = TimerSystem_1.RealTimeTimerSystem.Delay(this.P3i, e[2] * CommonDefine_1.MILLIONSECOND_PER_SECOND, void 0, void 0, !1))) : (this.GetItem(11).SetUIActive(!1); this.GetText(12).SetUIActive(!1))
            }
            else this.GetItem(11).SetUIActive(!0), StringUtils_1.StringUtils.IsEmpty(i) ? (t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.Goods.GetPriceData().CurrencyId); e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(12), "CurrencyNotEnough", e)) : this.GetText(12).ShowTextNew(i)
        }
    }
    get s4i()
    {
        return this.WGe.GetSelectNumber()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIItem], [3, UE.UITexture], [4, UE.UIText], [5, UE.UIText], [6, UE.UIButtonComponent], [7, UE.UIButtonComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIText], [15, UE.UIItem], [16, UE.UIText], [17, UE.UIItem], [18, UE.UIText]];
        this.BtnBindInfo = [[6;
this.bAt], [7;
this.qAt]]
    }
    OnBeforeCreate()
    {
        var i = this.OpenParam;
        this.Goods = i.PayShopGoods
    }
    async OnCreateAsync()
    {
        var i = this.OpenParam;
        const t = new CustomPromise_1.CustomPromise;
        LguiResourceManager_1.LguiResourceManager.LoadPrefabByResourceId(i.ShopItemResource, void 0; i =>
        {
            this.i4i = new PayShopItem_1.PayShopItem;
            this.i4i.CreateThenShowByActor(i);
            t.SetResult(!0)
        }), await t.Promise
    }
    g_y()
    {
        var i = this.Goods.GetGoodsData();
        return !(!i || i.ConfirmLimitCount <= 0) && this.s4i >= i.ConfirmLimitCount
    }
    C_y()
    {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(550);
        t = (i.CanClickDuringTimer = !1, i.FunctionMap.set(2; this.p_y); this.Goods.GetGoodsData());
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.Price.Id);
        s = StringUtils_1.StringUtils.Format("<texture={0}>", e.IconSmall);
        e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Name);
        r = this.s4i * t.GetNowPrice();
        t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.ItemId);
        h = StringUtils_1.StringUtils.Format("<texture={0}>", t.IconSmall);
        t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name);
        i.SetTextArgs(s + e, r.toString(), h + t; this.s4i.toString()), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PayShopGoodsBuy; this.bAt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DiscountShopTimerRefresh; this.R3i)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PayShopGoodsBuy; this.bAt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DiscountShopTimerRefresh; this.R3i)
    }
    OnStart()
    {
        this.SetMaxCanBuyCount();
        this.r4i = this.GetButton(7).GetOwner().GetComponentByClass(UE.UIInteractionGroup.StaticClass());
        this.WGe = new NumberSelectComponent_1.NumberSelectComponent(this.GetItem(9));
        var i = {
            MaxNumber: this.n4i,
            GetExchangeTableText: this.KGe,
            ValueChangeFunction: this.QGe
        };
        this.WGe.Init(i);
        this.WGe.SetMaxBtnShowState(this.Goods.GetGoodsData().IsBuyMaxButton);
        this.a4i();
        this.GetItem(13).SetUIActive(!0)
    }
    a4i()
    {
        this.WGe.GetIfLimit() && (this.WGe.SetAddReduceButtonActive(!0); this.WGe.SetAddReduceButtonInteractive(!1))
    }
    OnBeforeShow()
    {
        this.GetText(10).SetUIActive(!1);
        this.GetText(16).SetUIActive(!1);
        this.Og();
        this.SetPriceIcon();
        this.ITt()
    }
    Og()
    {
        var i = this.GetItem(2);
        this.i4i.GetOriginalItem().SetUIParent(i);
        this.i4i.HideExchangePopViewElement();
        this.Goods.GetGoodsData().HasOnceBuyLimit() && this.i4i.SetNeedShowOnceBuyLimit(!0);
        this.i4i.Refresh(this.Goods, !1, 0);
        this.SetEndTime();
        this.SetInteractionGroup();
        this.SetNameAndDescribe();
        this.P3i();
        this.K3i();
        this.h4i();
        this.hYp()
    }
    async ITt()
    {
        var i = [this.Goods.GetPriceData().CurrencyId];
        t = this.ChildPopView.PopItem;
        i = (await t.SetCurrencyItemList(i); t.GetCurrencyComponent().GetCurrencyItemList()[0]);
        i.SetBeforeButtonFunction(this.Pgi);
        i.SetToPayShopFunction()
    }
    OnBeforeDestroy()
    {
        this.WGe.Destroy();
        this.i4i.Destroy();
        this.RemoveResellTimer()
    }
    SetMaxCanBuyCount()
    {
        var i, t;
        e = this.OpenParam;
        e.GetMaxBuyCount ? this.n4i = e.GetMaxBuyCount() : (t = (e = this.Goods.GetGoodsData()).Price.Id; t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t); t = Math.trunc(t / e.GetNowPrice()), e.HasBuyLimit() ? this.n4i = Math.min(e.GetRemainingCount(), t) : this.n4i = t, e.HasOnceBuyLimit() && (this.n4i = Math.min(this.n4i, e.OnceBuyLimit)); t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId); i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e.ItemId), t && 1 === i && t.ShowTypes.includes(30) && (this.n4i = 1); t.ShowTypes.includes(30) && (i = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(e.ItemId); t = ModelManager_1.ModelManager.RoleModel.GetRoleLeftResonantCountWithInventoryItem(i[0]); this.n4i = this.n4i > (t = 0 === t ? 1 : t) ? t : this.n4i))
    }
    SetInteractionGroup()
    {
        this.Goods.IsLocked() || this.Goods.IsSoldOut() || !this.Goods.IfCanBuy() || !this.Goods.GetPriceData().Enough ? this.r4i.SetInteractable(!1) : this.r4i.SetInteractable(!0)
    }
    SetPriceIcon()
    {
        var i = this.Goods.GetGoodsData();
        t = this.GetTexture(3);
        t = (this.SetItemIcon(t, i.Price.Id); this.GetText(4));
        i = this.s4i * i.GetNowPrice();
        t.SetText(i.toString())
    }
    SetPrice()
    {
        var i = this.Goods.GetGoodsData();
        t = this.GetText(4);
        i = this.s4i * i.GetNowPrice();
        e = this.IsEnoughMoney();
        t.SetChangeColor(!e, t.changeColor);
        t.SetText(i.toString())
    }
    SetNameAndDescribe()
    {
        var i = this.Goods.GetGoodsData();
        t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(i.ItemId);
        let e = "";
        e = 1 === t ? ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i.ItemId).Introduction : ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i.ItemId).AttributesDescription;
        this.GetText(5).ShowTextNew(e)
    }
    IsEnoughMoney()
    {
        var i = this.Goods.GetGoodsData().GetItemConfig();
        if (i && i.ShowTypes?.includes(30))
        {
            i = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(this.Goods.GetGoodsData().ItemId)[0];
            i = ModelManager_1.ModelManager.RoleModel.GetRoleLeftResonantCountWithInventoryItem(i);
            if (this.s4i > i) return !1
        }
        var i = this.Goods.GetGoodsData();
        t = i.Price.Id;
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t) >= i.GetNowPrice() * this.s4i
    }
    h4i()
    {
        var i = this.Goods.GetBuyLimitText();
        i = this.o4i || !StringUtils_1.StringUtils.IsEmpty(i);
        this.GetItem(8).SetUIActive(i)
    }
    K3i()
    {
        var i = this.Goods.GetExchangeViewShopTipsText();
        let t = void 0;
        (t = this.o4i ? this.GetText(10) : this.GetText(16)).SetUIActive("" !== i);
        t.SetText(i), t?.SetColor(UE.Color.FromHex(COLOR))
    }
    hYp()
    {
        var i = this.Goods.GetGoodsData();
        i.IsShowHaveNum ? (i = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i.ItemId); this.GetItem(17).SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), "CurrentHoldText", i)) : this.GetItem(17).SetUIActive(!1)
    }
    RemoveResellTimer()
    {
        void 0 !== this.ResellTimerId && (TimerSystem_1.RealTimeTimerSystem.Remove(this.ResellTimerId); this.ResellTimerId = void 0)
    }
}
exports.ExchangePopView = ExchangePopView;
//# sourceMappingURL=ExchangePopView.js.map
