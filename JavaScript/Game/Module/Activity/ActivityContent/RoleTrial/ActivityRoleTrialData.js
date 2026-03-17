"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRoleTrialData = exports.stateResolver = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ActivityData_1 = require("../../ActivityData"),
    ActivityRoleTrialController_1 = require("./ActivityRoleTrialController");
exports.stateResolver = {
    [Protocol_1.Aki.Protocol.Lps.Proto_Running]: 0,
    [Protocol_1.Aki.Protocol.Lps.Proto_WaitTakeReward]: 1,
    [Protocol_1.Aki.Protocol.Lps.a3_]: 2
};
class ActivityRoleTrialData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.RoleIdList = [], this.RoleTrialIdList = [], this.TrialToIdMap = new Map, this.Z2e = new Map, this.CurrentRoleId = 0, this.eFe = 0
    }
    SetRoleTrialState(t) {
        this.eFe = t
    }
    IsRolePreviewOn() {
        return 2 === this.eFe
    }
    IsRoleInstanceOn() {
        return 3 === this.eFe
    }
    PhraseEx(t) {
        this.CheckIfInShowTime() && !ActivityRoleTrialController_1.ActivityRoleTrialController.CurrentActivityIdList.includes(t.s5n) && ActivityRoleTrialController_1.ActivityRoleTrialController.CurrentActivityIdList.push(t.s5n), this.RoleIdList.length = 0, this.RoleTrialIdList.length = 0;
        t = t.Vps;
        if (t)
            for (const i of t.Rps) {
                var e = exports.stateResolver[i.Lps],
                    r = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(i.Q6n);
                this.RoleTrialIdList.push(r.TrialRoleId), this.RoleIdList.push(i.Q6n), this.TrialToIdMap.set(r.TrialRoleId, i.Q6n), this.Z2e.set(i.Q6n, e)
            }
    }
    GetRewardStateByRoleId(t) {
        return this.Z2e.get(t) ?? 0
    }
    SetRewardStateByRoleId(t, e) {
        this.Z2e.set(t, e)
    }
    GetInstanceIdByRoleId(t) {
        return ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(t)?.InstanceId
    }
    GetRewardDataByRoleId(t) {
        var e = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(t);
        if (e && e.RewardItem) {
            var r, i, o = this.GetRewardStateByRoleId(t),
                a = [];
            for ([r, i] of e.RewardItem) {
                var n = [{
                    IncId: 0,
                    ItemId: r
                }, i];
                a.push({
                    Item: n,
                    HasClaimed: 2 === o
                })
            }
            return a
        }
    }
    GetConfigByRoleAndInstance(t, e) {
        for (const i of this.RoleIdList) {
            var r = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(i);
            if (r && r.RoleId === t && r.InstanceId === e) return r
        }
    }
    NeedSelfControlFirstRedPoint() {
        return !1
    }
    GetExDataRedPointShowState() {
        for (var [, t] of this.Z2e)
            if (1 === t) return !0;
        return !1
    }
    GetExDataFinishShowState() {
        if (0 === this.Z2e.size) return !1;
        for (var [, t] of this.Z2e)
            if (2 !== t) return !1;
        return !0
    }
}
exports.ActivityRoleTrialData = ActivityRoleTrialData;
//# sourceMappingURL=ActivityRoleTrialData.js.map