"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingSubView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivitySubViewBase_1 = require("../../Activity/View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../Activity/View/SubView/ActivitySubViewGeneralInfo"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem");
class BossPilingSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.BtnReward = void 0, this.CommonInfoPanel = void 0, this.K4g = () => {
            UiManager_1.UiManager.OpenView("BossPilingTaskView")
        }, this.iGu = () => {
            var e;
            this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView(
                "BossPilingMainView") : (e = this.ActivityBaseData.GetUnFinishPreGuideQuestId(),
                LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .BossPilingQuestClicked, !0), UiManager_1.UiManager.OpenView("QuestView", e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            e = (this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this
                .CommonInfoPanel.SetData(this.ActivityBaseData), e.push(this.CommonInfoPanel
                    .CreateThenShowByActorAsync(this.GetItem(0)
                        .GetOwner())), this.BtnReward = new ButtonItem_1.ButtonItem(this.GetItem(1)),
                await Promise.all(e), this.CommonInfoPanel.SetClickFunc(this.iGu), ModelManager_1.ModelManager
                .BossPilingModel.GetActivityData()
                .CheckLevelRedDot()),
            e = (this.CommonInfoPanel.SetFunctionRedDotVisible(e), this.ActivityBaseData
                .GetPreGuideQuestFinishState() ? "BossPilingActivity_Go" : "JumpToQuestText");
        this.CommonInfoPanel.SetBtnText(e), this.BtnReward.SetFunction(this.K4g)
    }
    OnRefreshView() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this
            .ActivityBaseData.Id), this.CommonInfoPanel?.OnRefreshView();
        var e = ModelManager_1.ModelManager.BossPilingModel.GetActivityData()
            .CheckLevelRedDot();
        this.CommonInfoPanel.SetFunctionRedDotVisible(e), this.BtnReward.SetUiActive(this.ActivityBaseData
            ?.IsUnLock() ?? !1), this.BtnReward.UnBindRedDot(), this.BtnReward.BindRedDot(
            "BossPilingReward");
        e = ModelManager_1.ModelManager.BossPilingModel.GetActivityData()
            .GetTaskNumState();
        this.BtnReward.SetText(e[0] + "/" + e[1])
    }
    OnBeforeHide() {
        this.BtnReward.UnBindRedDot()
    }
}
exports.BossPilingSubView = BossPilingSubView;
//# sourceMappingURL=BossPilingSubView.js.map
