"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityRoleTrialData = exports.stateResolver = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ActivityData_1 = require("../../ActivityData");
ActivityManager_1 = require("../../ActivityManager");
ActivityRoleTrialController_1 = require("./ActivityRoleTrialController");
exports.stateResolver = {

[Protocol_1.Aki.Protocol.Lps.Proto_Running]: 0,
    [Protocol_1.Aki.Protocol.Lps.Proto_WaitTakeReward]: 1,
    [Protocol_1.Aki.Protocol.Lps.a3_]: 2
};
class ActivityRoleTrialData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.RoleTrialTaskList = [];
        this.RoleIdList = [];
        this.RoleTrialIdList = [];
        this.RoleBeginEndTimeMap = new Map;
        this.TrialToIdMap = new Map;
        this.Z2e = new Map;
        this.isp = new Map;
        this.CurrentRoleId = 0;
        this.eFe = 0
    }
    SetRoleTrialState(t)
    {

        this.eFe = t
    }
    IsRolePreviewOn()
    {

        return 2 === this.eFe
    }
    IsRoleInstanceOn()
    {

        return 3 === this.eFe
    }
    PhraseEx(t)
    {

        this.CheckIfInShowTime() && !ActivityRoleTrialController_1.ActivityRoleTrialController.CurrentActivityIdList.includes(t.s5n) && ActivityRoleTrialController_1.ActivityRoleTrialController.CurrentActivityIdList.push(t.s5n);
        this.RoleIdList.length = 0;
        this.RoleTrialIdList.length = 0;
        var e = t.Vps;
        e && (this.RoleTrialTaskList = e.Rps; this.RefreshExData(); this.RefreshIsNewMap(), ActivityManager_1.ActivityManager.GetActivityController(t.h5n)?.TryRefreshIsNewMap(this))
    }
    RefreshExData()
    {

        this.RoleIdList.length = 0;
        this.RoleTrialIdList.length = 0;
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        for (const o of this.RoleTrialTaskList)
        {

            var e;
            i = exports.stateResolver[o.Lps];
            r = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(o.Q6n);
            i = (this.TrialToIdMap.set(r.TrialRoleId, o.Q6n); this.Z2e.set(o.Q6n, i), MathUtils_1.MathUtils.LongToNumber(o.Pps));
            (!i || (e = MathUtils_1.MathUtils.LongToNumber(o.Ups); this.RoleBeginEndTimeMap.set(o.Q6n, [i, e]), i <= t && t < e)) && (this.RoleIdList.push(o.Q6n); this.RoleTrialIdList.push(r.TrialRoleId))
        }
    }
    GetRewardStateByRoleId(t)
    {

        return this.Z2e.get(t) ?? 0
    }
    SetRewardStateByRoleId(t, e)
    {

        this.Z2e.set(t, e)
    }
    GetInstanceIdByRoleId(t)
    {

        return ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(t)?.InstanceId
    }
    GetRewardDataByRoleId(t)
    {

        var e = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(t);
        if (e && e.RewardItem)
        {

            var i, r;
            o = this.GetRewardStateByRoleId(t);
            a = [];
            for ([i, r] of e.RewardItem)
            {

                var s = [
                {

                    IncId: 0,
                    ItemId: i
}, r];
                a.push(
                {

                    Item: s,
                    HasClaimed: 2 === o
                })
            }
            return a
        }
    }
    GetIsNewByRoleId(t)
    {

        return this.isp.get(t) ?? !1
    }
    RefreshIsNewMap()
    {

        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleTrialRemindMap, void 0);
        for (const o of this.RoleTrialTaskList)
        {

            var e;
            i = o.Q6n;
            r = this.RoleBeginEndTimeMap.get(i);
            r ? (e = TimeUtil_1.TimeUtil.GetServerTime()) < r[0] || e >= r[1] ? this.isp.set(i, !1) : (e = t?.get(this.Id)?.get(i); this.isp.set(i, !(e && e >= r[0]))) : this.isp.set(i, !1)
        }
    }
    GetConfigByRoleAndInstance(t, e)
    {

        for (const r of this.RoleIdList)
        {

            var i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(r);
            if (i && i.RoleId === t && i.InstanceId === e) return i
        }
    }
    NeedSelfControlFirstRedPoint()
    {

        return !1
    }
    GetExDataRedPointShowState()
    {

        for (var [t, e] of this.Z2e)
            if (1 === e && this.RoleIdList.includes(t)) return !0;
        for (var [i, r] of this.isp)
            if (r && this.RoleIdList.includes(i)) return !0;
        return !1
    }
    GetExDataFinishShowState()
    {

        if (0 === this.Z2e.size) return !1;
        for (const t of this.Z2e.values())
            if (2 !== t) return !1;
        for (const e of this.isp.values())
            if (e) return !1;
        return !0
    }
    SaveRemindTime(t)
    {

        let e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleTrialRemindMap, void 0);
        i = (e = e || new Map).get(this.Id);
        i || (i = new Map, e.set(this.Id, i)), i.set(t, TimeUtil_1.TimeUtil.GetServerTime()), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleTrialRemindMap, e);
        this.isp.set(t, !1)
    }
}
exports.ActivityRoleTrialData = ActivityRoleTrialData;
//# sourceMappingURL=ActivityRoleTrialData.js.map
