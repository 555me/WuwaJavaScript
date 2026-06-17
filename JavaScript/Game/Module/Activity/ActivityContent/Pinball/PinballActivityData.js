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
        this.zQp = new Map;
        this.hXp = new Map;
        this.lXp = new Map;
        this.gNC = new Map;
        this.Qcp = new Map;
        this.RNp = new Map;
        this.Xcp = [];
        this.x0f = new Map;
        this.Shp = 0;
        this.DWC = 0;
        this.Ycp = [];
        this.q6c = new Map;
        this.t6C = new Map;
        this.LEu = new Map;
        this.ShopId = 0;
        this.ue1 = [];
        this.YTf = void 0;
        this.ncp = void 0;
        this.LevelFormationMap = new Map
    }
    PhraseEx(t)
    {

        ModelManager_1.ModelManager.PinballModel.SetActivityId(this.Id);
        var e = t.oPC;
        if (e)
        {

            for (const a of e.nPC) this.UpdateChapterData(a);
            for (const r of e.sPC) this.UpdateLevelData(r);
            this.zcp();
            var i = e.fUs?.fUs;
            if (i && 0 < i.length)
                for (const s of i) this.UpdateRoleByServerData(s);
            i = e.aPC.rNC;
            if (i && 0 < i.length)
                for (const t of i) this.UpdateWeaponData(t);
            e = t.oPC;
            i = (e?.nAu && this.InitTaskData(e.nAu), PinballActivityByActivityId_1.configPinballActivityByActivityId.GetConfig(this.Id));
            this.ShopId = i?.ShopId ?? DEFAULT_SHOP_ID, e?.mrp && this.zrp(e?.mrp);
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

        this.Xcp.includes(t) || this.Xcp.push(t)
    }
    RemoveGmUnlockChapterId(e)
    {

        this.Xcp = this.Xcp.filter(t => t !== e)
    }
    RemoveAllGmUnlockChapterId()
    {

        this.Xcp = []
    }
    IsGmUnlockChapter(t)
    {

        return this.Xcp.includes(t)
    }
    SetGmPassedChapter(t, e)
    {

        t = this.gNC.get(t);
        if (t)
            for (const a of t.LevelIds)
            {

                var i = this.GetLevelData(a);
                i && (i.PassStatus = e ? 1 : 2)
            }
    }
    UpdateChapterData(t)
    {

        let e = this.gNC.get(t.g4c);
        e || ((e = new PinballChapterData_1.PinballChapterData).ChapterId = t.g4c);
        var i = MathUtils_1.MathUtils.LongToNumber(t.KvC);
        a = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(t.g4c);
        r = a.PreChapterId;
        a = a.LevelList;
        e.UnlockTime = i;
        e.LevelIds = a;
        e.PreChapterId = r;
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
            if (t.LevelIds.includes(this.Shp)) return t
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

        var e;
        i = this.gNC.get(t);
        return i && (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(t)) && (e = TimeUtil_1.TimeUtil.GetServerTime(), i.UnlockTime <= e) ? (i = t.PreChapterId; this.IsChapterPassed(i) ? 1 : 0) : -1
    }
    zcp()
    {

        if (0 === this.Qcp.size)
            for (const e of this.gNC.keys())
            {

                var t = this.GetChapterLockStatus(e);
                this.Qcp.set(e; 1 === t)
            }
    }
    IsNewChapterUnlocked(t)
    {

        this.LNp(t);
        var e = this.RNp.get(t) ?? !1;
        return e && this.RNp.set(t, !1), e
    }
    LNp(t)
    {

        var e = this.Qcp.get(t) ?? !1;
        i = 1 === this.GetChapterLockStatus(t);
        i && e !== i && (this.RNp.set(t, !0); 0 === this.wNp(t)) && this.bNp(t, 1);
        this.Qcp.set(t, i)
    }
    wNp(t)
    {

        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 0, t, 0)
    }
    bNp(t, e)
    {

        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, 0, t, 0, e)
    }
    HasNewChapterRedDot(t)
    {

        return this.LNp(t);
        1 === this.wNp(t)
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

        this.bNp(t, 2), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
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

        this.Ycp.includes(t) || this.Ycp.push(t)
    }
    RemoveAllGmUnlockLevelId()
    {

        this.Ycp = []
    }
    IsGmUnlockLevel(t)
    {

        return this.Ycp.includes(t)
    }
    UpdateLevelData(t)
    {

        let e = this.x0f.get(t.v9n);
        e || ((e = new PinballLevelData_1.PinballLevelRecordData).LevelId = t.v9n; e.ChapterId = this.GetChapterIdByLevel(t.v9n));
        var i;
        a = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t.v9n);
        r = (e.LevelShowType = a.Type; 4 === e.LevelShowType && (this.Shp = t.v9n), t.eNC);
        s = t.ZFC;
        n = t.cPC;
        o = t.tNC;
        r && (i = this.GetLevelMaxScore(t.v9n), 0 < r._PC ? (i = r._PC >= i; e.PassStatus = i ? 0 : 1) : e.PassStatus = 2; e.LevelScore = r._PC), s && (i = s.lPC; s = (r = this.BWC(i, a.StarCond)).length; i = a.StarCond.length; e.PassStatus = 0 < s ? i <= s ? 0 : 1 : 2; e.LevelStarConditionIds = r), n && (i = n.lPC; r = (s = this.BWC(i, a.StarCond)).length; i = a.StarCond.length; e.PassStatus = 0 < r ? i <= r ? 0 : 1 : 2; e.LevelStarConditionIds = s; e.LevelPassedTime = n.fAs), o && (this.DWC = o.iNC);
        this.x0f.set(t.v9n, e)
    }
    GetDailyConfigId()
    {

        return this.Shp
    }
    GetDailyRandomLevelId()
    {

        var t;
        return 0 === this.DWC && (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballActivityConfigByActivityId(this.Id)) && (this.DWC = t.DefaultDailyRandomId);
        this.DWC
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
        var a = ConfigManager_1.ConfigManager.PinballConfig.GetAllPinballDailyConfigList();
        let r = a[0].DailyClearDropId;
        for (const n of a) t >= n.LevelCompleteNum && (r = n.DailyClearDropId);
        return r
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

            var a = this.GetLevelData(t);
            a && e.push(a)
        }
        return e
    }
    GetLevelMaxStarNum(t)
    {

        t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t);
        return t ? t.StarCond.length : 0
    }
    kWC(t, e)
    {

        return !(e <= 0) && 0 < (t & 1 << e)
    }
    BWC(t, e)
    {

        var i = [];
        for (const a of e) this.kWC(t, a) && i.push(a);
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

        return this.x0f.get(t) && (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t)) ? (t = t.PreLevelIds; this.IsLevelsPassed(t) ? 1 : 0) : -1
    }
    GetLevelPreConditionLockTexts(t)
    {

        t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t);
        if (!t) return "";
        var e = [];
        let i = 0;
        for (const s of t.PreLevelIds)
        {

            var a;
            r = this.x0f.get(s);
            r && (a = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(s)) && (a = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a.Name); 2 === r.PassStatus) && a && (e.push(a), i++)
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
            for (const r of t)
            {

                var e, i, a;
                r && "number" == typeof r.s5n && (e = new PinballTaskData(r), ((i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballTaskConfigById(r.s5n)) && (a = i.TaskName || ""; e.QuestNameTextKey = a; e.QuestName = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a) ?? a; e.SetRewardList(i.DropId); e.TaskTab = i.TaskTab || 0; 1 === i.TaskType) ? this.t6C : this.LEu).set(r.s5n, e); this.q6c.set(r.s5n, e))
            }
        }
    }
    UpdateTaskData(t)
    {

        var e, i, a;
        t && "number" == typeof t.s5n && ((e = this.q6c.get(t.s5n)) ? e.UpdateTaskData(t) : (e = new PinballTaskData(t), ((i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballTaskConfigById(t.s5n)) && (a = i.TaskName || ""; e.QuestNameTextKey = a; e.QuestName = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a) ?? a; e.SetRewardList(i.DropId); e.TaskTab = i.TaskTab || 0; 1 === i.TaskType) ? this.t6C : this.LEu).set(t.s5n, e); this.q6c.set(t.s5n, e)))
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
        for (const a of t) a.IsFinished && i++;
        return [i, e]
    }
    GetTimeLimitTaskProgress()
    {

        var t = this.GetTimeLimitTaskList();
        e = t.length;
        let i = 0;
        for (const a of t) a.IsFinished && i++;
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

        return !!this.HasAnyNewChapterRedDot() || !!(this.IsPreGuideQuestTaskRedDotActive() || this.IsPermanentTaskHasRedDot() || this.IsTimeLimitTaskHasRedDot() || ModelManager_1.ModelManager.FunctionModel.IsOpen(10153) && this.IsShopEntranceHasRedDot()) || !!this.IsRoleFunctionOpen() && (ModelManager_1.ModelManager.RedDotModel.GetRedDot("RedDotPinballRoleFunction")?.IsRedDotActive() ?? !1)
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
    scp(e)
    {

        e.sort((t, e) => t.TowerLevel !== e.TowerLevel ? e.TowerLevel - t.TowerLevel : t.CostTime - e.CostTime);
        for (let t = 0; t < e.length; t++) e[t].Ranking = t + 1
    }
    acp()
    {

        this.scp(this.ue1)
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
            this.acp()
        }
        this.ncp = void 0
    }
    GetRankList()
    {

        var t = [...this.ue1];
        e = (this.YTf && this.YTf.HasData && t.push(this.YTf), t.length);
        for (const i of this.hcp()) i.HasData && e < i.DisplayThreshold && t.push(i);
        return this.scp(t), t
    }
    hcp()
    {

        if (!this.ncp)
        {

            this.ncp = [];
            for (const i of ConfigManager_1.ConfigManager.PinballConfig?.GetAllPinballRankConfigList() ?? [])
            {

                var t = i.Tower || 0;
                e = new PinballRankData_1.PinballRankData(!1);
                e.SetDataByConfig(t), e.HasData && this.ncp.push(e)
            }
        }
        return this.ncp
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
    LDp()
    {

        let t = 0;
        e = 0;
        i = 0;
        for (const r of this.x0f.values())
        {

            var a;
            3 === r.LevelShowType && 0 === r.PassStatus && ((a = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(r.LevelId)?.TowerNum ?? 0) > t || a === t && r.LevelId > e) && (t = a; e = r.LevelId; i = r.LevelPassedTime)
        }
        if (!(t <= 0 || e <= 0)) return {

            LevelId: e,
            TowerNum: t,
            CostTime: i
        }
    }
    bDp(t)
    {

        var e;
        i = [];
        for (const a of t) a && (e = this.GetRoleData(a), i.push(
        {

            RoleId: a,
            Level: e?.GetLevel() ?? 0
        }));
        return i
    }
    r4p(t)
    {

        let e = 0;
        for (const a of this.x0f.values())
            if (3 === a.LevelShowType && 0 === a.PassStatus)
            {

                const i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(a.LevelId);
                i && i.TowerNum === t && (!e || a.LevelId > e) && (e = a.LevelId)
            } if (e <= 0) return 0;
        const i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(e);
        return i?.FormationGroup ?? 0
    }
    o4p(t)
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

            let t = 0 < e.TowerLevel ? this.r4p(e.TowerLevel) : 0;
            if (t <= 0)
            {

                var i = this.LDp();
                if (!i) return;
                i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(i.LevelId);
                t = i?.FormationGroup ?? 0
            }
            i = this.o4p(t);
            e.Formation = this.bDp(i)
        }
    }
    ApplyLocalTowerRankFallbackToMyRank(t)
    {

        var e;
        t.HasData || (e = this.LDp()) && (t.Name = ModelManager_1.ModelManager.FunctionModel.GetPlayerName() ?? ""; t.TowerLevel = e.TowerNum; t.CostTime = e.CostTime; t.HasData = !0)
    }
    zrp(t)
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

        this.D7p();
        this.zQp.clear();
        for (const e of this.RoleDataMap.values())
        {

            var t = e.GetId();
            this.zQp.set(t; this.ZQp(t)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPinballWeaponRedDot, t)
        }
    }
    D7p()
    {

        this.hXp.clear();
        this.lXp.clear();
        for (const e of this.Lko.values())
        {

            var t;
            0 === e.RoleId && (e.GetIsPersonWeapon() ? this.lXp.set(e.PersonType, e.Quality) : (t = this.hXp.get(e.Type) ?? 0, e.Quality > t && this.hXp.set(e.Type, e.Quality)))
        }
    }
    ZQp(t)
    {

        var e, i;
        t = this.GetRoleData(t);
        return t && !t.IsLocked() && (i = t.GetConfig(); t = t.GetWeaponData()?.Quality ?? 0; e = this.lXp.get(i.PersonWeaponType) ?? 0; i = this.hXp.get(i.WeaponType) ?? 0, t < (t = Math.max(e, i))) ? t : 0
    }
    GetRoleWeaponMaxQuality(t)
    {

        return this.zQp.get(t) ?? 0
    }
    GetRoleWeaponRedDot(t)
    {

        return 0 < this.GetRoleWeaponMaxQuality(t)
    }
}
exports.PinballActivityData = PinballActivityData;
//# sourceMappingURL=PinballActivityData.js.map
