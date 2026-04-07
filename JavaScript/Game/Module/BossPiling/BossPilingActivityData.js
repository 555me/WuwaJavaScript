"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingActivityData = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder"),
    ActivityData_1 = require("../Activity/ActivityData"),
    BossPilingDefine_1 = require("./BossPilingDefine");
class BossPilingActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.TaskMap = new Map, this.TaskLevelGroup = new Map, this.LevelMap = new Map, this.CurLevelId = 0, this.CurBuffMap = new Map, this.PqC = (e, t) => {
            return e.Status === t.Status ? e.Id - t.Id : (e.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken ? 2 : e.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish ? 0 : 1) - (t.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken ? 2 : t.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish ? 0 : 1)
        }
    }
    OnInit(e) {
        e = e.uUC;
        void 0 !== e && (this.UpdateTaskData(e.nAu), this.UpdateLevelData(e.cUC), void 0 !== ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.CacheBuffMap) && (this.CurLevelId = ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.CacheLevelId, ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.CacheLevelId = 0, this.CurBuffMap = ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.CacheBuffMap, ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.CacheBuffMap = void 0)
    }
    PhraseEx(e) {
        e = e.uUC;
        void 0 !== e && (this.UpdateTaskData(e.nAu), this.UpdateLevelData(e.cUC))
    }
    get RedPointShowState() {
        return !!this.CheckIfInShowTime() && (!!this.GetIfFirstOpen() || this.CheckTaskRedDot() || this.CheckLevelRedDot())
    }
    UpdateTaskData(e) {
        for (const o of e) {
            var t, r;
            this.TaskMap.has(o.s5n) ? ((t = this.TaskMap.get(o.s5n)).Current = o.lMs, t.Target = o.j6n, t.Status = o.H6n) : (t = {
                Id: o.s5n,
                Current: o.lMs,
                Target: o.j6n,
                Status: o.H6n
            }, this.TaskMap.set(o.s5n, t), r = ConfigManager_1.ConfigManager.BossPilingConfig.GetTaskInfo(o.s5n).BelongLevel, this.TaskLevelGroup.has(r) || this.TaskLevelGroup.set(r, new Set), this.TaskLevelGroup.get(r).add(t))
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBossPilingReward)
    }
    GetBaseTaskGroupByLevel(e) {
        e = this.TaskLevelGroup.get(e) ?? new Set;
        return Array.from(e)
    }
    GetTaskGroupByLevel(e) {
        var t = this.TaskLevelGroup.get(e) ?? new Set,
            r = [];
        for (const n of Array.from(t).sort(this.PqC)) {
            var o = ConfigManager_1.ConfigManager.BossPilingConfig.GetTaskInfo(n.Id),
                i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(o.DropId),
                a = this.GetLevelInfo(o.BelongLevel),
                i = {
                    Id: n.Id,
                    NameText: "",
                    NameTextId: "BossPilingActivity_Reward08",
                    RewardList: i,
                    NameTextArgs: [Math.min(o.RewardCount, a.BossHp).toString(), o.RewardCount.toString()],
                    RewardState: BossPilingDefine_1.bossPilingTaskStateToRewardStateResolver[n.Status],
                    RewardButtonTextId: BossPilingDefine_1.bossPilingTaskStateToRewardText[n.Status],
                    RewardButtonRedDot: n.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish,
                    ClickFunction: () => {
                        ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.RequestBossPilingReward(e)
                    }
                };
            r.push(i)
        }
        return r
    }
    GetTaskTabList() {
        var e = Array.from(this.TaskLevelGroup.keys());
        return e.sort((e, t) => e - t), e
    }
    CheckLevelTaskRedDot(e) {
        e = this.TaskLevelGroup.get(e);
        if (e)
            for (const t of e)
                if (t.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish) return !0;
        return !1
    }
    GetTaskNumState() {
        let e = 0;
        for (var [, t] of this.TaskMap) e += t.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken ? 1 : 0;
        return [e, this.TaskMap.size]
    }
    CheckTaskRedDot() {
        for (var [, e] of this.TaskMap)
            if (e.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish) return !0;
        return !1
    }
    UpdateLevelData(e) {
        for (const r of e) {
            var t;
            this.LevelMap.has(r.s5n) ? ((t = this.LevelMap.get(r.s5n)).BossHp = r.dUC, t.UnlockTime = this.AqC(r.yzs), t.SelectedRoleIds = r.mUC, t.IsUnlock = this.UqC(t.UnlockTime)) : (t = {
                Id: r.s5n,
                BossHp: r.dUC,
                UnlockTime: this.AqC(r.yzs),
                SelectedRoleIds: r.mUC,
                IsUnlock: this.UqC(this.AqC(r.yzs))
            }, this.LevelMap.set(r.s5n, t))
        }
    }
    GetAllLevelInfo() {
        var e = Array.from(this.LevelMap.values());
        return e.sort((e, t) => e.Id - t.Id), e
    }
    GetStarAchievement(e) {
        var t = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(e),
            r = this.LevelMap.get(e);
        if (!t || !r) return [0, 0];
        let o = 0;
        for (const i of t.Achievement) i <= r.BossHp && o++;
        return [o, t.Achievement.length]
    }
    RefreshUnlockState() {
        for (var [, e] of this.LevelMap) e.IsUnlock = this.UqC(e.UnlockTime)
    }
    GetFirstSelectLevel() {
        let e = 0;
        for (var [t, r] of this.LevelMap) {
            var o;
            r.IsUnlock && ([r, o] = this.GetStarAchievement(t), r < o) && (0 === e || e > t) && (e = t)
        }
        return e
    }
    GetLevelInfo(e) {
        return this.LevelMap.get(e)
    }
    AqC(e) {
        return MathUtils_1.MathUtils.LongToNumber(e) * TimeUtil_1.TimeUtil.Millisecond
    }
    UqC(e) {
        return e <= TimeUtil_1.TimeUtil.GetServerTime()
    }
    ClearDungeonInfo() {
        this.CurLevelId = 0, this.CurBuffMap.clear(), ModelManager_1.ModelManager.BossPilingModel.InstKeyBuffList.length = 0
    }
    InitDungeon(e, t) {
        this.CurLevelId = e, this.CurBuffMap.clear(), ModelManager_1.ModelManager.BossPilingModel.InstKeyBuffList.length = 0;
        for (const o of Object.keys(t)) {
            var r = t[o];
            this.CurBuffMap.set(Number(o), r)
        }
    }
    UpdateDungeonBuff(e) {
        for (const i of Object.keys(e)) {
            var t = Number(i),
                r = e[i],
                o = {
                    BuffId: t,
                    OldValue: this.CurBuffMap.get(t) ?? 0,
                    NewValue: r,
                    NeedAccelerate: 1 < e.size
                };
            ModelManager_1.ModelManager.BossPilingModel.InstBuffAcquireCount++, UiManager_1.UiManager.OpenView("BossPilingNewBuffTipsView", o), this.CurBuffMap.set(t, r)
        }
    }
    GetDungeonBuff() {
        return this.CurBuffMap
    }
    CheckLevelRedDot() {
        if (this.GetPreGuideQuestFinishState())
            for (var [e] of this.LevelMap)
                if (this.CheckLevelRedDotById(e)) return !0;
        return !1
    }
    CheckLevelRedDotById(e) {
        var t = this.LevelMap.get(e);
        return !(!t || 0 < t.BossHp || !t.IsUnlock || (LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BossPilingLevelNew) ?? new Set).has(e))
    }
    ClearLevelRedDotById(e) {
        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BossPilingLevelNew) ?? new Set;
        t.add(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BossPilingLevelNew, t)
    }
    ClearLevelRedDot() {
        var e, t, r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BossPilingLevelNew) ?? new Set;
        for ([e, t] of this.LevelMap) t.IsUnlock && r.add(e);
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BossPilingLevelNew, r)
    }
}
exports.BossPilingActivityData = BossPilingActivityData;
//# sourceMappingURL=BossPilingActivityData.js.map