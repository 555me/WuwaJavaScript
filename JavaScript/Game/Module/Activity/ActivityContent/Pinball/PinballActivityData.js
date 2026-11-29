"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PinballActivityData = exports.PinballTaskData = void 0;
const DropPackageById_1 = require("../../../../../Core/Define/ConfigQuery/DropPackageById");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
PinballActivityByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/PinballActivityByActivityId");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Macro_1 = require("../../../../../Core/Preprocessor/Macro");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
PublicUtil_1 = require("../../../../Common/PublicUtil");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
PinballChapterData_1 = require("./Data/PinballChapterData");
PinballLevelData_1 = require("./Data/PinballLevelData");
PinballRankData_1 = require("./Data/PinballRankData");
PinballRoleData_1 = require("./Data/PinballRoleData");
PinballWeaponData_1 = require("./Data/PinballWeaponData");
DEFAULT_SHOP_ID = 5;
class PinballTaskData
{
    constructor(t)
    {
        this.Data = void 0;
        this.Status = 0;
        this.RewardList = [];
        this.Current = 0;
        this.Target = 1;
        this.QuestName = "";
        this.QuestNameTextKey = "";
        this.DropId = 0;
        this.TaskTab = 0;
        this.Data = t;
        this.Status = PinballTaskData.e6C(t.H6n);
        this.Current = t.lMs;
        this.Target = t.j6n;
        this.QuestName = "";
        this.QuestNameTextKey = "";
        this.RewardList = []
    }
    UpdateTaskData(t)
    {
        this.Data = t;
        this.Status = PinballTaskData.e6C(t.H6n);
        this.Current = t.lMs;
        this.Target = t.j6n
    }
    SetRewardList(t)
    {
        if (this.DropId = t; this.RewardList = [], t)
        {
            t = DropPackageById_1.configDropPackageById.GetConfig(t);
            if (t && t.DropPreview)
                for (var [e, i] of t.DropPreview) this.RewardList.push([
                {
                    ItemId: e,
                    IncId: 0
                }, i])
        }
    }
    static e6C(t)
    {
        switch (t)
        {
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
    get IsDoing()
    {
        return 0 === this.Status
    }
    get IsUnclaimed()
    {
        return 1 === this.Status
    }
    get IsFinished()
    {
        return 2 === this.Status
    }
}
exports.PinballTaskData = PinballTaskData;
class PinballActivityData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.Lko = new Map;
        this.RoleDataMap = new Map;
        this.Ts0 = new Map;
        this.Ga0 = new Map;
        this.Oa0 = new Map;
        this.gNC = new Map;
        this.Zdp = new Map;
        this.i9p = new Map;
        this.emp = [];
        this.x0f = new Map;
        this.Tlp = 0;
        this.UWC = 0;
        this.tmp = [];
        this.q6c = new Map;
        this.t6C = new Map;
        this.LEu = new Map;
        this.ShopId = 0;
        this.ue1 = [];
        this.YTf = void 0;
        this._dp = void 0;
        this.LevelFormationMap = new Map
    }
    PhraseEx(t)
    {
        ModelManager_1.ModelManager.PinballModel.SetActivityId(this.Id);
        var e = t.oPC;
        if (e)
        {
            for (const r of e.nPC) this.UpdateChapterData(r);
            for (const a of e.sPC) this.UpdateLevelData(a);
            this.imp();
            var i = e.fUs?.fUs;
            if (i && 0 < i.length)
                for (const s of i) this.UpdateRoleByServerData(s);
            i = e.aPC.rNC;
            if (i && 0 < i.length)
                for (const t of i) this.UpdateWeaponData(t);
            e = t.oPC;
            i = (e?.nAu && this.InitTaskData(e.nAu), PinballActivityByActivityId_1.configPinballActivityByActivityId.GetConfig(this.Id));
            this.ShopId = i?.ShopId ?? DEFAULT_SHOP_ID, e?.mrp && this.Jrp(e?.mrp);
            this.UpdateRoleWeaponRedDot()
        }
    }
    MZC(t)
    {
        var e = new PinballRoleData_1.PinballRoleData(t);
        return this.RoleDataMap.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPinballRoleRedDot, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id), e
    }
    UpdateRoleByServerData(t)
    {
        var e = t.v9n;
        let i = this.RoleDataMap.get(e);
        (i = i || this.MZC(e)).SetLevel(t.Ebs)
    }
    GetRoleData(t)
    {
        return this.RoleDataMap.get(t)
    }
    GetUnlockRoleList()
    {
        return Array.from(this.RoleDataMap.keys())
    }
    UpdateWeaponData(t)
    {
        let e = this.Lko.get(t.b9n);
        (e = e || new PinballWeaponData_1.PinballWeaponData).Phrase(t);
        var i = e.RoleId;
        return 0 < i && this.GetRoleData(i)?.SetWeaponData(e);
        this.Lko.set(t.b9n, e), e
    }
    RemoveWeaponData(t)
    {
        for (const e of t) this.Lko.delete(e)
    }
    GetWeaponDataByIncId(t)
    {
        return this.Lko.get(t)
    }
    GetWeaponDataAll()
    {
        return Array.from(this.Lko.values())
    }
    GetWeaponCountByConfigId(t)
    {
        let e = 0;
        for (const i of this.Lko.values()) i.Id === t && e++;
        return e
    }
    AddAllGmUnlockChapterId()
    {
        for (const t of this.gNC.keys()) this.AddGmUnlockChapterId(t)
    }
    AddGmUnlockChapterId(t)
    {
        this.emp.includes(t) || this.emp.push(t)
    }
    RemoveGmUnlockChapterId(e)
    {
        this.emp = this.emp.filter(t => t !== e)
    }
    RemoveAllGmUnlockChapterId()
    {
        this.emp = []
    }
    IsGmUnlockChapter(t)
    {
        return this.emp.includes(t)
    }
    SetGmPassedChapter(t, e)
    {
        t = this.gNC.get(t);
        if (t)
            for (const r of t.LevelIds)
            {
                var i = this.GetLevelData(r);
                i && (i.PassStatus = e ? 1 : 2)
            }
    }
    UpdateChapterData(t)
    {
        let e = this.gNC.get(t.g4c);
        e || ((e = new PinballChapterData_1.PinballChapterData).ChapterId = t.g4c);
        var i = MathUtils_1.MathUtils.LongToNumber(t.KvC);
        r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(t.g4c);
        a = r.PreChapterId;
        r = r.LevelList;
        e.UnlockTime = i;
        e.LevelIds = r;
        e.PreChapterId = a;
        this.gNC.set(t.g4c, e)
    }
    GetMainChapterList()
    {
        var t = [];
        for (const i of this.gNC.values())
        {
            var e = i.LevelIds[0];
            e = this.GetLevelData(e);
            e && 1 === e.LevelShowType && t.push(i)
        }
        return t
    }
    GetTowerChapterData()
    {
        for (const e of this.gNC.values())
        {
            var t = e.LevelIds[0];
            t = this.GetLevelData(t);
            if (t && 3 === t.LevelShowType) return e
        }
    }
    GetDailyChapterData()
    {
        for (const t of this.gNC.values())
            if (t.LevelIds.includes(this.Tlp)) return t
    }
    GetChapterData(t)
    {
        return this.gNC.get(t)
    }
    GetChapterIdByLevel(t)
    {
        for (const e of this.gNC.values())
            if (e.LevelIds.includes(t)) return e.ChapterId;
        return 0
    }
    GetChapterLockStatus(t)
    {
        var e, i;
        return Macro_1.NOT_SHIPPING_ENVIRONMENT && this.IsGmUnlockChapter(t) ? 1 : (i = this.gNC.get(t)) && (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(t)) && (e = TimeUtil_1.TimeUtil.GetServerTime(), i.UnlockTime <= e) ? (i = t.PreChapterId; this.IsChapterPassed(i) ? 1 : 0) : -1
    }
    imp()
    {
        if (0 === this.Zdp.size)
            for (const e of this.gNC.keys())
            {
                var t = this.GetChapterLockStatus(e);
                this.Zdp.set(e; 1 === t)
            }
    }
    IsNewChapterUnlocked(t)
    {
        this.r9p(t);
        var e = this.i9p.get(t) ?? !1;
        return e && this.i9p.set(t, !1), e
    }
    r9p(t)
    {
        var e = this.Zdp.get(t) ?? !1;
        i = 1 === this.GetChapterLockStatus(t);
        i && e !== i && (this.i9p.set(t, !0); 0 === this.o9p(t)) && this.n9p(t, 1);
        this.Zdp.set(t, i)
    }
    o9p(t)
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 0, t, 0)
    }
    n9p(t, e)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, 0, t, 0, e)
    }
    HasNewChapterRedDot(t)
    {
        return this.r9p(t);
        1 === this.o9p(t)
    }
    HasAnyNewChapterRedDot()
    {
        var t = this.GetDailyChapterData()?.ChapterId ?? 0;
        for (const e of this.gNC.keys())
            if (e !== t && this.HasNewChapterRedDot(e)) return !0;
        return !1
    }
    CheckToSetChapterRedDotAsRead(t)
    {
        return !!this.HasNewChapterRedDot(t) && (this.SetChapterRedDotAsRead(t), !0)
    }
    SetChapterRedDotAsRead(t)
    {
        this.n9p(t, 2), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    IsChapterPassed(t)
    {
        if (0 !== t)
        {
            t = this.gNC.get(t);
            if (!t) return !1;
            for (const e of t.LevelIds)
                if (!this.IsLevelPassed(e)) return !1
        }
        return !0
    }
    AddAllGmUnlockLevelId()
    {
        for (const t of this.x0f.keys()) this.AddGmUnlockLevelId(t)
    }
    AddGmUnlockLevelId(t)
    {
        this.tmp.includes(t) || this.tmp.push(t)
    }
    RemoveAllGmUnlockLevelId()
    {
        this.tmp = []
    }
    IsGmUnlockLevel(t)
    {
        return this.tmp.includes(t)
    }
    UpdateLevelData(t)
    {
        let e = this.x0f.get(t.v9n);
        e || ((e = new PinballLevelData_1.PinballLevelRecordData).LevelId = t.v9n; e.ChapterId = this.GetChapterIdByLevel(t.v9n));
        var i;
        r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t.v9n);
        a = (e.LevelShowType = r.Type; 4 === e.LevelShowType && (this.Tlp = t.v9n), t.eNC);
        s = t.ZFC;
        n = t.cPC;
        o = t.tNC;
        a && (i = this.GetLevelMaxScore(t.v9n), 0 < a._PC ? (i = a._PC >= i; e.PassStatus = i ? 0 : 1) : e.PassStatus = 2; e.LevelScore = a._PC), s && (i = s.lPC; s = (a = this.xWC(i, r.StarCond)).length; i = r.StarCond.length; e.PassStatus = 0 < s ? i <= s ? 0 : 1 : 2; e.LevelStarConditionIds = a), n && (i = n.lPC; a = (s = this.xWC(i, r.StarCond)).length; i = r.StarCond.length; e.PassStatus = 0 < a ? i <= a ? 0 : 1 : 2; e.LevelStarConditionIds = s; e.LevelPassedTime = n.fAs), o && (this.UWC = o.iNC);
        this.x0f.set(t.v9n, e)
    }
    GetDailyConfigId()
    {
        return this.Tlp
    }
    GetDailyRandomLevelId()
    {
        var t;
        return 0 === this.UWC && (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballActivityConfigByActivityId(this.Id)) && (this.UWC = t.DefaultDailyRandomId);
        this.UWC
    }
    GetCurDailyRewardDropId()
    {
        let t = 0;
        for (const s of this.x0f.values())
        {
            var e = 4 !== s.LevelShowType;
            i = 2 !== s.PassStatus;
            e && i && t++
        }
        var r = ConfigManager_1.ConfigManager.PinballConfig.GetAllPinballDailyConfigList();
        let a = r[0].DailyClearDropId;
        for (const n of r) t >= n.LevelCompleteNum && (a = n.DailyClearDropId);
        return a
    }
    GetLevelData(t)
    {
        return this.x0f.get(t)
    }
    GetLevelDataListInChapter(t)
    {
        var e = [];
        t = this.GetLevelData(t);
        if (!t) return [];
        var i = this.GetChapterData(t.ChapterId);
        if (!i) return [];
        for (const t of i.LevelIds)
        {
            var r = this.GetLevelData(t);
            r && e.push(r)
        }
        return e
    }
    GetLevelMaxStarNum(t)
    {
        t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t);
        return t ? t.StarCond.length : 0
    }
    BWC(t, e)
    {
        return !(e <= 0) && 0 < (t & 1 << e)
    }
    xWC(t, e)
    {
        var i = [];
        for (const r of e) this.BWC(t, r) && i.push(r);
        return i
    }
    GetLevelMaxScore(t)
    {
        t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t);
        if (!t) return 0;
        let e = 0;
        for (const i of t.ScoreLevelReward.keys()) i > e && (e = i);
        return e
    }
    GetLevelLockStatus(t)
    {
        return Macro_1.NOT_SHIPPING_ENVIRONMENT && this.IsGmUnlockLevel(t) ? 1 : this.x0f.get(t) && (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t)) ? (t = t.PreLevelIds; this.IsLevelsPassed(t) ? 1 : 0) : -1
    }
    GetLevelPreConditionLockTexts(t)
    {
        t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t);
        if (!t) return "";
        var e = [];
        let i = 0;
        for (const s of t.PreLevelIds)
        {
            var r;
            a = this.x0f.get(s);
            a && (r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(s)) && (r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r.Name); 2 === a.PassStatus) && r && (e.push(r), i++)
        }
        t = 1 === i ? "Pinball_Level_UnlockInfo" : "Pinball_Level_UnlockInfo_01";
        t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t);
        return StringUtils_1.StringUtils.Format(t, ...e)
    }
    IsLevelsPassed(t)
    {
        for (const e of t)
            if (!this.IsLevelPassed(e)) return !1;
        return !0
    }
    IsLevelPassed(t)
    {
        return 0 === t || !!(t = this.x0f.get(t)) && 2 !== t.PassStatus
    }
    GetTitleTipId()
    {
        return PinballActivityByActivityId_1.configPinballActivityByActivityId.GetConfig(this.Id)?.TitleTipId ?? 0
    }
    IsRoleFunctionOpen()
    {
        var t = PinballActivityByActivityId_1.configPinballActivityByActivityId.GetConfig(this.Id)?.RoleFuncId;
        return !t || ModelManager_1.ModelManager.FunctionModel.IsOpen(t)
    }
    InitTaskData(t)
    {
        if (t && Array.isArray(t))
        {
            this.q6c.clear();
            this.t6C.clear();
            this.LEu.clear();
            for (const a of t)
            {
                var e, i, r;
                a && "number" == typeof a.s5n && (e = new PinballTaskData(a), ((i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballTaskConfigById(a.s5n)) && (r = i.TaskName || ""; e.QuestNameTextKey = r; e.QuestName = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r) ?? r; e.SetRewardList(i.DropId); e.TaskTab = i.TaskTab || 0; 1 === i.TaskType) ? this.t6C : this.LEu).set(a.s5n, e); this.q6c.set(a.s5n, e))
            }
        }
    }
    UpdateTaskData(t)
    {
        var e, i, r;
        t && "number" == typeof t.s5n && ((e = this.q6c.get(t.s5n)) ? e.UpdateTaskData(t) : (e = new PinballTaskData(t), ((i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballTaskConfigById(t.s5n)) && (r = i.TaskName || ""; e.QuestNameTextKey = r; e.QuestName = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r) ?? r; e.SetRewardList(i.DropId); e.TaskTab = i.TaskTab || 0; 1 === i.TaskType) ? this.t6C : this.LEu).set(t.s5n, e); this.q6c.set(t.s5n, e)))
    }
    GetTaskDataList()
    {
        return [...this.q6c.values()]
    }
    GetTaskDataById(t)
    {
        return this.q6c.get(t)
    }
    GetTaskDataSortList()
    {
        var t = [...this.q6c.values()];
        return t.sort((t, e) => this.i6C(t) - this.i6C(e)), t
    }
    GetTimeLimitTaskList()
    {
        var t = [...this.t6C.values()];
        return t.sort((t, e) => this.i6C(t) - this.i6C(e)), t
    }
    GetPermanentTaskList()
    {
        var t = [...this.LEu.values()];
        return t.sort((t, e) => this.i6C(t) - this.i6C(e)), t
    }
    i6C(t)
    {
        return t.IsUnclaimed ? 0 : t.IsDoing ? 1 : 2
    }
    IsExistClaimableTask()
    {
        for (const t of this.q6c.values())
            if (t.IsUnclaimed) return !0;
        return !1
    }
    GetExDataRedPointShowState()
    {
        return this.IsMainHubEntranceHasRedDot()
    }
    GetClaimableTaskIdList()
    {
        var t = [];
        for (const e of this.q6c.values()) e.IsUnclaimed && t.push(e.Data.s5n);
        return t
    }
    GetClaimablePermanentTaskIdList()
    {
        var t = [];
        for (const e of this.LEu.values()) e.IsUnclaimed && e.Data?.s5n && t.push(e.Data.s5n);
        return t
    }
    GetClaimableTimeLimitTaskIdListWithoutBigReward()
    {
        var t = [];
        for (const e of this.t6C.values()) e.IsUnclaimed && e.Data?.s5n && 2 !== e.TaskTab && t.push(e.Data.s5n);
        return t
    }
    GetPermanentTaskProgress()
    {
        var t = this.GetPermanentTaskList();
        e = t.length;
        let i = 0;
        for (const r of t) r.IsFinished && i++;
        return [i, e]
    }
    GetTimeLimitTaskProgress()
    {
        var t = this.GetTimeLimitTaskList();
        e = t.length;
        let i = 0;
        for (const r of t) r.IsFinished && i++;
        return [i, e]
    }
    IsTimeLimitTaskHasRedDot()
    {
        if (this.CheckIfInRewardTime())
            for (const t of this.t6C.values())
                if (t.IsUnclaimed) return !0;
        return !1
    }
    IsPermanentTaskHasRedDot()
    {
        for (const t of this.LEu.values())
            if (t.IsUnclaimed) return !0;
        return !1
    }
    IsShopEntranceHasRedDot()
    {
        if (!(this.ShopId <= 0))
            for (const e of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.ShopId, 1, !1))
            {
                var t = e.GetGoodsId();
                if (0 < t && !ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked, t)) return !0
            }
        return !1
    }
    IsMainHubEntranceHasRedDot()
    {
        if (this.HasAnyNewChapterRedDot()) return !0;
        if (this.IsPreGuideQuestTaskRedDotActive()) return !0;
        if (this.IsPermanentTaskHasRedDot()) return !0;
        if (this.IsTimeLimitTaskHasRedDot()) return !0;
        if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10153) && this.IsShopEntranceHasRedDot()) return !0;
        if (this.IsRoleFunctionOpen())
            for (const t of this.GetUnlockRoleList())
                if (ModelManager_1.ModelManager.PinballModel.GetRoleRedDot(this.Id, t)) return !0;
        return !1
    }
    IsPreGuideQuestTaskRedDotActive()
    {
        var t = this.GetPreGuideQuestIds();
        if (t?.length)
        {
            var e = ModelManager_1.ModelManager.QuestNewModel;
            for (const i of t)
                if (e.CheckQuestRedDotDataState(i)) return !0
        }
        return !1
    }
    GetExDataFinishShowState()
    {
        var t = this.CheckIfInRewardTime() ? this.q6c : this.LEu;
        if (t.size <= 0) return !1;
        for (const e of t.values())
            if (!e.IsFinished) return !1;
        return !0
    }
    udp(e)
    {
        e.sort((t, e) => t.TowerLevel !== e.TowerLevel ? e.TowerLevel - t.TowerLevel : t.CostTime - e.CostTime);
        for (let t = 0; t < e.length; t++) e[t].Ranking = t + 1
    }
    cdp()
    {
        this.udp(this.ue1)
    }
    SetRankDataList(t)
    {
        if (this.ue1.length = 0, t && Array.isArray(t))
        {
            for (const i of t)
            {
                var e;
                PinballRankData_1.PinballRankData.IsValidServerRankData(i) && ((e = new PinballRankData_1.PinballRankData(!1)).SetDataByServerInfo(i); this.ue1.push(e))
            }
            this.cdp()
        }
        this._dp = void 0
    }
    GetRankList()
    {
        var t = [...this.ue1];
        e = (this.YTf && this.YTf.HasData && t.push(this.YTf), t.length);
        for (const i of this.ddp()) i.HasData && e < i.DisplayThreshold && t.push(i);
        return this.udp(t), t
    }
    ddp()
    {
        if (!this._dp)
        {
            this._dp = [];
            for (const i of ConfigManager_1.ConfigManager.PinballConfig?.GetAllPinballRankConfigList() ?? [])
            {
                var t = i.Tower || 0;
                e = new PinballRankData_1.PinballRankData(!1);
                e.SetDataByConfig(t), e.HasData && this._dp.push(e)
            }
        }
        return this._dp
    }
    SetMyRankData(t)
    {
        this.YTf = new PinballRankData_1.PinballRankData(!0);
        this.YTf.SetMyRankData(t)
    }
    GetMyRankData()
    {
        return this.YTf
    }
    k2p()
    {
        let t = 0;
        e = 0;
        i = 0;
        for (const a of this.x0f.values())
        {
            var r;
            3 === a.LevelShowType && 0 === a.PassStatus && ((r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(a.LevelId)?.TowerNum ?? 0) > t || r === t && a.LevelId > e) && (t = r; e = a.LevelId; i = a.LevelPassedTime)
        }
        if (!(t <= 0 || e <= 0)) return {
            LevelId: e,
            TowerNum: t,
            CostTime: i
        }
    }
    q2p(t)
    {
        var e;
        i = [];
        for (const r of t) r && (e = this.GetRoleData(r), i.push(
        {
            RoleId: r,
            Level: e?.GetLevel() ?? 0
        }));
        return i
    }
    NHp(t)
    {
        let e = 0;
        for (const r of this.x0f.values())
            if (3 === r.LevelShowType && 0 === r.PassStatus)
            {
                const i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(r.LevelId);
                i && i.TowerNum === t && (!e || r.LevelId > e) && (e = r.LevelId)
            } if (e <= 0) return 0;
        const i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(e);
        return i?.FormationGroup ?? 0
    }
    VHp(t)
    {
        t = this.LevelFormationMap.get(t) ?? [];
        if (0 < t.length) return t;
        for (const e of this.LevelFormationMap.values())
            if (e && 0 < e.length) return e;
        return []
    }
    TryFillMyRankFormationFromLocal(e)
    {
        if (e.IsMyRank && !(0 < e.Formation.length))
        {
            let t = 0 < e.TowerLevel ? this.NHp(e.TowerLevel) : 0;
            if (t <= 0)
            {
                var i = this.k2p();
                if (!i) return;
                i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(i.LevelId);
                t = i?.FormationGroup ?? 0
            }
            i = this.VHp(t);
            e.Formation = this.q2p(i)
        }
    }
    ApplyLocalTowerRankFallbackToMyRank(t)
    {
        var e;
        t.HasData || (e = this.k2p()) && (t.Name = ModelManager_1.ModelManager.FunctionModel.GetPlayerName() ?? ""; t.TowerLevel = e.TowerNum; t.CostTime = e.CostTime; t.HasData = !0)
    }
    Jrp(t)
    {
        this.LevelFormationMap.clear();
        for (const e of t) this.LevelFormationMap.set(e.grp, e.C5n)
    }
    UpDateLevelFormationData(t)
    {
        this.LevelFormationMap.set(t.grp, t.C5n)
    }
    GetRecommendTaskTips()
    {
        return "Pinball_Activity_RecommendTaskTips"
    }
    GetRecommendTaskId()
    {
        return PinballActivityByActivityId_1.configPinballActivityByActivityId.GetConfig(this.Id)?.RecommendTaskId ?? 0
    }
    IsRecommendTaskFinished()
    {
        var t = this.GetRecommendTaskId();
        return !t || ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(t)
    }
    GetRecommendTaskDisplayName()
    {
        var t = this.GetRecommendTaskId();
        return t ? ModelManager_1.ModelManager.QuestNewModel.GetQuestName(t) || ((t = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(t)?.TidName) ? PublicUtil_1.PublicUtil.GetConfigTextByKey(t) ?? "" : "") : ""
    }
    UpdateRoleWeaponRedDot()
    {
        this.gXp();
        this.Ts0.clear();
        for (const e of this.RoleDataMap.values())
        {
            var t = e.GetId();
            this.Ts0.set(t; this.Ls0(t)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPinballWeaponRedDot, t)
        }
    }
    gXp()
    {
        this.Ga0.clear();
        this.Oa0.clear();
        for (const e of this.Lko.values())
        {
            var t;
            0 === e.RoleId && (e.GetIsPersonWeapon() ? this.Oa0.set(e.PersonType, e.Quality) : (t = this.Ga0.get(e.Type) ?? 0, e.Quality > t && this.Ga0.set(e.Type, e.Quality)))
        }
    }
    Ls0(t)
    {
        var e, i;
        t = this.GetRoleData(t);
        return t && !t.IsLocked() && (i = t.GetConfig(); t = t.GetWeaponData()?.Quality ?? 0; e = this.Oa0.get(i.PersonWeaponType) ?? 0; i = this.Ga0.get(i.WeaponType) ?? 0, t < (t = Math.max(e, i))) ? t : 0
    }
    GetRoleWeaponMaxQuality(t)
    {
        return this.Ts0.get(t) ?? 0
    }
    GetRoleWeaponRedDot(t)
    {
        return 0 < this.GetRoleWeaponMaxQuality(t)
    }
}
exports.PinballActivityData = PinballActivityData;
//# sourceMappingURL=PinballActivityData.js.map
