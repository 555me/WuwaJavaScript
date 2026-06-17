"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopSpRewardData = exports.CoopLevelData = exports.CoopRoleData = exports.CoopActivityData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData"),
    CoopMapTaskSubConditionData1_1 = require("./Data/CoopMapTaskSubConditionData1"),
    CoopMapTaskSubConditionData2_1 = require("./Data/CoopMapTaskSubConditionData2"),
    CoopPreTaskSubConditionData_1 = require("./Data/CoopPreTaskSubConditionData"),
    CoopProgressSubConditionData_1 = require("./Data/CoopProgressSubConditionData"),
    CoopTimeMapTaskSubConditionData_1 = require("./Data/CoopTimeMapTaskSubConditionData");
class CoopActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.CoopRoleDataDict = new Map, this.CoopLevelDataDict = new Map, this
            .CoopSpRewardClaimedSet = new Set, this.CoopSpRewardDataList = [], this.PreCompleteLevelIdSet =
            new Set
    }
    get CoopRoleDataList() {
        return [...this.CoopRoleDataDict.values()]
    }
    PhraseEx(t) {
        this.DyC(t.MEm.IEm), this.UyC(t.MEm.jvC), this.xyC(t.MEm.dfC), this.UpdatePreCompleteLevelIdSet(t.MEm
            .$vC)
    }
    GetExternalButtonRedPointState() {
        return this.IsAnyRoleHasRedDot() || this.IsHasCoopSpRewardRedDot()
    }
    GetExDataRedPointShowState() {
        return this.IsAnyRoleHasRedDot() || this.IsHasCoopSpRewardRedDot()
    }
    GetExDataFinishShowState() {
        for (const t of this.CoopSpRewardDataList)
            if (2 !== t.State) return !1;
        for (const o of this.CoopRoleDataDict.values())
            for (const e of o.CoopLevelDataDict.values())
                if (3 !== e.State) return !1;
        return !0
    }
    DyC(t) {
        this.CoopRoleDataDict.clear();
        for (const r of t) {
            var o = r.TEm,
                e = new CoopRoleData(o),
                o = (this.CoopRoleDataDict.set(o, e), ConfigManager_1.ConfigManager.CoopConfig
                    ?.GetCoopConfigAllLevel(this.Id, o));
            if (o) {
                for (const s of o) {
                    var i = new CoopLevelData(s.Id);
                    e.CoopLevelDataDict.set(s.Id, i), this.CoopLevelDataDict.set(s.Id, i)
                }
                e.UpdateCurLevel(r.Ebs, r.bEm), 0 !== r.rvs && e.SetMaxLevelTimeStamp(r.rvs)
            }
        }
        var t = [...this.CoopRoleDataDict.keys()].sort((t, o) => t - o),
            a = new Map;
        for (const n of t) a.set(n, this.CoopRoleDataDict.get(n));
        this.CoopRoleDataDict = a
    }
    UyC(t) {
        for (const o of t) this.UpdateOneRoleLevelSubConditionData(o)
    }
    xyC(t) {
        this.CoopSpRewardClaimedSet.clear();
        for (const o of t) this.CoopSpRewardClaimedSet.add(o);
        this.ByC()
    }
    UpdatePreCompleteLevelIdSet(t) {
        for (const o of t) this.PreCompleteLevelIdSet.add(o);
        this.UpdateAllCoopRoleLevelDataState()
    }
    ByC() {
        var e = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopSpRewardConfigByActivityId(this.Id);
        if (e) {
            var i = this.GetCurTotalCoopLevel();
            this.CoopSpRewardDataList.length !== e.length && (this.CoopSpRewardDataList = []);
            for (let o = 0; o < e.length; o++) {
                var a = e[o];
                let t = 0;
                this.CoopSpRewardClaimedSet.has(a.Id) ? t = 2 : i >= a.RoleLevelSum && (t = 1), o < this
                    .CoopSpRewardDataList.length ? this.CoopSpRewardDataList[o].SetState(t) : this
                    .CoopSpRewardDataList.push(new CoopSpRewardData(a.Id, t))
            }
        }
    }
    IsLevelPreComplete(t) {
        return this.PreCompleteLevelIdSet.has(t)
    }
    GetCurTotalCoopLevel() {
        let t = 0;
        for (const o of this.CoopRoleDataList) t += o.CurRoleLevel;
        return t
    }
    UpdateOneRoleData(t) {
        var o, e = this.CoopRoleDataDict.get(t.TEm);
        return !!e && (o = e.CurRoleLevel, e.UpdateCurLevel(t.Ebs, t.bEm), 0 !== t.rvs && e
            .SetMaxLevelTimeStamp(t.rvs), this.ByC(), o < t.Ebs)
    }
    UpdateOneRoleLevelSubConditionData(t) {
        var o = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(t.WvC);
        o && (o = o.CoopLevelId, o = this.CoopLevelDataDict.get(o)) && o.IsHaveSubCondition && o
            .UpdateSubConditionState(t)
    }
    UpdateCoopRoleReward(t) {
        var t = ConfigManager_1.ConfigManager.CoopConfig.GetCoopConfigById(t);
        t && t.CoopRoleId && (t = this.CoopRoleDataDict.get(t.CoopRoleId)) && (t.CurRewardLevel = t
            .CurRoleLevel, t.UpdateAllCoopLevelDataState())
    }
    UpdateCoopSpRewardClaimed(t) {
        for (const o of t) this.CoopSpRewardClaimedSet.add(o);
        this.ByC()
    }
    GetRoleData(t) {
        if (this.CoopRoleDataDict.has(t)) return this.CoopRoleDataDict.get(t);
        Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43, "[Coop] 获取Coop角色数据失败，roleId: " + t)
    }
    GetRoleIndexByRoleId(t) {
        var o = [...this.CoopRoleDataDict.keys()].indexOf(t);
        return -1 === o && Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43,
            "[Coop] 获取Coop角色索引失败，roleId: " + t), o
    }
    GetRoleIdByIndex(t) {
        return t < 0 || t >= this.CoopRoleDataList.length ? (Log_1.Log.CheckError() && Log_1.Log.Error(
            "Activity", 43, "[Coop] 获取Coop角色Id失败，index: " + t), -1) : this.CoopRoleDataList[t].RoleId
    }
    GetCoopLevelDataListByRoleId(t) {
        var o = this.CoopRoleDataDict.get(t);
        if (o) return o.GetCoopLevelDataList();
        Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43, "[Coop] 获取角色Coop等级数据列表失败，roleId: " + t)
    }
    GetRoleMaxLevelTimeStamp(t) {
        return this.GetRoleData(t)
            ?.MaxLevelTimeStamp ?? 0
    }
    GetCoopLevelData(t) {
        if (this.CoopLevelDataDict.has(t)) return this.CoopLevelDataDict.get(t);
        Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43, "[Coop] 获取Coop等级数据失败，levelId: " + t)
    }
    GetRoleCurCoopLevel(t) {
        var o = this.CoopRoleDataDict.get(t);
        return o ? o.CurRoleLevel : (Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43,
            `[Coop] 获取角色Coop等级失败，roleId: ${t}，返回0`), 0)
    }
    GetRoleCurCoopLevelId(t) {
        const o = this.CoopRoleDataDict.get(t);
        var e = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopConfigAllLevel(this.Id, t);
        return o && e ? e.find(t => t.CoopLevel === o.CurRoleLevel)
            ?.Id ?? e[0].Id : (Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43,
                "[Coop] 获取角色Coop等级Id失败，roleData or allLevelConfig is null，roleId: " + t), 0)
    }
    GetRoleCurCoopLevelIdFinalZero(t) {
        const o = this.CoopRoleDataDict.get(t);
        var e = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopConfigAllLevel(this.Id, t);
        return o && e ? e.find(t => t.CoopLevel === o.CurRoleLevel)
            ?.Id ?? 0 : (Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43,
                "[Coop] 获取角色Coop等级Id失败，roleData or allLevelConfig is null，roleId: " + t), 0)
    }
    GetClaimedRewardCount() {
        let t = 0;
        for (const o of this.CoopSpRewardDataList) 2 === o.State && t++;
        return t
    }
    IsRoleCurCoopLevelMax(t) {
        t = this.CoopRoleDataDict.get(t);
        return !!t && t.IsMaxLevel
    }
    IsAnyRoleHasRedDot() {
        for (const t of this.CoopRoleDataDict.values())
            if (this.IsRoleHasRedDot(t.RoleId)) return !0;
        return !1
    }
    IsHasCoopSpRewardRedDot() {
        for (const t of this.CoopSpRewardDataList)
            if (1 === t.State) return !0;
        return !1
    }
    IsRoleHasRedDot(t) {
        var o = this.CoopRoleDataDict.get(t);
        return !(!o || !o.IsUnLock || !this.IsRoleHasPhotoRedDot(t) && !this.qyC(t))
    }
    IsRoleHasPhotoRedDot(t) {
        return !!this.IsRoleCurCoopLevelMax(t) && !ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1
                .Aki.Protocol.Wjg.Proto_CoopRolePhotoRedDot)
            .Has(t)
    }
    qyC(t) {
        for (const o of this.CoopRoleDataDict.get(t)
                .CoopLevelDataDict.values()) {
            if (2 === o.State) return !0;
            if (o.IsShowDoingNew) return !0
        }
        return !1
    }
    ClearRolePhotoRedDot(t) {}
    UpdateAllCoopRoleLevelDataState() {
        for (const t of this.CoopRoleDataDict.values()) t.UpdateAllCoopLevelDataState()
    }
}
exports.CoopActivityData = CoopActivityData;
class CoopRoleData {
    constructor(t) {
        this.RoleId = 0, this.IconPath = "", this.CurRoleLevel = 0, this.CurRewardLevel = 0, this
            .MaxLevelTimeStamp = 0, this.CoopLevelDataDict = new Map, this.RoleId = t;
        t = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopRoleConfigByRoleId(t);
        this.IconPath = t.RoleHeadIcon
    }
    get IsUnLock() {
        var t = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopRoleConfigByRoleId(this.RoleId);
        return !!t && 0 !== ModelManager_1.ModelManager.QuestNewModel?.GetQuestState(t.UnlockQuestId)
    }
    get IsMaxLevel() {
        return this.CurRoleLevel >= this.MaxCoopLevel
    }
    get MaxCoopLevel() {
        return this.CoopLevelDataDict.size
    }
    get LevelUpViewShowType() {
        return 1 !== this.MaxCoopLevel ? 5 : 1
    }
    IsAllCoopLevelFinish() {
        for (const t of this.CoopLevelDataDict.values())
            if (3 !== t.State) return !1;
        return !0
    }
    GetCoopLevelDataList() {
        return [...this.CoopLevelDataDict.values()]
    }
    UpdateCurLevel(t, o) {
        this.CurRoleLevel = t, this.CurRewardLevel = o, this.UpdateAllCoopLevelDataState()
    }
    SetMaxLevelTimeStamp(t) {
        this.MaxLevelTimeStamp = MathUtils_1.MathUtils.LongToNumber(t)
    }
    UpdateAllCoopLevelDataState() {
        for (const o of this.CoopLevelDataDict.values()) {
            var t;
            o.Level === this.CurRoleLevel + 1 ? (t = ConfigManager_1.ConfigManager.CoopConfig.GetCoopConfigById(o
                        .LevelId)
                    .ActivityId, (t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(t)) ? o.State = t
                    ?.IsLevelPreComplete(o.LevelId) ? 1 : 0 : o.State = 0) : o.Level > this.CurRoleLevel ? o.State =
                0 : o.Level <= this.CurRoleLevel && o.Level > this.CurRewardLevel ? o.State = 2 : o.Level <= this
                .CurRoleLevel && o.Level <= this.CurRewardLevel ? o.State = 3 : o.State = 0
        }
    }
}
exports.CoopRoleData = CoopRoleData;
class CoopLevelData {
    constructor(t) {
        this.LevelId = 0, this.Level = 0, this.RoleId = 0, this.State = 0, this.IsHaveSubCondition = !1, this
            .SubConditionId = 0, this.CoopSubConditionDataDict = new Map, this.LevelId = t;
        var o = ConfigManager_1.ConfigManager.CoopConfig.GetCoopConfigById(t),
            o = (this.Level = o.CoopLevel, this.RoleId = o.CoopRoleId, ConfigManager_1.ConfigManager.CoopConfig
                .GetCoopConfigById(t));
        this.SubConditionId = o.TaskGroupId, this.IsHaveSubCondition = 0 !== o.TaskGroupId, this
            .IsHaveSubCondition && (0 !== (t = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(this
                    .SubConditionId))
                .CoopPreQuest && (o = new CoopPreTaskSubConditionData_1.CoopPreTaskSubConditionData(this
                    .SubConditionId, 1), this.CoopSubConditionDataDict.set(1, o)), t.TaskTitle2 && (o =
                    new CoopProgressSubConditionData_1.CoopProgressSubConditionData(this.SubConditionId, 2), this
                    .CoopSubConditionDataDict.set(2, o)), t.TaskTitle3 && (o = new CoopMapTaskSubConditionData1_1
                    .CoopMapTaskSubConditionData1(this.SubConditionId, 3), this.CoopSubConditionDataDict.set(3, o)),
                t.TaskTitle4 && (o = new CoopMapTaskSubConditionData2_1.CoopMapTaskSubConditionData2(this
                    .SubConditionId, 4), this.CoopSubConditionDataDict.set(4, o)), t.TaskTitle5) && (o =
                new CoopTimeMapTaskSubConditionData_1.CoopTimeMapTaskSubConditionData(this.SubConditionId, 5), this
                .CoopSubConditionDataDict.set(5, o))
    }
    get IsShowDoingNew() {
        return 1 === this.State && !ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_CoopRoleNewLevelRedDot)
            .Has(this.LevelId)
    }
    UpdateSubConditionState(t) {
        for (const o of this.CoopSubConditionDataDict.values()) o.RefreshData(t)
    }
    GetSubConditionList() {
        return [...this.CoopSubConditionDataDict.values()]
    }
    IsAllSubConditionDone() {
        return !this.IsHaveSubCondition || [...this.CoopSubConditionDataDict.values()].every(t => t.IsTaskDone())
    }
}
exports.CoopLevelData = CoopLevelData;
class CoopSpRewardData {
    constructor(t, o) {
        this.Id = 0, this.State = 0, this.Id = t, this.State = o
    }
    get GetConfig() {
        return ConfigManager_1.ConfigManager.CoopConfig?.GetCoopSpRewardConfigById(this.Id)
    }
    SetState(t) {
        this.State = t
    }
}
exports.CoopSpRewardData = CoopSpRewardData;
//# sourceMappingURL=CoopActivityData.js.map
