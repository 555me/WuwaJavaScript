"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PayShopRecommendView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    TabComponent_1 = require("../../Common/TabComponent/TabComponent"),
    TabViewComponent_1 = require("../../Common/TabComponent/TabViewComponent"),
    PayShopDefine_1 = require("../PayShopDefine"),
    PayShopSwitchItem_1 = require("./TabItem/PayShopSwitchItem");
class RecommendData {
    constructor() {
        this.TabViewName = void 0, this.Param = void 0, this.TabName = "", this.Id = 0, this.Sort = 0
    }
}
class PayShopRecommendView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.TabGroup = void 0, this.TabViewComponent = void 0, this.CurrentSelectTabId = 0, this.$Sl = [], this.fqe = (e, t) => {
            return new PayShopSwitchItem_1.PayShopSwitchItem
        }, this.pqe = e => {
            var t = this.$Sl[e],
                i = t.TabViewName,
                o = this.TabGroup.GetTabItemByIndex(e),
                t = t.Id;
            this.TabViewComponent.ToggleCallBack(e, i, o, t, e)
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
        this.TabGroup = new TabComponent_1.TabComponent(this.GetHorizontalLayout(2).GetRootComponent(), this.fqe, this.pqe, this.GetItem(3)), this.GetLoopScrollViewComponent(1).RootUIComp.SetUIActive(!1), this.GetItem(0).SetUIActive(!1), this.GetItem(6).SetUIActive(!1), this.TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(7), 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:TabView 界面Start", ["ViewName", this.GetViewName()])
    }
    OnShowUiTabViewFromToggle() {
        this.GetText(5).SetUIActive(!1), this.XSl();
        let e = 0;
        this.ExtraParams && (e = this.ExtraParams) >= this.$Sl.length && (e = 0), this.TabGroup.ResetLastSelectTab(), this.CHe().finally(() => {
            this.TabGroup.SelectToggleByIndex(e, !0), this.TabViewComponent.SetCurrentTabViewState(!0)
        })
    }
    XSl() {
        this.$Sl = [];
        for (const t of ModelManager_1.ModelManager.PayShopModel.GetNeedShowRecommendData()) {
            var e = new RecommendData;
            1 === t.RecommendType ? e.TabViewName = PayShopDefine_1.recommendTabView[2] : 2 === t.RecommendType && (e.TabViewName = PayShopDefine_1.recommendTabView[3]), e.TabName = t.TabName, e.Param = t.RecommendId, e.Id = t.Id, e.Sort = t.Sort, this.$Sl.push(e)
        }
        this.$Sl.sort((e, t) => e.Sort - t.Sort)
    }
    OnAfterShow() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:TabView 界面AfterShow", ["ViewName", this.GetViewName()])
    }
    async CHe() {
        var e, t, i = this.$Sl.length,
            i = (await this.TabGroup.RefreshTabItemByLengthAsync(i), this.TabGroup.GetTabItemMap());
        for ([e, t] of i) t.BindRedDot("PayShopTab", this.$Sl[e].Id), t.UpdateTitle(this.$Sl[e].TabName), t.GetRootItem().SetUIActive(!1), t.GetRootItem().SetUIActive(!0)
    }
    OnBeforeDestroy() {
        this.TabGroup.Destroy(), this.TabViewComponent && (this.TabViewComponent.DestroyTabViewComponent(), this.TabViewComponent = void 0)
    }
}
exports.PayShopRecommendView = PayShopRecommendView;
//# sourceMappingURL=PayShopRecommendView.js.map