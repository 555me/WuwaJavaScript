"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffReportDetailItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    SheriffReportDetailItemProgress_1 = require("./SheriffReportDetailItemProgress");
class SheriffReportDetailItem extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.ZOi = void 0, this.WT0 = void 0, this.ConfirmBtn = void 0, this.AnomalyInfo =
            void 0, this.CriminalInfo = void 0, this.CloseViewCallback = void 0, this.KT0 = () => {
                UiManager_1.UiManager.OpenView("SheriffShowClueViewPop", this.AnomalyInfo.AnomalyId)
            }, this.V7f = e => {
                var i;
                ModelManager_1.ModelManager.SheriffModel.CheckGameplayActivated(this.AnomalyInfo.AnomalyId) &&
                    ModelManager_1.ModelManager.SheriffModel.CheckInBehaviorTreeRange(this.AnomalyInfo
                        .AnomalyId) ? ModelManager_1.ModelManager.SheriffModel.CheckInReasoningNode(this
                        .AnomalyInfo.AnomalyId) ? (i = ConfigManager_1.ConfigManager.SheriffConfig
                        .GetAnomalyConfigById(this.AnomalyInfo.AnomalyId), ActivityControllerHolder_1
                        .ActivityControllerHolder.SheriffController.OpenAnalysisClueView(i.QuestionId)) :
                    UiManager_1.UiManager.ResetToBattleView() : EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.OnGotoAnomaly, this.AnomalyInfo.AnomalyId), this.CloseViewCallback?.()
            }, this.V2e = () => {
                var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return e.ShowReceivedCallBack = this.XFp, e
            }, this.XFp = e => 0 !== this.AnomalyInfo.EndingTime, this.QT0 = () => {
                return new SheriffReportDetailItemProgress_1.SheriffReportDetailItemProgress
            }, this.fD0 = () => {
                TimerSystem_1.TimerSystem.Next(() => {
                    this.OnLateUpdate()
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UILoopScrollViewComponent],
            [7, UE.UIItem],
            [8, UE.UIScrollViewWithScrollbarComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [14, this.KT0]
        ]
    }
    OnStart() {
        var e = this.ExtraParams,
            i = e.CriminalId;
        this.CloseViewCallback = e.CloseCallback, this.CriminalInfo = ModelManager_1.ModelManager.SheriffModel
            .GetCriminalInfo(i), this.AnomalyInfo = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(this
                .CriminalInfo.AnomalyId), this.ConfirmBtn = new ButtonItem_1.ButtonItem(this.GetItem(15)), this
            .ConfirmBtn.SetFunction(this.V7f), this.XT0(), this.ZOi = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(6), this.GetItem(7)
                .GetOwner(), this.V2e), this.WT0 = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(8), this.QT0), this.KGt(), this.YT0()
    }
    XT0() {
        var e = this.CriminalInfo.State,
            i = 0 === e,
            t = ConfigManager_1.ConfigManager.SheriffConfig.GetIdentityConfigById(this.CriminalInfo.Identity),
            r = 0 === t.IdentityState,
            i = i || r,
            r = 2 === e;
        this.GetItem(1)
            ?.SetUIActive(i), this.GetItem(2)
            ?.SetUIActive(!i), this.GetItem(5)
            ?.SetUIActive(r), i || (this.GetText(4)
                ?.ShowTextNew(t.Name), this.SetTextureByPath(t.IconReport, this.GetTexture(3)))
    }
    KGt() {
        var e = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(this.AnomalyInfo.AnomalyId),
            e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.DropId);
        this.ZOi?.RefreshByData(e)
    }
    YT0() {
        var e = this.AnomalyInfo.AnomalyId,
            i = ModelManager_1.ModelManager.SheriffModel.GetAnomalyProgressPercent(e),
            t = 100 === i ? "Sheriff_EventProgress_19" : "Sheriff_EventProgress_1",
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t, i + "%"), this.L20()),
            r = [];
        for (const h of t) {
            var s = ConfigManager_1.ConfigManager.SheriffConfig.GetProgressConfigById(h);
            r.push(s)
        }
        this.WT0?.RefreshByData(r, this.fD0, !0);
        var i = 0 !== this.AnomalyInfo.EndingTime;
        this.GetItem(16)
            ?.SetUIActive(i), this.GetItem(10)
            ?.SetUIActive(!i), this.GetItem(12)
            ?.SetUIActive(!i), i || (t = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(e)
                .Type, this.GetText(13)
                ?.SetUIActive(0 < t), i = ModelManager_1.ModelManager.SheriffModel.GetClueListByAnomalyId(e),
                t = 0 < (e = this.AnomalyInfo.ClueIds.length) && 0 < t, this.GetButton(14)
                ?.RootUIComp.SetUIActive(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13),
                    "Sheriff_EventProgress_9", Math.min(e, i.length), i.length), t = this.GetText(13)
                .changeColor, this.GetText(13)
                ?.SetChangeColor(e !== i.length, t), this.RefreshTargetPanel())
    }
    L20() {
        if (0 < this.AnomalyInfo.ProgressIds.length) return this.AnomalyInfo.ProgressIds;
        var e = this.AnomalyInfo.AnomalyId,
            i = [];
        for (const t of ConfigManager_1.ConfigManager.SheriffConfig.GetProgressConfigListByAnomalyId(e)) 1 === t
            .ProgressType && i.push(t.Id);
        return i
    }
    RefreshTargetPanel() {
        var e;
        ModelManager_1.ModelManager.SheriffModel.CheckGameplayActivated(this.AnomalyInfo.AnomalyId) ?
            ModelManager_1.ModelManager.SheriffModel.CheckInBehaviorTreeRange(this.AnomalyInfo.AnomalyId) ?
            ModelManager_1.ModelManager.SheriffModel.CheckInReasoningNode(this.AnomalyInfo.AnomalyId) ? (
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), "Sheriff_EventProgress_8"), this
                .ConfirmBtn?.SetShowText("Sheriff_EventProgress_11")) : (e = ModelManager_1.ModelManager
                .SheriffModel.GetCurrentBehaviorTreeNodeText(this.AnomalyInfo.AnomalyId), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(11), e), this.ConfirmBtn?.SetShowText("Sheriff_EventProgress_10")
                ) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), "Sheriff_EventProgress_7"), this
                .ConfirmBtn?.SetShowText("Sheriff_EventProgress_10")) : (LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(11), "Sheriff_EventProgress_6"), this.ConfirmBtn?.SetShowText(
                "Sheriff_EventProgress_10"))
    }
    OnLateUpdate() {
        this.GetScrollViewWithScrollbar(8)
            .OnLateUpdate.Bind(() => {
                TimerSystem_1.TimerSystem.Next(() => {
                        var e = this.WT0?.GetScrollItemList() ?? [];
                        0 < e.length && (e = this.WT0.GetItemByIndex(e.length - 1), this
                            .GetScrollViewWithScrollbar(8)
                            .ScrollTo(e, !1))
                    }), this.GetScrollViewWithScrollbar(8)
                    .OnLateUpdate.Unbind()
            })
    }
}
exports.SheriffReportDetailItem = SheriffReportDetailItem;
//# sourceMappingURL=SheriffReportDetailItem.js.map
