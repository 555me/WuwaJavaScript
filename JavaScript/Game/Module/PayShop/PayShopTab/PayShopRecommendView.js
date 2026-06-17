"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PayShopRecommendView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    TabComponent_1 = require("../../Common/TabComponent/TabComponent"),
    TabViewComponent_1 = require("../../Common/TabComponent/TabViewComponent"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    PayShopDefine_1 = require("../PayShopDefine"),
    PayShopRecommendSwitchItem_1 = require("./TabItem/PayShopRecommendSwitchItem");
class RecommendData {
    constructor() {
        this.TabViewName = void 0, this.Param = void 0, this.TabName = "", this.Id = 0, this.Sort = 0, this
            .HasBought = !1, this.TabImage = ""
    }
}
class PayShopRecommendView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.TabGroup = void 0, this.TabViewComponent = void 0, this.CurrentSelectTabId =
            0, this.pk = 0, this.$Sl = [], this.fqe = (e, i) => {
                return new PayShopRecommendSwitchItem_1.PayShopRecommendSwitchItem
            }, this.pqe = e => {
                var i = this.$Sl[e],
                    t = i.TabViewName,
                    o = this.TabGroup.GetTabItemByIndex(e),
                    n = i.Id,
                    t = (this.TabViewComponent.ToggleCallBack(e, t, o, n, e), new LogReportDefine_1
                        .OnClickPayShopTabLogEvent);
                t.i_shop_id = 1, t.i_tab_id = i.Id, ControllerHolder_1.ControllerHolder.LogReportController
                    .LogReport(t)
            }, this.Mtp = (e, i) => e.HasBought !== i.HasBought ? e.HasBought ? 1 : -1 : e.Sort - i.Sort
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem],
            [0, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.TabGroup = new TabComponent_1.TabComponent(this.GetHorizontalLayout(0)
                .GetRootComponent(), this.fqe, this.pqe, this.GetItem(1)), this.TabViewComponent =
            new TabViewComponent_1.TabViewComponent(this.GetItem(3), 1), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("Shop", 10, "PayShop:TabView 界面Start", ["ViewName", this.GetViewName()])
    }
    OnTickUiTabViewBase(e) {
        var i = TimeUtil_1.TimeUtil.GetServerTime();
        1 <= i - this.pk && (this.pk = i, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .DiscountShopTimerRefresh))
    }
    OnShowUiTabViewFromToggle() {
        this.f4e()
    }
    OnShowUiTabViewFromView() {
        this.TabViewComponent.SetCurrentTabViewState(!0)
    }
    OnHideUiTabViewBase(e) {
        this.TabViewComponent.SetCurrentTabViewState(!1)
    }
    f4e() {
        this.XSl();
        let i = 0;
        if (this.ExtraParams) {
            var t = this.ExtraParams;
            if (void 0 !== t)
                for (let e = 0; e < this.$Sl.length; e++)
                    if (this.$Sl[e].Id === t) {
                        i = e;
                        break
                    }
        }
        this.TabGroup.ResetLastSelectTab(), this.CHe()
            .finally(() => {
                this.TabGroup.SelectToggleByIndex(i, !0), this.TabViewComponent.SetCurrentTabViewState(!0)
            })
    }
    XSl() {
        this.$Sl = [];
        for (const t of ModelManager_1.ModelManager.PayShopModel.GetNeedShowRecommendData()) {
            var e = new RecommendData;
            if (1 === t.RecommendType) e.TabViewName = PayShopDefine_1.recommendTabView[2];
            else if (2 === t.RecommendType) e.TabViewName = PayShopDefine_1.recommendTabView[3];
            else if (3 === t.RecommendType) {
                if (!ModelManager_1.ModelManager.WeekCardModel.GetViewModel(0)
                    .IsKindOpen()) continue;
                e.TabViewName = PayShopDefine_1.recommendTabView[4]
            } else 4 === t.RecommendType && (e.TabViewName = PayShopDefine_1.recommendTabView[5]);
            var i = 4 === t.RecommendType || 2 === t.RecommendType ? t.RecommendId : void 0;
            e.HasBought = ModelManager_1.ModelManager.PayShopModel.CheckRecommendHasBought(t.RecommendType, i),
                e.TabName = t.TabName, e.TabImage = t.TabImage, e.Param = t.RecommendId, e.Id = t.Id, e.Sort = t
                .Sort, this.$Sl.push(e)
        }
        this.$Sl.sort(this.Mtp)
    }
    OnAfterShow() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:TabView 界面AfterShow", ["ViewName", this
            .GetViewName()
        ])
    }
    async CHe() {
        var e, i, t = this.$Sl.length,
            t = (await this.TabGroup.RefreshTabItemByLengthAsync(t), this.TabGroup.GetTabItemMap());
        for ([e, i] of t) {
            i.BindRedDot("PayShopTab", this.$Sl[e].Id), i.UpdateTitle(this.$Sl[e].TabName);
            var o = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.$Sl[e].TabImage);
            i.UpdateTabImage(o), i.GetRootItem()
                .SetUIActive(!1), i.GetRootItem()
                .SetUIActive(!0)
        }
    }
    OnBeforeDestroy() {
        this.TabGroup.Destroy(), this.TabViewComponent && (this.TabViewComponent.DestroyTabViewComponent(), this
            .TabViewComponent = void 0)
    }
    RefreshView() {
        this.f4e()
    }
}
exports.PayShopRecommendView = PayShopRecommendView;
//# sourceMappingURL=PayShopRecommendView.js.map
