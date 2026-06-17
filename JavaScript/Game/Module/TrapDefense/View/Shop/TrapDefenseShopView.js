"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseShopView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    NumberSelectComponent_1 = require("../../../Common/NumberSelect/NumberSelectComponent"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    TrapDefenseGoldCostItem_1 = require("../TrapDefenseGoldCostItem"),
    TrapDefenseShopCheckBuffItem_1 = require("./TrapDefenseShopCheckBuffItem"),
    TrapDefenseShopGoodsContainerItem_1 = require("./TrapDefenseShopGoodsContainerItem");
class TrapDefenseShopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.LZc = void 0, this.AZc = void 0, this.U1a = void 0, this
            .Ztd = void 0, this.xqe = void 0, this.Ood = void 0, this.Lbd = void 0, this.jzd = !1, this._Xc =
            e => {
                this.PZc(e)
            }, this.DZc = e => {
                var t, i = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.SelectedGoods ?? this.Ood;
                i && (t = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetGoldNum() >= i
                    .CurrentPrice * e, this.GetText(14)
                    .SetText((i.CurrentPrice * e)
                        .toString()), this.GetText(14)
                    .SetColor(t ? this.Lbd : UE.Color.FromHex("9D2437FF")), this.GetText(15)
                    .SetUIActive(i.OriginalPrice !== i.CurrentPrice), this.GetText(15)
                    .SetText(`<s>${(i.OriginalPrice??0)*e}</s>`), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                        .GetText(12), "Text_ItemSelectShopQuantityTip_text", e))
            }, this.xZc = () => {
                var e, t = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.SelectedGoods;
                !t || (e = this.LZc.GetSelectNumber()) <= 0 || (ModelManager_1.ModelManager.TrapDefenseModel
                    .BattleData.GetGoldNum() >= t.CurrentPrice * e ? ControllerHolder_1.ControllerHolder
                    .TrapDefenseController.RequestTrapDefenseShopPurchase(t.Id, t.Type, e) :
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                        "TrapDefenseNotEnoughGold"))
            }, this.UZc = () => {
                ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetGoldNum() < ModelManager_1
                    .ModelManager.TrapDefenseModel.ShopData.RefreshCost ? ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("TrapDefenseShopNoCost") : ControllerHolder_1
                    .ControllerHolder.TrapDefenseController.RequestTrapDefenseShopRefresh()
            }, this.BZc = () => {
                this.kZc();
                var e = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.SelectedGoods,
                    t = ModelManager_1.ModelManager.TrapDefenseModel.ShopData,
                    t = t.ItemGoodsMap.has(e.Id) || t.BuffGoodsMap.has(e.Id);
                ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.SelectGoods(t ? e : this.Ood), this
                    .U1a.UpdateGoldCostNum()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UITexture],
            [14, UE.UIText],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.UZc]
        ]
    }
    async OnBeforeStartAsync() {
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.AddOnSelectGoodsDelegate(this._Xc), this
            .Lbd = this.GetText(14)
            .GetColor();
        var e = [],
            t = (this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.Qyi.SetCloseCallBack(() => {
                this.CloseMe()
            }), e.push(this.Qyi.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBattleGoldToItemId()),
            t = (e.push(this.SetItemIconAsync(this.GetTexture(4), t)), e.push(this.SetItemIconAsync(this
                    .GetTexture(13), t)), e.push(this.LZc = new NumberSelectComponent_1.NumberSelectComponent(
                    this.GetItem(16))), this.AZc = new ButtonItem_1.ButtonItem, this.AZc.SetFunction(this.xZc),
                e.push(this.AZc.CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner())), this.AZc.TrySetLocalTextNew("TrapDefenseShopPurchase"), await Promise.all(e),
                ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBattleGoldToItemId()),
            e = (this.U1a = new TrapDefenseGoldCostItem_1.TrapDefenseGoldCostItem, this.Qyi.GetCostContent()),
            e = (await this.U1a.Init(e), this.U1a.ShowWithoutText(t), this.Ztd =
                new TrapDefenseShopCheckBuffItem_1.TrapDefenseShopCheckBuffItem, this.Qyi.GetToggleRootItem());
        await this.Ztd.CreateThenShowByResourceIdAsync("UiItem_Cost", e), this.xqe = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), () =>
                new TrapDefenseShopGoodsContainerItem_1.TrapDefenseShopGoodsContainerItem), await this.kZc(),
            this.Ood && this.PZc(this.Ood)
    }
    OnStart() {
        var e = {
            UiText: this.GetText(10),
            ViewType: 1,
            ReportType: 9,
            AttachDirection: 1
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    OnAfterShow() {
        this.jzd ? (this.jzd = !1, this.BZc()) : this.Ood && !ModelManager_1.ModelManager.TrapDefenseModel
            .ViewModelShop.SelectedGoods && ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop
            .SelectGoods(this.Ood)
    }
    OnBeforeHide() {
        this.jzd = !0
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseShopRefresh, this.BZc)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseShopRefresh, this.BZc)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.RemoveOnSelectGoodsDelegate(this._Xc),
            ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.OnViewClose(), ControllerHolder_1
            .ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(10)), this.jzd = !1
    }
    async kZc() {
        var e = {
                Type: 0,
                GoodsList: ModelManager_1.ModelManager.TrapDefenseModel.ShopData.ItemGoodsList
            },
            t = {
                Type: 1,
                GoodsList: ModelManager_1.ModelManager.TrapDefenseModel.ShopData.BuffGoodsList
            },
            i = (e.GoodsList.sort(ModelManager_1.ModelManager.TrapDefenseModel.ShopData.SortGoods), t.GoodsList
                .sort(ModelManager_1.ModelManager.TrapDefenseModel.ShopData.SortGoods), []),
            i = (0 < e.GoodsList.length && i.push(e), 0 < t.GoodsList.length && i.push(t), await this.xqe
                .RefreshByDataAsync(i), ControllerHolder_1.ControllerHolder.UiNavigationNewController
                .MarkViewHandleRefreshNavigationDirty(), this.Ood = (0 < e.GoodsList.length ? e : t)
                .GoodsList[0], ModelManager_1.ModelManager.TrapDefenseModel.ShopData.RefreshCost),
            e = (this.GetText(5)
                .SetText(i.toString()), ModelManager_1.ModelManager.TrapDefenseModel.ShopData
                .RemainingRefreshCount),
            t = ModelManager_1.ModelManager.TrapDefenseModel.ShopData.TotalRefreshCount;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "TrapDefenseShopGoodsRefresh", e + "/" + t), this
            .GetButton(1)
            .GetRootComponent()
            .SetUIActive(0 < ModelManager_1.ModelManager.TrapDefenseModel.ShopData.RemainingRefreshCount)
    }
    PZc(e) {
        var t;
        e ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(
                    this.GetText(10), e.Desc, ...e.DescArgs ?? []), t = {
                    MaxNumber: e.CanPurchaseNum,
                    ValueChangeFunction: this.DZc
                }, this.LZc.Init(t), this.LZc.SetUiActive(1 < e.CanPurchaseNum), this.GetItem(11)
                .SetUIActive(!e.Disable), this.AZc.SetUiActive(!e.Disable), this.GetItem(9)
                .SetUIActive(e.Disable), 2 === e.DisableReason ? LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(17), "TrapDefenseShopGoodsInventoryCountReachLimit") : 1 === e.DisableReason &&
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17), "TrapDefenseShopGoodsSoldOut")) : Log_1
            .Log.CheckError() && Log_1.Log.Error("TowerDefense", 74, "刷新塔防商店时，商品信息不存在")
    }
}
exports.TrapDefenseShopView = TrapDefenseShopView;
//# sourceMappingURL=TrapDefenseShopView.js.map
