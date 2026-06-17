"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFlagChallengeController = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityFlagChallengeData_1 = require("./ActivityFlagChallengeData"),
    ActivityFlagChallengeSubView_1 = require("./ActivityFlagChallengeSubView");
class ActivityFlagChallengeController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.nye = () => {
            ModelManager_1.ModelManager.FlagChallengeBattleModel.IsNeedShowMainView && (ModelManager_1
                    .ModelManager.FlagChallengeBattleModel.IsNeedShowMainView = !1, this.Data) && !this.Data
                .CheckIfClose() && this.tHu()
        }
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    async OnOpenSubView(e, t) {
        return this.Data && "FlagChallengeMainView" === e ? !!await UiManager_1.UiManager.OpenViewAsync(
            "FlagChallengeMainView", this.Data) : Promise.resolve(!1)
    }
    OnOpenView(e) {
        e.GetPreGuideQuestFinishState() ? ControllerHolder_1.ControllerHolder.FlagChallengeController
            .OpenFlagChallengeMainView(e.Id) : (e = e.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager
                .OpenView("QuestView", e))
    }
    OnGetActivityResource(e) {
        return "UiItem_FlagChallengeMain"
    }
    OnCreateSubPageComponent(e) {
        return new ActivityFlagChallengeSubView_1.ActivityFlagChallengeSubView
    }
    OnCreateActivityData(e) {
        return this.Data = new ActivityFlagChallengeData_1.ActivityFlagChallengeData, this.Data
    }
    OnGetIsOpeningActivityRelativeView() {
        for (const e of ["FlagChallengeMainView", "FlagChallengeAreaDetailView"])
            if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
        return !1
    }
    tHu() {
        var e;
        this.Data && (e = new SplashScreenTask_1.SplashScreenTask(0, 1, () => {
            ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeMainView(
                this.Data.Id)
        }), ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e))
    }
}
exports.ActivityFlagChallengeController = ActivityFlagChallengeController;
//# sourceMappingURL=ActivityFlagChallengeController.js.map
