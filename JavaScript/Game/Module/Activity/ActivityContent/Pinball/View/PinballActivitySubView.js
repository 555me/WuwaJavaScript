"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballActivitySubView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo"),
    RecommendQuestTipsSubPanel_1 = require("../../DirectTrain/SubView/RecommendQuestTipsSubPanel");
class PinballActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.CommonInfoPanel = void 0, this.o6C = void 0,
            this.n6C = void 0, this.cxl = void 0, this.DSe = e => {
                this.QBp(e) && this.RefreshView()
            }, this.v3p = e => {
                0 !== e && !this.QBp(e) || this.BNe()
            }, this.PWa = e => {
                e === this.ActivityBaseData?.Id && this.h6C()
            }, this.tWt = () => {
                var e;
                this.ActivityBaseData && (this.ActivityBaseData.GetPreGuideQuestFinishState() ?
                    ActivityControllerHolder_1.ActivityControllerHolder.PinballController
                .OpenMainRootView() : 0 < (e = this.ActivityBaseData.GetUnFinishPreGuideQuestId()) &&
                    UiManager_1.UiManager.OpenView("QuestView", e))
            }, this.s6C = () => {
                UiManager_1.UiManager.OpenView("PinballLimitedRewardView", this.ActivityBaseData)
            }, this.a6C = () => {
                UiManager_1.UiManager.OpenView("PinballPermanentRewardView", this.ActivityBaseData)
            }, this.wRp = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(237);
                e.FunctionMap.set(2, () => {
                    UiManager_1.UiManager.OpenView("QuestView", this.ActivityBaseData
                        .GetRecommendTaskId())
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange, this.DSe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnQuestRedDotStateChange, this.v3p)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange, this.DSe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestRedDotStateChange, this.v3p)
    }
    QBp(e) {
        var t = this.ActivityBaseData;
        if (t) {
            if (t.GetRecommendTaskId() === e) return !0;
            t = t.GetPreGuideQuestIds();
            if (t)
                for (const i of t)
                    if (i === e) return !0
        }
        return !1
    }
    async OnBeforeStartAsync() {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.CommonInfoPanel
            .SetData(this.ActivityBaseData);
        var e = [this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())],
            t = this.GetItem(6);
        t && (this.cxl = new RecommendQuestTipsSubPanel_1.RecommendQuestTipsSubPanel, e.push(this.cxl
                .CreateThenShowByActorAsync(t.GetOwner()))), await Promise.all(e), this.cxl
            ?.BindClickBtnTipsCallBack(this.wRp), this.o6C = new ButtonItem_1.ButtonItem(this.GetItem(1)), this
            .o6C.SetFunction(this.s6C), this.o6C.SetButtonAllowEventBubbleUp(!0), this.n6C = new ButtonItem_1
            .ButtonItem(this.GetItem(2)), this.n6C.SetFunction(this.a6C), this.n6C.SetButtonAllowEventBubbleUp(!
                0)
    }
    OnRefreshView() {
        this.CommonInfoPanel?.OnRefreshView(), this._Fe(), this.h6C(), this.PRp()
    }
    _Fe() {
        var e = this.CommonInfoPanel.GetFunctional(),
            t = {
                UnlockBtnTextId: "LongShanStage_Join01",
                UnlockBtnFunction: this.tWt
            };
        e.RefreshGeneralPerformance(t), e?.FunctionButton?.SetButtonAllowEventBubbleUp(!0)
    }
    OnTimer(e) {
        this.l6C()
    }
    h6C() {
        this.l6C(), this._6C(), this.BNe()
    }
    l6C() {
        var e = this.ActivityBaseData.CheckIfInRewardTime();
        this.o6C?.SetUiActive(e), e && (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
            "Pinball_Main_LimitedRewardTime")) && (e = ModelManager_1.ModelManager.ActivityModel
            .GetRemainTimeText(this.ActivityBaseData.EndRewardTime, e), this.o6C?.SetText(e ?? ""))
    }
    _6C() {
        var [e, t] = this.ActivityBaseData.GetPermanentTaskProgress();
        this.n6C?.SetText(e + "/" + t)
    }
    BNe() {
        var e = this.ActivityBaseData,
            t = e.CheckIfInRewardTime() && e.GetTimeLimitTaskList()
            .some(e => e.IsUnclaimed),
            i = e.GetPermanentTaskList()
            .some(e => e.IsUnclaimed);
        this.o6C?.SetRedDotVisible(t), this.n6C?.SetRedDotVisible(i), this.CommonInfoPanel
            ?.SetFunctionRedDotVisible(e.IsMainHubEntranceHasRedDot())
    }
    PRp() {
        var e, t;
        this.cxl && ((t = this.ActivityBaseData)
            .GetRecommendTaskId() ? (e = !t.IsRecommendTaskFinished(), this.cxl.SetUiActive(e), e && (e = t
                .GetRecommendTaskDisplayName(), t = t.GetRecommendTaskTips(), StringUtils_1.StringUtils
                .IsEmpty(t) ? this.cxl.SetTipsTxt(e) : (t = MultiTextLang_1.configMultiTextLang
                    .GetLocalTextNew(t), t = StringUtils_1.StringUtils.IsEmpty(t) ? e : StringUtils_1
                    .StringUtils.Format(t, e), this.cxl.SetTipsTxt(t)))) : this.cxl.SetUiActive(!1))
    }
}
exports.PinballActivitySubView = PinballActivitySubView;
//# sourceMappingURL=PinballActivitySubView.js.map
