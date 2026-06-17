"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityLongShanController = void 0;
const LongShanActivityConfigByActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/LongShanActivityConfigByActivityId"),
    LongShanStageById_1 = require("../../../../../Core/Define/ConfigQuery/LongShanStageById"),
    LongShanTaskById_1 = require("../../../../../Core/Define/ConfigQuery/LongShanTaskById"),
    LongShanUiConfigById_1 = require("../../../../../Core/Define/ConfigQuery/LongShanUiConfigById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityLongShanData_1 = require("./ActivityLongShanData"),
    ActivitySubViewLongShan_1 = require("./ActivitySubViewLongShan"),
    ActivitySubViewRoleGrowing_1 = require("./RoleGrowing/ActivitySubViewRoleGrowing"),
    ActivitySubViewSevenHills_1 = require("./SevenHills/View/ActivitySubViewSevenHills"),
    ActivitySubViewTheme26_1 = require("./Theme26/ActivitySubViewTheme26");
class ActivityLongShanController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.TOe = e => {
                for (const i of ActivityLongShanController.wja()) i.UpdateStage(e.gMs)
            }
        }
        OnGetIsOpeningActivityRelativeView() {
            for (const i of ModelManager_1.ModelManager.ActivityModel.GetActivitiesByType(Protocol_1.Aki.Protocol
                    .uks.Proto_LongShanMainActivity))
                if (!i.CheckIfInShowTime()) {
                    let e = [];
                    switch (LongShanActivityConfigByActivityId_1.configLongShanActivityConfigByActivityId.GetConfig(
                            i.Id)
                        ?.Type) {
                        case 2:
                            e = ["RoleGrowingMainView", "RoleGrowingTaskView"];
                            break;
                        case 3:
                            e = ["SevenHillsMainView", "SevenHillsStageTaskView"];
                            break;
                        default:
                            e = ["Theme26MainView", "Theme26StageTaskView"]
                    }
                    for (const t of e)
                        if (UiManager_1.UiManager.IsViewOpen(t)) return !0
                } return !1
        }
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            switch (LongShanActivityConfigByActivityId_1.configLongShanActivityConfigByActivityId.GetConfig(e.Id)
                ?.Type) {
                case 1:
                    return "UiItem_LongshanMain";
                case 2:
                    return "UiItem_ActivityRoleGrowing";
                case 3:
                    return "UiItem_QiQiuGuide";
                case 4:
                    return "UiItem_ActivityThemeGuide26";
                default:
                    return ActivityLongShanController.GetActivityUiConfig(e.Id)
                        .SubViewId
            }
        }
        OnCreateSubPageComponent(e) {
            switch (LongShanActivityConfigByActivityId_1.configLongShanActivityConfigByActivityId.GetConfig(e.Id)
                ?.Type) {
                case 1:
                    return new ActivitySubViewLongShan_1.ActivitySubViewLongShan;
                case 2:
                    return new ActivitySubViewRoleGrowing_1.ActivitySubViewRoleGrowing;
                case 3:
                    return new ActivitySubViewSevenHills_1.ActivitySubViewSevenHills;
                case 4:
                    return new ActivitySubViewTheme26_1.ActivitySubViewTheme26;
                default:
                    return new ActivitySubViewTheme26_1.ActivitySubViewTheme26
            }
        }
        OnCreateActivityData(e) {
            return new ActivityLongShanData_1.ActivityLongShanData
        }
        OnShowActivityFirstUnlockView(e) {
            switch (LongShanActivityConfigByActivityId_1.configLongShanActivityConfigByActivityId.GetConfig(e.Id)
                ?.Type) {
                case 1:
                    UiManager_1.UiManager.OpenView("LongShanUnlockView");
                    break;
                case 3:
                    UiManager_1.UiManager.OpenView("ActivityUnlockTipSevenHillsView");
                    break;
                default:
                    UiManager_1.UiManager.OpenView("Theme26UnlockTipView", e)
            }
        }
        OnInit() {
            return !0
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(24924, this.TOe)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(24924)
        }
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange,
                ActivityLongShanController.qdi)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange,
                ActivityLongShanController.qdi)
        }
        static wja() {
            return ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks
                .Proto_LongShanMainActivity)
        }
        static GetActivityUiConfig(e) {
            e = LongShanActivityConfigByActivityId_1.configLongShanActivityConfigByActivityId.GetConfig(e);
            return LongShanUiConfigById_1.configLongShanUiConfigById.GetConfig(e.Type)
        }
        static ShowUnlockTip(e) {
            e = LongShanStageById_1.configLongShanStageById.GetConfig(e), e = LevelGeneralCommons_1
                .LevelGeneralCommons.GetConditionGroupHintText(e.OpenConditionId);
            ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(9, new LguiUtil_1
                .TableTextArgNew(e))
        }
        static TakeTaskReward(e) {
            var i = LongShanTaskById_1.configLongShanTaskById.GetConfig(e)
                .StageId;
            let t = [];
            for (const r of ActivityLongShanController.wja()) {
                var n = r.GetFinishedAndUnclaimedTasksByStageId(i);
                if (0 < n.length) {
                    t = n;
                    break
                }
            }
            e = Protocol_1.Aki.Protocol.Igs.create();
            e.B6n = t, Net_1.Net.Call(15545, e, e => {
                e && e.fMs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.fMs, 24709)
            })
        }
        static RequestScoreReward(i, e) {
            var t = Protocol_1.Aki.Protocol.rK1.create();
            t.w6n = i, t.BVn = e, Net_1.Net.Call(17282, t, e => {
                e && (e.fMs !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.fMs, 26276) : ModelManager_1
                    .ModelManager.ActivityModel.GetActivityById(i)
                    .UpdateScoreRewardStatus(e.nK1))
            })
        }
    }(exports.ActivityLongShanController = ActivityLongShanController)
    .qdi = (e, i) => {
        var t = ActivityLongShanController.wja();
        if (0 !== t.length)
            for (const n of t) n.ScoreItemId === e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshCommonActivityRedDot, n.Id)
    };
//# sourceMappingURL=ActivityLongShanController.js.map
