"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchSubView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo"),
    RecommendQuestTipsSubPanel_1 = require("../DirectTrain/SubView/RecommendQuestTipsSubPanel");
class DropCatchSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.CommonInfoPanel = void 0, this.cxl = void 0, this.Jk_ = () => {
            var e;
            ModelManager_1.ModelManager.GameModeModel?.IsMulti ? ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId("CoinCatch_MultiBan_Text") : (this
                    .ActivityBaseData?.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView(
                        "DropCatchLevelSelectView") : (e = this.ActivityBaseData
                    .GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", e)),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityTab, this
                        .ActivityBaseData.Id))
        }, this.mxl = () => {
            var e, i = CommonParamById_1.configCommonParamById.GetIntConfig("DropCatchPreQuestId");
            ModelManager_1.ModelManager.QuestNewModel.GetQuest(i) || (e = CommonParamById_1
                    .configCommonParamById.GetStringConfig("DropCatchPreQuestTips"),
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(e)), UiManager_1
                .UiManager.OpenView("QuestView", i)
        }, this.Nqe = () => {
            var e, i, t = this.ActivityBaseData;
            void 0 !== t && (i = t?.GetFinishLevelCount(), e = ConfigManager_1.ConfigManager.DropCatchConfig
                .GetDropCatchGameplayByActivityId(t.Id)
                ?.length ?? 0, this.GetText(1)
                ?.SetText(`<color=#81e869>${i}</color>/` + e), i = t?.GetCanReceive(), this
                .CommonInfoPanel?.GetFunctional()
                ?.FunctionButton?.SetRedDotVisible(i))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.CommonInfoPanel
            .SetData(this.ActivityBaseData);
        var e = this.GetItem(0)
            .GetOwner();
        await this.CommonInfoPanel.CreateThenShowByActorAsync(e), this.cxl = new RecommendQuestTipsSubPanel_1
            .RecommendQuestTipsSubPanel, await this.cxl.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.cxl.BindClickBtnTipsCallBack(this.mxl)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DropCatchActivityRewardUpdate, this.Nqe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DropCatchActivityRewardUpdate, this.Nqe)
    }
    OnRefreshView() {
        this.CommonInfoPanel?.OnRefreshView(), this.Nqe(), this._Fe(), this.Cxl()
    }
    Cxl() {
        var e = this.PwC();
        this.cxl.SetUiActive(e), e && (e = CommonParamById_1.configCommonParamById.GetStringConfig(
            "DropCatchPreQuestTips"), this.cxl.SetTipsTxtByTextId(e))
    }
    PwC() {
        var e = this.ActivityBaseData.IsUnLock(),
            i = this.ActivityBaseData.CanPreOpen();
        return !e && i
    }
    _Fe() {
        var e = this.CommonInfoPanel.GetFunctional(),
            i = {
                UnlockBtnTextId: "LongShanStage_Join01",
                UnlockBtnFunction: this.Jk_
            };
        e.RefreshGeneralPerformance(i)
    }
}
exports.DropCatchSubView = DropCatchSubView;
//# sourceMappingURL=DropCatchSubView.js.map
