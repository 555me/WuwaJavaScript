"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PayShopSkinView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    TabComponent_1 = require("../../Common/TabComponent/TabComponent"),
    TabViewComponent_1 = require("../../Common/TabComponent/TabViewComponent"),
    PayShopDefine_1 = require("../PayShopDefine"),
    PayShopSwitchItem_1 = require("./TabItem/PayShopSwitchItem");
class PayShopSkinView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.TabGroup = void 0, this.TabViewComponent = void 0, this.TabList = [], this.CurrentSelectTabId = 0, this._3i = 0, this.ZZf = [], this.veg = !1, this.fqe = (e, i) => {
            return new PayShopSwitchItem_1.PayShopSwitchItem
        }, this.pqe = e => {
            this.CurrentSelectTabId = this.TabList[e];
            var i = this.CurrentSelectTabId,
                t = PayShopDefine_1.skinTabView[i],
                e = this.TabGroup.GetTabItemByIndex(e);
            this.TabViewComponent.ToggleCallBack(i, t, e, this._3i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [2, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        this.TabGroup = new TabComponent_1.TabComponent(this.GetHorizontalLayout(2).GetRootComponent(), this.fqe, this.pqe, this.GetItem(3)), this.GetLoopScrollViewComponent(1).RootUIComp.SetUIActive(!1), this.GetItem(0).SetUIActive(!1), this.GetItem(6).SetUIActive(!1), this.TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(7)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 27, "PayShop:TabView 界面Start", ["ViewName", this.GetViewName()])
    }
    OnBeforeShow() {
        this._3i = this.Params, this.GetText(5).SetUIActive(!1), this.eeg()
    }
    OnHideUiTabViewBase(e) {
        e && this.TabGroup.ResetSelectIndex(), this.ZZf = []
    }
    OnAfterShow() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 27, "PayShop:TabView 界面AfterShow", ["ViewName", this.GetViewName()])
    }
    OnBeforeHide() {
        this.TabViewComponent.SetCurrentTabViewState(!1)
    }
    async CHe() {
        var e, i, t = this.TabList.length,
            t = (await this.TabGroup.RefreshTabItemByLengthAsync(t), this.TabGroup.GetTabItemMap());
        for ([e, i] of t) i.UpdateView(this._3i, this.TabList[e]), i.BindRedDot("PayShopTab", this.TabList[e])
    }
    OnBeforeDestroy() {
        this.TabGroup.Destroy(), this.TabViewComponent && (this.TabViewComponent.DestroyTabViewComponent(), this.TabViewComponent = void 0)
    }
    RefreshView(e) {
        this.eeg()
    }
    OnTickUiTabViewBase(e) {
        if (this.veg)
            if (!this.ZZf || this.ZZf.length <= 0) this.veg = !1;
            else {
                var i = [],
                    t = [];
                for (const s of this.ZZf)(s.NeedUpdate() || s.NeedDown()) && (s.IsDirect() ? i : t).push(s.GetGoodsId());
                t.length <= 0 && i.length <= 0 || (this.veg = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 27, "PayShop:Skin 请求刷新商品", ["goodsList", t]), 0 < t.length && ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopItemUpdate(t), 0 < i.length && ControllerHolder_1.ControllerHolder.PayGiftController.SendPayGiftInfoRequest(!0))
            }
    }
    teg() {
        var e = [];
        for (const i of ModelManager_1.ModelManager.PayShopModel.GetPayShopGoodsByTabType(6, 3)) i.IsShowInShop() && (i.InUpdateTime() || i.InUnPermanentSellTime() || i.WillSell()) && e.push(i);
        this.ZZf = e, this.veg = 0 < this.ZZf.length
    }
    eeg() {
        var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTableList(6);
        this.teg(), this.TabList = e.filter(e => 3 !== e || 0 < ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(6, e).length);
        let i = 0;
        if (this.ExtraParams) {
            var t = this.ExtraParams;
            for (let e = 0; e < this.TabList.length; e++)
                if (this.TabList[e] === t) {
                    i = e;
                    break
                }
        } else i = this.TabGroup.TryGetSelectedIndex(i);
        this.CHe().finally(() => {
            this.TabGroup.SelectToggleByIndex(i, !0), this.TabViewComponent.SetCurrentTabViewState(!0)
        })
    }
}
exports.PayShopSkinView = PayShopSkinView;
//# sourceMappingURL=PayShopSkinView.js.map