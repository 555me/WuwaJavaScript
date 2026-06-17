"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WuWuLogisticsActivityData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
WuWuTaskData_1 = require("./WuWuTaskData");
WuWuTaskPackData_1 = require("./WuWuTaskPackData");
class WuWuLogisticsActivityData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.QY = new Map;
        this.hnp = new Map
    }
    PhraseEx(t)
    {

        if (t)
        {

            t = t.tqC;
            if (t)
            {

                if (t.nAu)
                    for (const r of t.nAu) this.UpdateTaskData(r, 0);
                if (t.oqC)
                    for (const e of t.oqC) this.lnp(e)
            }
        }
    }
    UpdateTaskData(r; e = 0)
    {

        if (r)
        {

            var a = r.s5n;
            let t = this.QY.get(a);
            t || (t = new WuWuTaskData_1.WuWuTaskData; this.QY.set(a, t));
            t.TaskId = a;
            t.TaskPackId = e;
            t.Progress = r.lMs ?? 0;
            t.TargetProgress = r.j6n ?? 0;
            t.State = this.e6C(r.H6n)
        }
    }
    lnp(t)
    {

        if (t)
        {

            var e = t.nqC;
            let r = this.hnp.get(e);
            if (!r)
            {

                r = new WuWuTaskPackData_1.WuWuTaskPackData;
                this.hnp.set(e, r);
                var a = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage();
                if (a)
                {

                    let t = 0;
                    for (const i of a)
                    {

                        if (i.Id === e) break;
                        t = i.Id
                    }
                    r.PrePackCfgId = t
                }
            }
            r.TaskPackId = e;
            r.UnlockTime = MathUtils_1.MathUtils.LongToNumber(t.KvC);
            r.HadReward = t.Lip
        }
    }
    e6C(t)
    {

        switch (t)
        {

            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish:
                return 1;
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken:
                return 2;
            default:
                return 0
        }
    }
    GetTaskById(t)
    {

        return this.QY.get(t)
    }
    GetTaskPackById(t)
    {

        return this.hnp.get(t)
    }
    HasRewardToClaim()
    {

        for (const t of this.QY.values())
            if (this.IsPackUnlocked(t.TaskPackId) && t.CanReceiveReward) return !0;
        return !1
    }
    GetCompletedPackCount()
    {

        let t = 0;
        for (const r of this.hnp.values()) this.TargetPackIsFullyRewarded(r.TaskPackId) && t++;
        return t
    }
    GetTotalTaskCount()
    {

        return this.QY.size
    }
    GetTotalTaskPackCount()
    {

        return this.hnp.size
    }
    TargetPackIsAllCompleted(t)
    {

        t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(t);
        if (!t) return !1;
        for (const e of t)
        {

            var r = this.GetTaskById(e.Id);
            if (!r) return !1;
            if (!r.IsCompleted) return !1
        }
        return !0
    }
    TargetPackIsAllRewarded(t)
    {

        t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(t);
        if (!t) return !1;
        for (const e of t)
        {

            var r = this.GetTaskById(e.Id);
            if (!r) return !1;
            if (!r.IsRewarded) return !1
        }
        return !0
    }
    TargetPackIsFullyRewarded(t)
    {

        var r = this.GetTaskPackById(t);
        return !!r && this.TargetPackIsAllRewarded(t) && r.HadReward
    }
    TargetPackChildTaskHasReceiveReward(t)
    {

        t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(t);
        if (t)
            for (const e of t)
            {

                var r = this.GetTaskById(e.Id);
                if (!r) return !1;
                if (r.CanReceiveReward) return !0
            }
        return !1
    }
    TargetPackHasReceiveReward(t)
    {

        var r = this.GetTaskPackById(t);
        return !!r && !r.HadReward && this.TargetPackIsAllCompleted(t)
    }
    IsPackUnlocked(t)
    {

        t = this.GetTaskPackById(t);
        return !(!t || !t.IsUnlock) && (0 === t.PrePackCfgId || 0 < t.PrePackCfgId && this.TargetPackIsAllCompleted(t.PrePackCfgId))
    }
    GetDefaultOpenPackCfgId()
    {

        var t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetAllTaskPackage();
        if (!t || 0 === t.length) return 0;
        let r = 0;
        e = 0;
        a = 0;
        i = 0;
        for (const s of t)
        {

            e = 0 === e ? s.Id : e;
            let t = !0;
            if (this.IsPackUnlocked(s.Id))
            {

                var n = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(s.Id);
                if (n)
                    for (const f of n)
                    {

                        var o = this?.GetTaskById(f.Id);
                        o && o.IsCompleted ? o?.CanReceiveReward && (r = 0 === r ? s.Id : r) : (a = 0 === a ? s.Id : a; t = !1)
                    }
                n = this?.GetTaskPackById(s.Id);
                if (t && !n?.HadReward) return s.Id
            }
            else i = 0 === i ? s.Id : i
        }
        return 0 < r ? r : 0 < a ? a : 0 < i ? i : e
    }
    GetExDataRedPointShowState()
    {

        var t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage();
        if (t)
        {

            var r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.XU1);
            for (const i of t)
            {

                var e = this.IsPackUnlocked(i.Id);
                a = this.GetTaskPackById(i.Id);
                if (e && a)
                {

                    if (!r.Get(this.Id, i.Id)) return !0;
                    if (this.TargetPackHasReceiveReward(i.Id)) return !0;
                    if (this.TargetPackChildTaskHasReceiveReward(i.Id)) return !0
                }
            }
        }
        return !1
    }
    HasFirstUnlockPack()
    {

        var t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage();
        if (t)
        {

            var r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.XU1);
            for (const e of t)
                if (!r.Get(this.Id, e.Id) && this.IsPackUnlocked(e.Id)) return !0
        }
        return !1
    }
    SetFirstUnlockPack()
    {

        var t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage();
        if (t)
        {

            var r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.XU1);
            for (const e of t) !r.Get(this.Id, e.Id) && this.IsPackUnlocked(e.Id) && r.Set(this.Id, e.Id, e.Id);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    GetTargetPackCanReceiveTaskIds(t)
    {

        t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(t);
        if (t)
        {

            var r = [];
            for (const e of t) this.GetTaskById(e.Id)?.CanReceiveReward && r.push(e.Id);
            return r
        }
    }
    GetExDataFinishShowState()
    {

        if (0 === this.QY.size) return !1;
        var t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage();
        if (!t) return !1;
        for (const r of t)
            if (!this.TargetPackIsFullyRewarded(r.Id)) return !1;
        return !0
    }
}
exports.WuWuLogisticsActivityData = WuWuLogisticsActivityData;
//# sourceMappingURL=WuWuLogisticsActivityData.js.map
