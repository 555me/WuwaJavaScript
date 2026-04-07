"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWuLogisticsActivityData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ActivityData_1 = require("../../ActivityData"),
    WuWuTaskData_1 = require("./WuWuTaskData"),
    WuWuTaskPackData_1 = require("./WuWuTaskPackData");
class WuWuLogisticsActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.QY = new Map, this.QzC = new Map
    }
    PhraseEx(t) {
        if (t) {
            t = t.zUC;
            if (t) {
                if (t.nAu)
                    for (const r of t.nAu) this.UpdateTaskData(r, 0);
                if (t.exC)
                    for (const e of t.exC) this.XzC(e)
            }
        }
    }
    UpdateTaskData(r, e = 0) {
        if (r) {
            var a = r.s5n;
            let t = this.QY.get(a);
            t || (t = new WuWuTaskData_1.WuWuTaskData, this.QY.set(a, t)), t.TaskId = a, t.TaskPackId = e, t.Progress = r.lMs ?? 0, t.TargetProgress = r.j6n ?? 0, t.State = this.INC(r.H6n)
        }
    }
    XzC(r) {
        if (r) {
            var e = r.txC;
            let t = this.QzC.get(e);
            t || (t = new WuWuTaskPackData_1.WuWuTaskPackData, this.QzC.set(e, t)), t.TaskPackId = e, t.UnlockTime = MathUtils_1.MathUtils.LongToNumber(r.SCC), t.HadReward = r.wXC
        }
    }
    INC(t) {
        switch (t) {
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish:
                return 1;
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken:
                return 2;
            default:
                return 0
        }
    }
    GetTaskById(t) {
        return this.QY.get(t)
    }
    GetTaskPackById(t) {
        return this.QzC.get(t)
    }
    HasRewardToClaim() {
        for (const t of this.QY.values())
            if (t.CanReceiveReward) return !0;
        return !1
    }
    GetCompletedPackCount() {
        let t = 0;
        for (const r of this.QzC.values()) this.TargetPackIsAllCompleted(r.TaskPackId) && t++;
        return t
    }
    GetTotalTaskCount() {
        return this.QY.size
    }
    GetTotalTaskPackCount() {
        return this.QzC.size
    }
    TargetPackIsAllCompleted(t) {
        t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(t);
        if (!t) return !1;
        for (const e of t) {
            var r = this.GetTaskById(e.Id);
            if (!r) return !1;
            if (!r.IsCompleted) return !1
        }
        return !0
    }
    TargetPackIsAllRewarded(t) {
        t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(t);
        if (!t) return !1;
        for (const e of t) {
            var r = this.GetTaskById(e.Id);
            if (!r) return !1;
            if (!r.IsRewarded) return !1
        }
        return !0
    }
    TargetPackChildTaskHasReceiveReward(t) {
        t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(t);
        if (t)
            for (const e of t) {
                var r = this.GetTaskById(e.Id);
                if (!r) return !1;
                if (r.CanReceiveReward) return !0
            }
        return !1
    }
    TargetPackHasReceiveReward(t) {
        var r = this.GetTaskPackById(t);
        return !!r && !r.HadReward && this.TargetPackIsAllCompleted(t)
    }
    GetDefaultOpenPackCfgId() {
        var t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetAllTaskPackage();
        if (!t || 0 === t.length) return 0;
        let r = 0,
            e = 0,
            a = 0,
            i = 0;
        for (const u of t) {
            e = 0 === e ? u.Id : e;
            var s = this?.GetTaskPackById(u.Id);
            let t = !0;
            if (s && s.IsUnlock) {
                var o = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(u.Id);
                if (o)
                    for (const f of o) {
                        var n = this?.GetTaskById(f.Id);
                        n && n.IsCompleted ? n?.CanReceiveReward && (r = 0 === r ? u.Id : r) : (a = 0 === a ? u.Id : a, t = !1)
                    }
                if (t && !s.HadReward) return u.Id
            } else i = 0 === i ? u.Id : i
        }
        return 0 < r ? r : 0 < a ? a : 0 < i ? i : e
    }
    GetExDataRedPointShowState() {
        return this.HasRewardToClaim()
    }
    GetExDataFinishShowState() {
        if (0 === this.QY.size) return !1;
        var t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage();
        if (!t) return !1;
        for (const r of t) {
            if (!this.TargetPackIsAllCompleted(r.Id)) return !1;
            if (!this.TargetPackIsAllRewarded(r.Id)) return !1
        }
        return !0
    }
}
exports.WuWuLogisticsActivityData = WuWuLogisticsActivityData;
//# sourceMappingURL=WuWuLogisticsActivityData.js.map