"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRoleTrialController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    InstanceDungeonController_1 = require("../../../InstanceDungeon/InstanceDungeonController"),
    InstanceDungeonEntranceController_1 = require("../../../InstanceDungeon/InstanceDungeonEntranceController"),
    ItemRewardController_1 = require("../../../ItemReward/ItemRewardController"),
    ItemRewardDefine_1 = require("../../../ItemReward/ItemRewardDefine"),
    ActivityController_1 = require("../../ActivityController"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityRoleTrialData_1 = require("./ActivityRoleTrialData"),
    ActivitySubViewRoleTrial_1 = require("./ActivitySubViewRoleTrial");
class ActivityRoleTrialController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.Y2e = e => {
            if (e)
                for (const o of ActivityRoleTrialController.CurrentActivityIdList) {
                    var t, r = ModelManager_1.ModelManager.ActivityModel.GetActivityById(o);
                    r && r.IsRolePreviewOn() && (t = r.TrialToIdMap.get(e)) && (r.CurrentRoleId = t)
                }
        }, this.nye = () => {
            for (const t of ActivityRoleTrialController.CurrentActivityIdList) {
                var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(t);
                if (e && (e.IsRoleInstanceOn() && !ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance())) {
                    ActivityController_1.ActivityController.OpenActivityById(t);
                    break
                }
            }
        }, this.z2e = e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18800), e = {
                ButtonTextId: "ConfirmBox_250_ButtonText_0",
                DescriptionTextId: void 0,
                IsTimeDownCloseView: !1,
                IsClickedCloseView: !0,
                OnClickedCallback: function() {
                    InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.LeaveInstanceDungeon()
                }
            }, ItemRewardController_1.ItemRewardController.OpenExploreRewardView(ItemRewardDefine_1.ROLE_TRIAL_ERROR_RESULT, !1, void 0, void 0, void 0, [e]))
        }
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(18800, this.z2e)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(18800)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSystemChangeRole, this.Y2e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.nye)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSystemChangeRole, this.Y2e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.nye)
    }
    static GetCurrentActivityDataList() {
        return ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_RoleTrialActivity)
    }
    OnGetActivityResource(e) {
        return "UiItem_ActivityRoleTrial"
    }
    OnCreateSubPageComponent(e) {
        return new ActivitySubViewRoleTrial_1.ActivitySubViewRoleTrial
    }
    OnCreateActivityData(e) {
        return new ActivityRoleTrialData_1.ActivityRoleTrialData
    }
    OnOpenView(e) {}
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    static RequestRoleInstanceReward(t, r) {
        var e = new Protocol_1.Aki.Protocol.xus;
        e.Q6n = t, Net_1.Net.Call(16328, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21869), e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(r)) && (e.SetRewardStateByRoleId(t, 2), Log_1.Log.CheckInfo() && Log_1.Log.Info("Activity", 37, "[角色试用活动]试用副本奖励领取成功", ["RoleId", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, r))
        })
    }
    static async EnterRoleTrialDungeonDirectly(e, t, r) {
        t = {
            w6n: t,
            Q6n: r
        };
        return ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.jah = t, InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(e, [], 0, 0)
    }
    static PushRoleIntroductionViewDone() {
        var e = Protocol_1.Aki.Protocol.Wp_.create();
        Net_1.Net.Send(17064, e)
    }
}(exports.ActivityRoleTrialController = ActivityRoleTrialController).CurrentActivityIdList = [];
//# sourceMappingURL=ActivityRoleTrialController.js.map