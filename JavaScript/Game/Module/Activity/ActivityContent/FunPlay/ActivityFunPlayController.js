"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFunPlayController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityFunPlayData_1 = require("./ActivityFunPlayData"),
    ActivitySubViewFunPlay_1 = require("./ActivitySubViewFunPlay");
class ActivityFunPlayController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.dsd = e => {
            e.J$c.forEach(e => {
                ModelManager_1.ModelManager.ActivityFunPlayModel?.UpdateChallengeData(e)
            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityFunPlayInfoRefresh)
        }
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_ActivityInterestMain"
    }
    OnCreateSubPageComponent(e) {
        return new ActivitySubViewFunPlay_1.ActivitySubViewFunPlay
    }
    OnCreateActivityData(e) {
        return this.Data = new ActivityFunPlayData_1.ActivityFunPlayData, this.Data
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(27727, this.dsd)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(27727)
    }
    ChallengeAwardRequest(e) {
        var t = new Protocol_1.Aki.Protocol.W$c;
        t.e8n = e, Net_1.Net.Call(27622, t, e => {
            e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27622) : Log_1.Log.CheckError() &&
                Log_1.Log.Error("ActivityFunPlay", 87, "领取奖励回包为空")
        })
    }
    async RequestEnterChallengeAsync(e) {
        var t, r = ConfigManager_1.ConfigManager.ActivityFunPlayConfig.GetFunPlayActivityChallenge(e);
        r ? (t = {
                e8n: e
            }, Log_1.Log.CheckInfo() && Log_1.Log.Info("ActivityFunPlay", 87, "进入趣味活动副本", ["挑战id", e]),
            ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.tWc = t, e =
            ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList ?? [],
            await ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(r
                .InstId, e, 0, 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("ActivityFunPlay", 87,
            "找不到对应的趣味活动挑战配置")
    }
    async OpenActivityFunPlayView() {
        let e = void 0;
        for (const r of ModelManager_1.ModelManager.ActivityModel.GetAllActivityMap()
                .values())
            if (r.Type === Protocol_1.Aki.Protocol.uks.Proto_FunPlay) {
                var t = r;
                e = t;
                break
            } return !!e && !!await UiManager_1.UiManager.OpenViewAsync("ActivityFunPlayView", e)
    }
}
exports.ActivityFunPlayController = ActivityFunPlayController;
//# sourceMappingURL=ActivityFunPlayController.js.map
