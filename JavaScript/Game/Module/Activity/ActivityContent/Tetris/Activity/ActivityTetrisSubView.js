"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityTetrisSubView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo"),
    ActivityTetrisController_1 = require("./ActivityTetrisController");
class ActivityTetrisSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.CommonInfoPanel = void 0, this.GTg = () => {
            var e;
            ModelManager_1.ModelManager.GameModeModel.IsMulti ? ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("Farm_ConnectBan") : this.ActivityBaseData
                .GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("TetrisSelectLevelView") : (
                    e = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView(
                        "QuestView", e))
        }, this.$bC = e => {
            this.Nqe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTetrisChallengeStateUpdate, this.$bC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTetrisChallengeStateUpdate, this.$bC)
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.CommonInfoPanel
            .SetData(this.ActivityBaseData), e.push(this.CommonInfoPanel.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner())), await Promise.all(e), this.CommonInfoPanel.SetClickFunc(this.GTg), this
            .CommonInfoPanel.SetBtnText("Tetristext_02")
    }
    OnRefreshView() {
        this.BNe()
    }
    BNe() {
        var e = this.ActivityBaseData.GetPreGuideQuestFinishState() && ActivityTetrisController_1
            .ActivityTetrisController.GetRedPointShow();
        this.CommonInfoPanel.SetFunctionRedDotVisible(e)
    }
    OnStart() {
        this.Nqe()
    }
    Nqe() {
        var e;
        this.ActivityBaseData.GetPreGuideQuestFinishState() ? (this.GetItem(3)
                ?.SetUIActive(!0), e = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData(), this
                .GetText(1)
                ?.SetText(e.GetCompleteChallengeCount()
                    .toString() + "/" + e.GetDisplayChallengeCount()
                    .toString())) : this.GetItem(3)
            ?.SetUIActive(!1)
    }
}
exports.ActivityTetrisSubView = ActivityTetrisSubView;
//# sourceMappingURL=ActivityTetrisSubView.js.map
