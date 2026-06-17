"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymThird5ActivitySubView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LordGymDefine_1 = require("../../../LordGym/LordGymDefine"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo"),
    LordGymBossCard_1 = require("./LordGymBossCard");
class LordGymThird5ActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.CommonInfoPanel = void 0, this.BossCard =
            void 0, this.tWt = () => {
                this.ActivityBaseData.ReadRedDot(), this.ActivityBaseData.GetPreGuideQuestFinishState() ?
                    ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel() ? ControllerHolder_1
                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_600064_Text") :
                    ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ControllerHolder_1
                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_200172_Text") :
                    ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(
                        LordGymDefine_1.THIRD5_ENTRANCE_ID) : UiManager_1.UiManager.OpenView("QuestView", this
                        .ActivityBaseData.GetUnFinishPreGuideQuestId())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.CommonInfoPanel
            .SetData(this.ActivityBaseData), this.BossCard = new LordGymBossCard_1.LordGymBossCard;
        var e = [this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner()), this.BossCard.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner())];
        await Promise.all(e), this.CommonInfoPanel?.SetBtnText("LongShanStage_Join01"), this.CommonInfoPanel
            ?.SetClickFunc(this.tWt)
    }
    OnRefreshView() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityTab, this.ActivityBaseData.Id),
            this.CommonInfoPanel.SetFunctionRedDotVisible(this.ActivityBaseData.CheckRedDot()), this
            .CommonInfoPanel?.OnRefreshView();
        var e = ModelManager_1.ModelManager.LordGymModel.GetLordGymEntranceWithNewTag();
        0 === e.length ? this.GetItem(1)
            .SetUIActive(!1) : this.BossCard?.Refresh(e)
    }
}
exports.LordGymThird5ActivitySubView = LordGymThird5ActivitySubView;
//# sourceMappingURL=LordGymThird5ActivitySubView.js.map
