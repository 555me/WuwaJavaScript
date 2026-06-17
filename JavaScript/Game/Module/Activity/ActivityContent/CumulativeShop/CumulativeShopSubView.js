"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CumulativeShopSubView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    PayShopItem_1 = require("../../../PayShop/PayShopTab/TabItem/PayShopItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    TIMEGAP = 1e3;
class CumulativeShopSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.Oy1 = void 0, this.LNe = void 0, this.uxl = void 0, this.vVt = void 0, this
            .PayShopGoodsList = [], this.TDe = void 0, this.Ftl = "", this.CF1 = "", this.qy1 = () => {
                UiManager_1.UiManager.OpenView("CumulativeShopTaskView")
            }, this.sGe = () => {
                return new PayShopItem_1.PayShopItem
            }, this.GetProxyData = i => this.PayShopGoodsList[i], this.t3i = (i, e, t) => {
                215 === e && this.vVt.RefreshAllGridProxies()
            }, this.i3i = i => {
                this.RefreshLoopScroll()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UITexture],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIText]
        ]
    }
    OnSetData() {
        this.Oy1 = this.ActivityBaseData
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(4),
            i = (this.uxl = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.Oy1), await this.uxl
                .CreateThenShowByActorAsync(i.GetOwner()), this.uxl.FunctionButton.SetFunction(this.qy1), this
                .uxl.FunctionButton.SetLocalTextNew("LeiXiao_GetScore"), this.GetItem(0));
        this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.LNe.CreateThenShowByActorAsync(i
            .GetOwner()), this.vVt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2),
            this.GetItem(3)
            .GetOwner(), this.sGe)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GoodsSoldOut, this.i3i), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RefreshGoods, this.t3i)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GoodsSoldOut, this.i3i), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods, this.t3i)
    }
    OnStart() {
        this.Ftl = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("LeiXiao_GetScore_prompt") ?? "",
            this.CF1 = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("ActivityRemainingTime") ??
            "", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "keyActivity_105100001_Desc"), this.LNe
            .SetActivityBaseData(this.Oy1), this.LNe.SetTitleByText(this.Oy1.GetTitle()), this.LNe
            .SetTimeTextVisible(!0);
        var i = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.Oy1.EndShowTime, this.CF1) ??
            "";
        this.LNe.SetTimeTextByText(i), this.RefreshLoopScroll(), this.FG1()
    }
    OnRefreshView() {
        var i = this.Oy1?.CurrencyId ?? 0,
            e = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetActivityViewCurrency, [i]), this
                .BNe(), this.GetTexture(6)),
            e = (0 < i && this.SetItemIcon(e, i), this.Oy1?.TotalScore ?? 0),
            i = this.GetText(7);
        LguiUtil_1.LguiUtil.SetLocalTextNew(i, "LeiXiao_AllScore", [e])
    }
    OnAfterShow() {
        this.kot()
    }
    RefreshLoopScroll() {
        var i = this.Oy1?.ShopId ?? 0;
        this.PayShopGoodsList = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(i), this.vVt
            .ReloadProxyData(this.GetProxyData, this.PayShopGoodsList.length, !1), this.vVt
            .GetUiAnimController()
            .Play()
    }
    kot() {
        this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.o3i(), this.FG1()
        }, TIMEGAP)
    }
    xHe() {
        void 0 !== this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    OnBeforeHide() {
        this.xHe()
    }
    o3i() {
        this.LNe.SetTimeTextVisible(!0);
        var i = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.Oy1.EndShowTime, this.CF1) ??
            "";
        this.LNe.SetTimeTextByText(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .DiscountShopTimerRefresh)
    }
    FG1() {
        var i = this.Oy1.EndOpenTime;
        i <= TimeUtil_1.TimeUtil.GetServerTime() ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9),
            "CumulativeShopOpenTimeEnd"), this.uxl.FunctionButton.SetEnableClick(!1)) : (i = ModelManager_1
            .ModelManager.ActivityModel.GetRemainTimeText(i, this.Ftl), this.GetText(9)
            .SetText(i))
    }
    BNe() {
        var i = this.Oy1.GetAnyTaskRedDot();
        this.uxl.SetFunctionRedDotVisible(i)
    }
}
exports.CumulativeShopSubView = CumulativeShopSubView;
//# sourceMappingURL=CumulativeShopSubView.js.map
