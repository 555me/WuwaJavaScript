"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballActivityData = exports.PinballTaskData = void 0;
const DropPackageById_1 = require("../../../../../Core/Define/ConfigQuery/DropPackageById"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    PinballActivityByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/PinballActivityByActivityId"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Macro_1 = require("../../../../../Core/Preprocessor/Macro"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    StringBuilder_1 = require("../../../../../Core/Utils/StringBuilder"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData"),
    PinballChapterData_1 = require("./Data/PinballChapterData"),
    PinballLevelData_1 = require("./Data/PinballLevelData"),
    PinballRankData_1 = require("./Data/PinballRankData"),
    PinballRoleData_1 = require("./Data/PinballRoleData"),
    PinballWeaponData_1 = require("./Data/PinballWeaponData"),
    DEFAULT_SHOP_ID = 5;
class PinballTaskData {
    constructor(t) {
        this.Data = void 0, this.Status = 0, this.RewardList = [], this.Current = 0, this.Target = 1, this.QuestName = "", this.DropId = 0, this.TaskTab = 0, this.Data = t, this.Status = PinballTaskData.INC(t.H6n), this.Current = t.lMs, this.Target = t.j6n, this.QuestName = "", this.RewardList = []
    }
    UpdateTaskData(t) {
        this.Data = t, this.Status = PinballTaskData.INC(t.H6n), this.Current = t.lMs, this.Target = t.j6n
    }
    SetRewardList(t) {
        if (this.DropId = t, this.RewardList = [], t) {
            t = DropPackageById_1.configDropPackageById.GetConfig(t);
            if (t && t.DropPreview)
                for (var [e, a] of t.DropPreview) this.RewardList.push([{
                    ItemId: e,
                    IncId: 0
                }, a])
        }
    }
    static INC(t) {
        switch (t) {
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning:
                return 0;
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish:
                return 1;
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken:
                return 2;
            default:
                return 0
        }
    }
    get IsDoing() {
        return 0 === this.Status
    }
    get IsUnclaimed() {
        return 1 === this.Status
    }
    get IsFinished() {
        return 2 === this.Status
    }
}
exports.PinballTaskData = PinballTaskData;
class PinballActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.Lko = new Map, this.RoleDataMap = new Map, this.X2C = new Map, this.ntp = new Map, this.stp = [], this.x0f = new Map, this.jZC = 0, this.kVC = 0, this.atp = [], this.q6c = new Map, this.TNC = new Map, this.LEu = new Map, this.ShopId = 0, this.ue1 = [], this.YTf = void 0, this.LevelFormationMap = new Map
    }
    PhraseEx(t) {
        ModelManager_1.ModelManager.PinballModel.SetActivityId(this.Id);
        var e = t.xTC;
        if (e) {
            for (const i of e.BTC) this.UpdateChapterData(i);
            for (const r of e.kTC) this.UpdateLevelData(r);
            this.htp();
            var a = e.fUs?.fUs;
            if (a && 0 < a.length)
                for (const s of a) this.UpdateRoleByServerData(s);
            a = e.qTC.x2C;
            if (a && 0 < a.length)
                for (const t of a) this.UpdateWeaponData(t);
            e = t.xTC, a = (e?.nAu && this.InitTaskData(e.nAu), PinballActivityByActivityId_1.configPinballActivityByActivityId.GetConfig(this.Id));
            this.ShopId = a?.ShopId ?? DEFAULT_SHOP_ID, e?.cYC && this.xYC(e?.cYC)
        }
    }
    lKC(t) {
        var e = new PinballRoleData_1.PinballRoleData(t);
        return this.RoleDataMap.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPinballRoleRedDot, t), e
    }
    UpdateRoleByServerData(t) {
        var e = t.v9n;
        let a = this.RoleDataMap.get(e);
        (a = a || this.lKC(e)).SetLevel(t.Ebs)
    }
    GetRoleData(t) {
        return this.RoleDataMap.get(t)
    }
    GetUnlockRoleList() {
        return Array.from(this.RoleDataMap.keys())
    }
    UpdateWeaponData(t) {
        let e = this.Lko.get(t.b9n);
        (e = e || new PinballWeaponData_1.PinballWeaponData).Phrase(t);
        var a = e.RoleId;
        return 0 < a && this.GetRoleData(a)?.SetWeaponData(e), this.Lko.set(t.b9n, e), e
    }
    RemoveWeaponData(t) {
        for (const e of t) this.Lko.delete(e)
    }
    GetWeaponDataByIncId(t) {
        return this.Lko.get(t)
    }
    GetWeaponDataAll() {
        return Array.from(this.Lko.values())
    }
    GetWeaponCountByConfigId(t) {
        let e = 0;
        for (const a of this.Lko.values()) a.Id === t && e++;
        return e
    }
    AddAllGmUnlockChapterId() {
        for (const t of this.X2C.keys()) this.AddGmUnlockChapterId(t)
    }
    AddGmUnlockChapterId(t) {
        this.stp.includes(t) || this.stp.push(t)
    }
    RemoveGmUnlockChapterId(e) {
        this.stp = this.stp.filter(t => t !== e)
    }
    RemoveAllGmUnlockChapterId() {
        this.stp = []
    }
    IsGmUnlockChapter(t) {
        return this.stp.includes(t)
    }
    SetGmPassedChapter(t, e) {
        t = this.X2C.get(t);
        if (t)
            for (const i of t.LevelIds) {
                var a = this.GetLevelData(i);
                a && (a.PassStatus = e ? 1 : 2)
            }
    }
    UpdateChapterData(t) {
        let e = this.X2C.get(t.g4c);
        e || ((e = new PinballChapterData_1.PinballChapterData).ChapterId = t.g4c);
        var a = MathUtils_1.MathUtils.LongToNumber(t.SCC),
            i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(t.g4c).LevelList;
        e.UnlockTime = a, e.LevelIds = i, this.X2C.set(t.g4c, e)
    }
    GetMainChapterList() {
        var t = [];
        for (const a of this.X2C.values()) {
            var e = a.LevelIds[0],
                e = this.GetLevelData(e);
            e && 1 === e.LevelShowType && t.push(a)
        }
        return t
    }
    GetTowerChapterData() {
        for (const e of this.X2C.values()) {
            var t = e.LevelIds[0],
                t = this.GetLevelData(t);
            if (t && 3 === t.LevelShowType) return e
        }
    }
    GetDailyChapterData() {
        for (const t of this.X2C.values())
            if (t.LevelIds.includes(this.jZC)) return t
    }
    GetChapterData(t) {
        return this.X2C.get(t)
    }
    GetChapterIdByLevel(t) {
        for (const e of this.X2C.values())
            if (e.LevelIds.includes(t)) return e.ChapterId;
        return 0
    }
    GetChapterLockStatus(t) {
        var e, a = this.X2C.get(t);
        return a && (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(t)) && (e = TimeUtil_1.TimeUtil.GetServerTime(), a.UnlockTime <= e) ? (a = t.PreChapterId, this.IsChapterPassed(a) ? 1 : 0) : -1
    }
    htp() {
        if (0 === this.ntp.size)
            for (const e of this.X2C.keys()) {
                var t = this.GetChapterLockStatus(e);
                this.ntp.set(e, 1 === t)
            }
    }
    IsNewChapterUnlocked(t) {
        let e = !1;
        for (const r of this.X2C.keys())
            if (r === t) {
                var a = this.ntp.get(r),
                    i = 1 === this.GetChapterLockStatus(r);
                i && a !== i && (e = !0), this.ntp.set(r, i);
                break
            } return e
    }
    IsChapterPassed(t) {
        if (0 !== t) {
            t = this.X2C.get(t);
            if (!t) return !1;
            for (const e of t.LevelIds)
                if (!this.IsLevelPassed(e)) return !1
        }
        return !0
    }
    AddAllGmUnlockLevelId() {
        for (const t of this.x0f.keys()) this.AddGmUnlockLevelId(t)
    }
    AddGmUnlockLevelId(t) {
        this.atp.includes(t) || this.atp.push(t)
    }
    RemoveAllGmUnlockLevelId() {
        this.atp = []
    }
    IsGmUnlockLevel(t) {
        return this.atp.includes(t)
    }
    UpdateLevelData(t) {
        let e = this.x0f.get(t.v9n);
        e || ((e = new PinballLevelData_1.PinballLevelRecordData).LevelId = t.v9n, e.ChapterId = this.GetChapterIdByLevel(t.v9n));
        var a, i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t.v9n),
            r = (e.LevelShowType = i.Type, 4 === e.LevelShowType && (this.jZC = t.v9n), t.A2C),
            s = t.P2C,
            n = t.VTC,
            o = t.D2C;
        r && (a = this.GetLevelMaxScore(t.v9n), 0 < r.FTC ? (a = r.FTC >= a, e.PassStatus = a ? 0 : 1) : e.PassStatus = 2, e.LevelScore = r.FTC), s && (a = s.GTC, s = (r = this.GVC(a, i.StarCond)).length, a = i.StarCond.length, e.PassStatus = 0 < s ? a <= s ? 0 : 1 : 2, e.LevelStarConditionIds = r), n && (a = n.GTC, r = (s = this.GVC(a, i.StarCond)).length, a = i.StarCond.length, e.PassStatus = 0 < r ? a <= r ? 0 : 1 : 2, e.LevelStarConditionIds = s, e.LevelPassedTime = n.fAs), o && (this.kVC = o.U2C), this.x0f.set(t.v9n, e)
    }
    GetDailyConfigId() {
        return this.jZC
    }
    GetDailyRandomLevelId() {
        return this.kVC
    }
    GetCurDailyRewardDropId() {
        let t = 0;
        for (const s of this.x0f.values()) {
            var e = 4 !== s.LevelShowType,
                a = 2 !== s.PassStatus;
            e && a && t++
        }
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetAllPinballDailyConfigList();
        let r = i[0].DailyClearDropId;
        for (const n of i) t >= n.LevelCompleteNum && (r = n.DailyClearDropId);
        return r
    }
    GetLevelData(t) {
        return this.x0f.get(t)
    }
    GetLevelDataListInChapter(t) {
        var e = [],
            t = this.GetLevelData(t);
        if (!t) return [];
        var a = this.GetChapterData(t.ChapterId);
        if (!a) return [];
        for (const t of a.LevelIds) {
            var i = this.GetLevelData(t);
            i && e.push(i)
        }
        return e
    }
    GetLevelMaxStarNum(t) {
        t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t);
        return t ? t.StarCond.length : 0
    }
    OVC(t, e) {
        return !(e <= 0) && 0 < (t & 1 << e)
    }
    GVC(t, e) {
        var a = [];
        for (const i of e) this.OVC(t, i) && a.push(i);
        return a
    }
    GetLevelMaxScore(t) {
        t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t);
        if (!t) return 0;
        let e = 0;
        for (const a of t.ScoreLevelReward.keys()) a > e && (e = a);
        return e
    }
    GetLevelLockStatus(t) {
        return this.x0f.get(t) && (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t)) ? (t = t.PreLevelIds, this.IsLevelsPassed(t) ? 1 : 0) : -1
    }
    GetLevelPreConditionLockTexts(t) {
        var e = new StringBuilder_1.StringBuilder,
            a = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t).PreLevelIds;
        for (let t = 0; t < a.length; t++) {
            var i = a[t],
                r = this.x0f.get(i);
            r && (i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(i)) && 2 === r.PassStatus && (r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name), e.Append(0 === t ? "" + r : "、" + r))
        }
        return e.ToString()
    }
    IsLevelsPassed(t) {
        for (const e of t)
            if (!this.IsLevelPassed(e)) return !1;
        return !0
    }
    IsLevelPassed(t) {
        return 0 === t || !!(t = this.x0f.get(t)) && 2 !== t.PassStatus
    }
    InitTaskData(t) {
        if (t && Array.isArray(t)) {
            this.q6c.clear(), this.TNC.clear(), this.LEu.clear();
            for (const r of t) {
                var e, a, i;
                r && "number" == typeof r.s5n && (e = new PinballTaskData(r), ((a = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballTaskConfigById(r.s5n)) && (i = a.TaskName || "", e.QuestName = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i) ?? i, e.SetRewardList(a.DropId), e.TaskTab = a.TaskTab || 0, 1 === a.TaskType) ? this.TNC : this.LEu).set(r.s5n, e), this.q6c.set(r.s5n, e))
            }
        }
    }
    UpdateTaskData(t) {
        var e, a, i;
        t && "number" == typeof t.s5n && ((e = this.q6c.get(t.s5n)) ? e.UpdateTaskData(t) : (e = new PinballTaskData(t), ((a = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballTaskConfigById(t.s5n)) && (i = a.TaskName || "", e.QuestName = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i) ?? i, e.SetRewardList(a.DropId), e.TaskTab = a.TaskTab || 0, 1 === a.TaskType) ? this.TNC : this.LEu).set(t.s5n, e), this.q6c.set(t.s5n, e)))
    }
    GetTaskDataList() {
        return [...this.q6c.values()]
    }
    GetTaskDataSortList() {
        var t = [...this.q6c.values()];
        return t.sort((t, e) => this.RNC(t) - this.RNC(e)), t
    }
    GetTimeLimitTaskList() {
        var t = [...this.TNC.values()];
        return t.sort((t, e) => this.RNC(t) - this.RNC(e)), t
    }
    GetPermanentTaskList() {
        var t = [...this.LEu.values()];
        return t.sort((t, e) => this.RNC(t) - this.RNC(e)), t
    }
    RNC(t) {
        return t.IsUnclaimed ? 0 : t.IsDoing ? 1 : 2
    }
    IsExistClaimableTask() {
        for (const t of this.q6c.values())
            if (t.IsUnclaimed) return !0;
        return !1
    }
    GetExDataRedPointShowState() {
        return this.IsExistClaimableTask()
    }
    GetClaimableTaskIdList() {
        var t = [];
        for (const e of this.q6c.values()) e.IsUnclaimed && t.push(e.Data.s5n);
        return t
    }
    GetPermanentTaskProgress() {
        var t = this.GetPermanentTaskList(),
            e = t.length;
        let a = 0;
        for (const i of t) i.IsFinished && a++;
        return [a, e]
    }
    GetTimeLimitTaskProgress() {
        var t = this.GetTimeLimitTaskList().filter(t => 2 !== t.TaskTab),
            e = t.length;
        let a = 0;
        for (const i of t) i.IsFinished && a++;
        return [a, e]
    }
    IsTimeLimitTaskHasRedDot() {
        for (const t of this.TNC.values())
            if (t.IsUnclaimed) return !0;
        return !1
    }
    IsPermanentTaskHasRedDot() {
        for (const t of this.LEu.values())
            if (t.IsUnclaimed) return !0;
        return !1
    }
    SetRankDataList(t) {
        if (this.ue1.length = 0, t && Array.isArray(t) && 0 < t.length)
            for (const i of t) {
                var e = new PinballRankData_1.PinballRankData(!1);
                e.SetDataByServerInfo(i), this.ue1.push(e)
            }
        var a, t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballRankConfigByTower(1);
        t && this.ue1.length < 3 && ((a = new PinballRankData_1.PinballRankData(!1)).SetDataByConfig(t.Tower || 0), this.ue1.push(a))
    }
    AddFakeRankData(e = 10) {
        for (let t = this.ue1.length = 0; t < e; t++) {
            var a = "Player" + (t + 1),
                i = 10 - t,
                r = 12e4 + 3e4 * t,
                s = new PinballRankData_1.PinballRankData(!1);
            s.SetFakeData(a, i, r, t + 1), this.ue1.push(s)
        }
    }
    GetRankList() {
        return this.ue1
    }
    SetMyRankData(t) {
        this.YTf = new PinballRankData_1.PinballRankData(!0), t ? this.YTf.SetMyRankData(t) : (this.YTf.Name = ModelManager_1.ModelManager.FunctionModel.GetPlayerName() ?? "", this.YTf.HasData = !1)
    }
    GetMyRankData() {
        return this.YTf
    }
    xYC(t) {
        this.LevelFormationMap.clear();
        for (const e of t) this.LevelFormationMap.set(e.dYC, e.C5n)
    }
    UpDateLevelFormationData(t) {
        this.LevelFormationMap.set(t.dYC, t.C5n)
    }
}
exports.PinballActivityData = PinballActivityData;
//# sourceMappingURL=PinballActivityData.js.map