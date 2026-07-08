"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AdventureGuideModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
MonsterDetectionFilterAll_1 = require("../../../Core/Define/ConfigQuery/MonsterDetectionFilterAll");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
IEntity_1 = require("../../../UniverseEditor/Interface/IEntity");
IVar_1 = require("../../../UniverseEditor/Interface/IVar");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ServerStorageUtil_1 = require("../../ServerStorage/ServerStorageUtil");
ActivityDoubleRewardController_1 = require("../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController");
ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
LogReportDefine_1 = require("../LogReport/LogReportDefine");
MapUtil_1 = require("../Map/MapUtil");
TowerData_1 = require("../TowerDetailUi/TowerData");
TowerModel_1 = require("../TowerDetailUi/TowerModel");
AdventureDefine_1 = require("./AdventureDefine");
AdventureGuideController_1 = require("./AdventureGuideController");
ENERGYCOST_ID = 5;
PERIODIC_ACTIVITY_CLEAR_ROUND_COUNT = 3;

function generatePeriodicActivityRedLogKey(e, t, r; i = 0)
{
    return t <= 0 || e <= 0 || r <= 0 || i < 0 ? 0 : i << 28 | (255 & e) << 20 | (65535 & t) << 4 | 15 & r
}
class AdventureGuideModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.P4l = !1;
        this.EVe = new Map;
        this.U4l = new Map;
        this.eql = new Map;
        this.CurrentGuideTabName = void 0;
        this.SVe = new Map;
        this.yVe = 0;
        this.IVe = 0;
        this.TVe = 0;
        this.LVe = 0;
        this.DVe = 0;
        this.RVe = 0;
        this.UVe = void 0;
        this.AVe = 0;
        this.PVe = 0;
        this.xVe = 0;
        this.wVe = 0;
        this.XAg = !1;
        this.BVe = 0;
        this.bVe = 0;
        this.qVe = !1;
        this.CurrentMonsterId = 0;
        this.CurrentSilentId = 0;
        this.DetectionRedDotCache = void 0;
        this.GVe = new Map;
        this.NVe = new Map;
        this.OVe = new Map;
        this.AllMonsterDetectionRecord = new Map;
        this.YAg = new Map;
        this.AllDungeonDetectionRecord = new Map;
        this.AllSilentAreaDetectionRecord = new Map;
        this.hK1 = [];
        this.lK1 = [];
        this.CurrentShowLevel = 1;
        this.CurrentSelectSuitIndex = 0;
        this.HandleShowNightMareParam = 0;
        this.VVe = new Map;
        this.TypeUnLockMap = new Map;
        this.GuideTypeUnLockMap = new Map;
        this.HVe = void 0;
        this.jVe = new Array;
        this.tql = new Set([0, 1]);
        this.DDu = new Map
    }
    get HasInitData()
    {
        return this.P4l
    }
    UpdateSilentFirstAwards(e; t = !1)
    {
        t ? this.EVe.set(e, Protocol_1.Aki.Protocol.wks.ovs) : this.EVe.set(e, Protocol_1.Aki.Protocol.wks.CM_), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SilentRewardReceived, e)
    }
    OnLeaveLevel()
    {
        return !0
    }
    GetSilentFirstAwardById(e)
    {
        return this.EVe.get(e)
    }
    CheckCanGetFirstAward()
    {
        for (const e of this.EVe.values())
            if (e === Protocol_1.Aki.Protocol.wks.CM_) return !0;
        return !1
    }
    CheckCanGetFirstAwardById(e)
    {
        e = this.EVe.get(e);
        return !!e && e === Protocol_1.Aki.Protocol.wks.CM_
    }
    CheckCanGetFirstAwardByTypeId(e)
    {
        for (const r of this.EVe)
        {
            var t = this.GetSilentAreaDetectData(r[0]);
            if (t.Conf.Secondary === e && r[1] === Protocol_1.Aki.Protocol.wks.CM_) return !0
        }
        return !1
    }
    GetAdventureGuideTabList()
    {
        var e = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("AdventureGuideView");
        t = [];
        let r = void 0;
        var i = this.GetAllTaskFinish();
        o = ModelManager_1.ModelManager.PlayerInfoModel.NewbieGuideV2;
        for (const a of e)
        {
            var n = "AdventureTargetView" === a.ChildViewName;
            n && o || (n && i ? r = a : this.GetIsTabViewHaveData(a.ChildViewName) && ModelManager_1.ModelManager.FunctionModel.IsOpen(a.FunctionId) && t.push(a))
        }
        return r && t.push(r), t
    }
    GetRewardChaptersList()
    {
        return this.lK1
    }
    GetUnLockChaptersList()
    {
        return this.hK1
    }
    GetIsFromManualDetect()
    {
        return this.qVe
    }
    SetFromManualDetect(e)
    {
        this.qVe = e
    }
    SetUnLockChapters(e)
    {
        this.hK1 = e
    }
    SetRewardChapters(e)
    {
        this.lK1 = e
    }
    SetTaskById(e, t, r)
    {
        var i = this.GetTaskRecordById(e);
        i ? (i.Status = t; i.Progress = r) : Log_1.Log.CheckError() && Log_1.Log.Error("AdventureGuide", 5, "开拓任务id不存在", ["Id", e])
    }
    GetDetectingMonsterMarkId()
    {
        return this.LVe
    }
    GetDetectingDungeonMarkId()
    {
        return this.DVe
    }
    GetDetectingSilentAreaMarkId()
    {
        return this.RVe
    }
    GetDetectingSlientAreaMarkType()
    {
        return this.UVe
    }
    GetCurDetectingMonsterConfId()
    {
        return this.yVe
    }
    GetCurDetectingDungeonConfId()
    {
        return this.IVe
    }
    GetCurDetectingSilentAreaConfId()
    {
        return this.TVe
    }
    GetMonsterDetectData(e)
    {
        return this.AllMonsterDetectionRecord.get(e)
    }
    GetMonsterDetectIdByBlueprintType(e)
    {
        return this.YAg.get(e)
    }
    GetDetectingMonsterId()
    {
        return this.AVe
    }
    SetDetectingMonsterId(e)
    {
        this.AVe = e
    }
    SetDetectingDungeonId(e)
    {
        this.PVe = e
    }
    GetDetectingDungeonId()
    {
        return this.PVe
    }
    SetDetectingSilentAreaId(e)
    {
        this.xVe = e
    }
    GetDetectingSilentAreaId()
    {
        return this.xVe
    }
    GetPendingMonsterConfId()
    {
        return this.wVe
    }
    GetIsMaterialDetect()
    {
        return this.XAg
    }
    SetIsMaterialDetect(e)
    {
        this.XAg = e
    }
    GetPendingDungeonConfId()
    {
        return this.BVe
    }
    GetPendingSilentAreaConfId()
    {
        return this.bVe
    }
    GetChapterProgress(e)
    {
        var e = this.SVe.get(e);
        t = {
            Received: 0,
            Total: e.length
        };
        for (const r of e) r.Status >= Protocol_1.Aki.Protocol.Aks.Proto_Received && t.Received++;
        return t
    }
    GetChapterReceivedCount(e)
    {
        let t = 0;
        for (const r of this.SVe.get(e)) r.Status >= Protocol_1.Aki.Protocol.Aks.Proto_Received && t++;
        return t
    }
    GetChapterFinishCount(e)
    {
        let t = 0;
        for (const r of this.SVe.get(e)) r.Status >= Protocol_1.Aki.Protocol.Aks.a3_ && t++;
        return t
    }
    GetLevelOfLevelPlay(e)
    {
        e = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(e);
        if (void 0 === e) return 0;
        let t = 0;
        if (e.ReferenceAllEntity)
            for (const o of e.ReferenceAllEntity)
            {
                var r;
                i = ModelManager_1.ModelManager.CreatureModel.GetEntityData(o);
                void 0 === i ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("AdventureGuide", 9, "玩法关联实体丢失", ["entity ", o]) : (r = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(i.BlueprintType); i = (0, IEntity_1.decompressEntityData)(i, r), (r = (0, IComponent_1.getComponent)(i.ComponentsData, "AttributeComponent")).Level > t && (t = r.Level))
            }
        return t
    }
    GetCostOfLevelPlay(e)
    {
        var e = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(e);
        return void 0 === e || "None" === (e = e.LevelPlayRewardConfig).Type || "Variable" === e.Type ? 0 : ConfigManager_1.ConfigManager.LevelPlayConfig.GetExchangeRewardInfo(e.RewardId).Cost.get(ENERGYCOST_ID)
    }
    GetPlayLevelPosition(e)
    {
        e = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(e);
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityData(e.LevelPlayEntityId);
        return Vector_1.Vector.Create(e.Transform.Pos.X, e.Transform.Pos.Y, e.Transform.Pos.Z)
    }
    GetSilentAreaDetectData(e)
    {
        return this.AllSilentAreaDetectionRecord.get(e)
    }
    GetSoundAreaDetectData(e)
    {
        return this.AllDungeonDetectionRecord.get(e)
    }
    TryAdventureJumpByDungeon(e)
    {
        var t = this.GetSoundAreaDetectData(e.Conf.Id);
        r = e.Conf.JumpType ?? 0;
        i = e.Conf.InstanceDungeonEntranceId ?? 0;
        t = t.Conf.DungeonId;
        o = 1 === e.Conf.JumpWithSubDungeonId;
        if (1 === r) return n = o ? e.Conf.SubDungeonId : 0;
        this.HandleInstanceDungeonEntranceJump(i, t, n), !0;
        if (2 === r)
        {
            var n = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(t);
            r = o ? e.Conf.SubDungeonId : 0;
            if (ModelManager_1.ModelManager.MapModel.MapMarkIsCanTeleport(n.MarkId)) return this.HandleInstanceDungeonEntranceJump(i, t, r), !0
        }
        return !1
    }
    TryAdventureJumpBySilent(e)
    {
        var t = e.Conf.JumpType ?? 0;
        r = e.Conf.InstanceDungeonEntranceId ?? 0;
        i = 1 === e.Conf.JumpWithSubDungeonId;
        if (1 === t)
        {
            const n = e.Conf.DungeonId ?? 0;
            var o = i ? n : 0;
            return this.HandleInstanceDungeonEntranceJump(r, n, o, () =>
            {
                this.Y0v(e.Conf.Id, n)
            }), !0
        }
        if (2 === t)
        {
            const a = e.Conf.DungeonId ?? 0;
            o = i ? a : 0;
            if (ModelManager_1.ModelManager.MapModel.MapMarkIsCanTeleport(e.Conf.MarkId)) return this.HandleInstanceDungeonEntranceJump(r, a, o, () =>
            {
                this.Y0v(e.Conf.Id, a)
            }), !0
        }
        return !1
    }
    HandleInstanceDungeonEntranceJump(e, t; r = 0, i)
    {
        0 < e ? (0 < r && (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId = r), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(e)) : (i?.(), ControllerHolder_1.ControllerHolder.EditBattleTeamController.PlayerOpenEditBattleTeamView(t, !1, !1))
    }
    HandleGachaRoleDevelopEntranceJump(e)
    {
        var t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopIns(e);
        const r = t?.DungeonDetection ?? 0;
        this.HandleInstanceDungeonEntranceJump(t?.DungeonEntranceId ?? 0, r, 0, () =>
        {
            ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.cJf = {
                uJf: e
            };
            ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId = r
        })
    }
    Y0v(e, t)
    {
        e = {
            k0v: e
        };
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.G0v = e;
        ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId = t
    }
    GetAllDetectMonsters()
    {
        return this.AllMonsterDetectionRecord
    }
    GetAllDetectDungeons()
    {
        return this.AllDungeonDetectionRecord
    }
    GetDungeonRecordsForRedDot(e, t)
    {
        var r = new Array;
        e = this.VVe.get(e);
        if (e)
            for (const i of e) t && i.DungeonDetectionRecord.Conf.MatType !== t || this.GetIsDetectionPreOpenByData(i) || i.IsLock || r.push(i);
        return r
    }
    GetCanShowDungeonRecordsByType(e, t; r = !0)
    {
        var i = new Array;
        o = this.VVe.get(e);
        if (!o) return [!1, i];
        for (const n of o) t && n.DungeonDetectionRecord.Conf.MatType !== t || !this.GetIsDetectionPreOpenByData(n) && n.IsLock && 63 !== e && 64 !== e && 61 !== e && !n.Conf.PeriodicityChallengeType || i.push(n);
        return r && (6 === e || 62 === e ? (i.forEach(e =>
        {
            var t = e.Conf.SubDungeonId;
            ModelManager_1.ModelManager.ExchangeRewardModel.IsFinishInstance(t) && this.SetRoleTutorialNew(e.Conf.Id)
        }), i.sort((e, t) =>
        {
            var r = e.Conf.SubDungeonId;
            i = t.Conf.SubDungeonId;
            r = ModelManager_1.ModelManager.ExchangeRewardModel.IsFinishInstance(r) ? 1 : 0;
            i = ModelManager_1.ModelManager.ExchangeRewardModel.IsFinishInstance(i) ? 1 : 0;
            return r != i ? r - i : (r = this.IsRoleTutorialNew(e.Conf.Id)) !== this.IsRoleTutorialNew(t.Conf.Id) ? r ? -1 : 1 : (i = e.Conf.SortId) !== (r = t.Conf.SortId) ? r - i : e.Conf.Id - t.Conf.Id
        })) : i.sort((e, t) =>
        {
            var r = this.GetIsDetectionPreOpenByData(e) ? 1 : 0;
            i = this.GetIsDetectionPreOpenByData(t) ? 1 : 0;
            return r != i ? i - r : (i = this.IsDetectionNewContentOpen(e) ? 1 : 0) != (r = this.IsDetectionNewContentOpen(t) ? 1 : 0) ? r - i : (r = e.Conf.SortId) !== (i = t.Conf.SortId) ? i - r : e.Conf.Id - t.Conf.Id
        })), [void 0 !== i[0].DungeonDetectionRecord && 0 !== i[0].DungeonDetectionRecord.Conf.DetectionTabType || void 0 !== i[0].SilentAreaDetectionRecord && 0 !== i[0].SilentAreaDetectionRecord.Conf.DetectionTabType, i]
    }
    GetAllDetectSilentAreas()
    {
        return this.AllSilentAreaDetectionRecord
    }
    GetDungeonDetectRecordByEntryId(e)
    {
        for (const r of this.AllDungeonDetectionRecord.keys())
        {
            var t = this.AllDungeonDetectionRecord.get(r);
            if (t.Conf.DungeonId === e) return t
        }
    }
    GetAllTaskFinish()
    {
        for (var [, e] of this.SVe)
            for (const t of e)
                if (t.Status !== Protocol_1.Aki.Protocol.Aks.Proto_Received) return !1;
        return !0
    }
    SetCurDetectingMonsterConfId(e)
    {
        0 !== this.yVe && (this.AllMonsterDetectionRecord.get(this.yVe).IsTargeting = !1);
        var t = this.AllMonsterDetectionRecord.get(e);
        void 0 !== t && (t.IsTargeting = !0);
        this.yVe = e
    }
    SetDetectingMonsterRefreshTime(e, t)
    {
        this.AllMonsterDetectionRecord.get(e).RefreshTime = t
    }
    SetCurDetectingDungeonConfId(e)
    {
        0 !== this.IVe && (this.AllDungeonDetectionRecord.get(this.IVe).IsTargeting = !1);
        var t = this.AllDungeonDetectionRecord.get(e);
        void 0 !== t && (t.IsTargeting = !0);
        this.IVe = e
    }
    SetCurDetectingMonsterMarkId(e)
    {
        this.LVe = e
    }
    SetDetectingDungeonMarkId(e)
    {
        this.DVe = e
    }
    SetDetectingSilentAreaMarkId(e, t)
    {
        this.RVe = e;
        this.UVe = t
    }
    SetCurDetectingSilentAreaConfId(e)
    {
        var t = this.AllSilentAreaDetectionRecord.get(this.TVe);
        t = (0 !== this.TVe && t && (t.IsTargeting = !1); this.AllSilentAreaDetectionRecord.get(e));
        t && (t.IsTargeting = !0);
        this.TVe = e
    }
    GetSilentAreaConfVaild(e)
    {
        return !!this.AllSilentAreaDetectionRecord.get(e)
    }
    OnInit()
    {
        return this.InitAdventureTaskConfig(), !0
    }
    InitDetectionData()
    {
        var e;
        for (const i of ConfigManager_1.ConfigManager.AdventureModuleConfig.GetAllMonsterDetection())
        {
            this.AllMonsterDetectionRecord.set(i.Id, new AdventureDefine_1.MonsterDetectionRecord(i, !0, 0));
            for (const o of i.BlueprintTypeList) this.YAg.set(o, i.Id)
        }
        for (const n of ConfigManager_1.ConfigManager.AdventureModuleConfig.GetAllDungeonDetection())
        {
            var t = new AdventureDefine_1.DungeonDetectionRecord(n, !0, 0);
            this.AllDungeonDetectionRecord.set(n.Id, t);
            let e = this.VVe.get(n.Secondary);
            e || (e = []; this.VVe.set(n.Secondary, e));
            t = new AdventureDefine_1.SoundAreaDetectionRecord(0, t);
            e.push(t)
        }
        for (const a of ConfigManager_1.ConfigManager.AdventureModuleConfig.GetAllSilentAreaDetection())
        {
            var r = new AdventureDefine_1.SilentAreaDetectionRecord(a, 0 !== a.LockCon, 0);
            this.AllSilentAreaDetectionRecord.set(a.Id, r);
            let e = this.VVe.get(a.Secondary);
            e || (e = []; this.VVe.set(a.Secondary, e));
            r = new AdventureDefine_1.SoundAreaDetectionRecord(1, void 0, r);
            e.push(r)
        }
        for ([e] of this.VVe)(ConfigManager_1.ConfigManager.AdventureModuleConfig?.GetSecondaryGuideDataConf(e))?.ConditionGroupId || this.TypeUnLockMap.set(e, !0);
        ControllerHolder_1.ControllerHolder.AdventureGuideController.GetDetectionLabelInfoRequest()
    }
    UpdateByAdventureManualResponse(e)
    {
        if (e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 17290);
        else
        {
            this.P4l = !0;
            this.hK1 = e.NMs.sK1;
            this.lK1 = e.NMs.aK1;
            for (const i of e.NMs.UMs) this.WVe(i);
            for (const o of e.FMs) this.KVe(o);
            if (this.HandleMonsterDetectLockStatus(e.$Ms); this.FullUpdateDetectionPreOpenData(1, e.wE_); this.FullUpdateDetectionPreOpenData(0, e.LE_); this.UpdateDetectionServerConfig(0, e.bE_); this.UpdateDetectionServerConfig(1, e.TE_); this.EVe.clear(), 0 !== e.jMs.size)
                for (const n of Object.keys(e.jMs))
                {
                    var t = e.jMs[n];
                    r = Number(n);
                    this.EVe.set(r, t);
                    t === Protocol_1.Aki.Protocol.wks.CM_ && ControllerHolder_1.ControllerHolder.AdventureGuideController.EmitRedDotFirstAwardEvent(r)
                }
        }
    }
    FullUpdateDetectionPreOpenData(e, t)
    {
        var r = this.U4l.get(e) ?? new Map;
        this.U4l.set(e, r), r.clear();
        for (const i of t) r.set(i.RE_, i)
    }
    UpdateDetectionServerConfig(e, t)
    {
        var r = this.eql.get(e) ?? new Map;
        this.eql.set(e, r), r.clear();
        for (const i of t) r.set(i.s5n, i)
    }
    HandleMonsterDetectLockStatus(e)
    {
        let t = !1;
        r = !1;
        for (const a of e.GMs)
        {
            var i = this.GetMonsterDetectData(a);
            void 0 !== i && (i.IsLock = !1)
        }
        for (const s of e.OMs)
        {
            var o = this.GetSoundAreaDetectData(s);
            void 0 !== o && (o.IsLock = !1; r = !0)
        }
        for (const l of e.kMs)
        {
            var n = this.GetSilentAreaDetectData(l);
            void 0 !== n && (n.IsLock = !1; t = !0)
        }
        t && ControllerHolder_1.ControllerHolder.AdventureGuideController.UpdateAdventureNewSoundAreaTabRedDot(), r && ControllerHolder_1.ControllerHolder.AdventureGuideController.UpdateAdventureNewChallengeTabRedDot()
    }
    WVe(t)
    {
        var r = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetAdventureTaskConfig(t.s5n);
        if (r)
        {
            var i = r.ChapterId;
            o = this.SVe.get(i);
            let e = void 0;
            void 0 === o ? (e = new Array; this.SVe.set(i, e)) : e = o;
            i = e.find(e => e.AdventureTaskBase.Id === t.s5n);
            void 0 !== i ? (i.Progress = t.PMs; i.Status = t.Y4n) : e.push(new AdventureDefine_1.AdventureTaskRecord(r, t.Y4n))
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("AdventureGuide", 5, "找不到id为的开拓任务", ["task.Proto_Id", t.s5n])
    }
    KVe(t)
    {
        switch (t.h5n)
        {
            case Protocol_1.Aki.Protocol.r8n.Proto_NormalMonster:
                var r = this.AllMonsterDetectionRecord.get(t.o8n);
                void 0 !== r ? r.RefreshTime > t.qMs && (r.RefreshTime = t.qMs) : (r = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetMonsterDetectionConfById(t.o8n); this.AllMonsterDetectionRecord.set(t.o8n, new AdventureDefine_1.MonsterDetectionRecord(r; 0 === r.LockCon, t.qMs)));
                break;
            case Protocol_1.Aki.Protocol.r8n.sxu:
                r = this.AllDungeonDetectionRecord.get(t.o8n);
                if (void 0 !== r) r.RefreshTime > t.qMs && (r.RefreshTime = t.qMs);
                else
                {
                    var r = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetDungeonDetectionConfById(t.o8n);
                    i = new AdventureDefine_1.DungeonDetectionRecord(r; 0 === r.LockCon, t.qMs);
                    this.AllDungeonDetectionRecord.set(t.o8n, i);
                    let e = this.VVe.get(r.Secondary);
                    e || (e = []; this.VVe.set(r.Secondary, e));
                    r = new AdventureDefine_1.SoundAreaDetectionRecord(0, i);
                    e.push(r)
                }
                break;
            case Protocol_1.Aki.Protocol.r8n.Proto_SilentArea:
                i = this.AllSilentAreaDetectionRecord.get(t.o8n);
                if (void 0 !== i) i.RefreshTime > t.qMs && (i.RefreshTime = t.qMs);
                else
                {
                    r = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSilentAreaDetectionConfById(t.o8n);
                    i = new AdventureDefine_1.SilentAreaDetectionRecord(r; 0 === r.LockCon, t.qMs);
                    this.AllSilentAreaDetectionRecord.set(t.o8n, i);
                    this.UpdateDetectSilentAreas(i);
                    let e = this.VVe.get(i.Conf.Secondary);
                    e || (e = []; this.VVe.set(i.Conf.Secondary, e));
                    r = new AdventureDefine_1.SoundAreaDetectionRecord(1, void 0, i);
                    e.push(r)
                }
        }
    }
    GetChapterTasks(e)
    {
        return this.SVe.get(e)
    }
    HaveChapterTasksFinish(e)
    {
        for (const t of this.SVe.get(e) ?? [])
            if (t.Status === Protocol_1.Aki.Protocol.Aks.a3_) return !0;
        return !1
    }
    HaveChapterTasksUnFinish(e)
    {
        for (const t of this.SVe.get(e) ?? [])
            if (t.Status === Protocol_1.Aki.Protocol.Aks.Proto_UnFinish) return !0;
        return !1
    }
    SortChapterTasks(e)
    {
        var t = this.SVe.get(e);
        return t.sort((e, t) =>
        {
            var r = e.Status < Protocol_1.Aki.Protocol.Aks.Proto_Received ? e.Status : -e.Status;
            i = t.Status < Protocol_1.Aki.Protocol.Aks.Proto_Received ? t.Status : -t.Status;
            return r !== i ? i - r : e.AdventureTaskBase.Id - t.AdventureTaskBase.Id
        });
        this.SVe.set(e, t), t
    }
    GetTaskRecordById(e, t)
    {
        let r = void 0;
        if (0 !== t && void 0 !== t)
        {
            for (const i of r = this.SVe.get(t))
                if (i.AdventureTaskBase.Id === e) return i
        }
        else
            for (const o of this.SVe.keys())
                for (const n of r = this.SVe.get(o))
                    if (n.AdventureTaskBase.Id === e) return n
    }
    InitAdventureTaskConfig()
    {
        for (const r of ConfigManager_1.ConfigManager.AdventureModuleConfig.GetAllAdventureTaskConfig())
        {
            var t = r.ChapterId;
            let e = void 0;
            void 0 === this.SVe.get(t) ? (e = new Array; this.SVe.set(t, e)) : e = this.SVe.get(t), e.push(new AdventureDefine_1.AdventureTaskRecord(r, Protocol_1.Aki.Protocol.Aks.Proto_UnFinish))
        }
    }
    GetMaxLevelOfBlueprintType(e)
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetAllEntityIdOfBlueprintType(e);
        let r = 0;
        0 === t.length && Log_1.Log.CheckWarn() && Log_1.Log.Warn("AdventureGuide", 9, "未找到实体配置", ["type ", e]);
        for (const o of t)
        {
            var i = ModelManager_1.ModelManager.CreatureModel.GetEntityData(o);
            void 0 !== i?.ComponentsData && (i = (0, IComponent_1.getComponent)(i.ComponentsData, "AttributeComponent")).Level > r && (r = i.Level)
        }
        return r
    }
    GetSilentAreaLevel(e)
    {
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityData(e);
        if (void 0 !== e?.ComponentsData) return (0, IComponent_1.getComponent)(e.ComponentsData, "AttributeComponent").Level
    }
    UpdatePendingMonsterList(e, t; r = !1)
    {
        if (!(e.length <= 0))
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AdventureGuide", 5, "更新怪物探测信息", ["配置Id", t]), t !== this.GetCurDetectingMonsterConfId() && (this.GVe.clear(); this.wVe = t; this.XAg = r);
            for (const o of e)
                for (const n of o.FLd)
                {
                    var i = ModelManager_1.ModelManager.CreatureModel.GetEntityData(n, o.w7n).Transform.Pos;
                    i = {
                        Id: n,
                        RefreshTime: 0,
                        MapId: o.w7n,
                        PositionX: i.X,
                        PositionY: i.Y,
                        PositionZ: i.Z
                    };
                    this.GVe.set(n, i)
                }
        }
    }
    DeletePendingMonsterList(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AdventureGuide", 5, "更新怪物探测信息-删除对应怪物", ["怪物id", e]);
        this.GVe.delete(e)
    }
    UpdatePendingDungeonList(e, t)
    {
        t !== this.GetCurDetectingDungeonConfId() && (this.NVe.clear(); this.BVe = t);
        for (const i of e)
            for (const o of i.FLd)
            {
                var r = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(o);
                r = ModelManager_1.ModelManager.CreatureModel.GetEntityData(r.TeleportEntityConfigId, i.w7n);
                r && (r = {
                    Id: o,
                    RefreshTime: 0,
                    MapId: i.w7n,
                    PositionX: r.Transform.Pos.X ?? 0,
                    PositionY: r.Transform.Pos.Y ?? 0,
                    PositionZ: r.Transform.Pos.Z ?? 0
                }; this.NVe.set(o, r))
            }
    }
    UpdatePendingSilentAreaList(e, t)
    {
        t !== this.GetCurDetectingSilentAreaConfId() && (this.OVe.clear(); this.bVe = t);
        for (const i of e)
            for (const o of i.FLd)
            {
                var r = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(o);
                void 0 !== r && (r = ModelManager_1.ModelManager.CreatureModel.GetEntityData(r.LevelPlayEntityId, i.w7n).Transform.Pos; r = {
                    Id: o,
                    RefreshTime: 0,
                    MapId: i.w7n,
                    PositionX: r.X,
                    PositionY: r.Y,
                    PositionZ: r.Z
                }; this.OVe.set(o, r))
            }
    }
    GetMonsterPendingList()
    {
        return this.GVe
    }
    GetDungeonPendingList()
    {
        return this.NVe
    }
    GetSilentAreaPendingList()
    {
        return this.OVe
    }
    IsTaskOfChapter(e, t)
    {
        return this.GetTaskRecordById(e).AdventureTaskBase.ChapterId === t
    }
    CleanCurTrackingMonster()
    {
        var e = this.GetMonsterDetectData(this.yVe);
        e && (e.IsTargeting = !1);
        this.SetCurDetectingMonsterConfId(0);
        this.SetCurDetectingMonsterMarkId(0);
        this.SetDetectingMonsterId(0)
    }
    CleanCurTrackingDungeon()
    {
        var e = this.GetSoundAreaDetectData(this.IVe);
        e && (e.IsTargeting = !1);
        this.SetCurDetectingDungeonConfId(0);
        this.SetDetectingDungeonMarkId(0);
        this.SetDetectingDungeonId(0)
    }
    CleanCurTrackingSilentArea()
    {
        var e = this.GetSilentAreaDetectData(this.TVe);
        e && (e.IsTargeting = !1);
        this.SetCurDetectingSilentAreaConfId(0);
        this.SetDetectingSilentAreaMarkId(0);
        this.SetDetectingSilentAreaId(0)
    }
    GetAllCulledMonsters()
    {
        var e;
        return this.HVe || (e = MonsterDetectionFilterAll_1.configMonsterDetectionFilterAll.GetConfigList(); this.HVe = e ? new Set(e.map(e => e.EntityConfigId)) : new Set);
        this.HVe
    }
    CheckTargetDungeonTypeCanShow(e)
    {
        var t = AdventureDefine_1.checkDungeonTypeCanShowHandlerMap.get(e);
        return t ? t.CheckCanShow() : this.TypeUnLockMap.get(e)
    }
    GetAllCanShowDungeonTypeList(e; t = !0)
    {
        let r = void 0;
        var i, o;
        e = e || this.CurrentGuideTabName;
        n = ("NewSoundAreaView" === e ? r = 3 : "DisposableChallengeView" === e ? r = 2 : "PeriodicityChallengeView" === e && (r = 5), new Array);
        for ([i, o] of this.VVe)
        {
            var a = o[0];
            0 === a.Type && a.DungeonDetectionRecord.Conf.GuideId !== r || 1 === a.Type && a.SilentAreaDetectionRecord.Conf.GuideId !== r || ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(i)?.Shield || this.CheckTargetDungeonTypeCanShow(i) && n.push(i)
        }
        return t ? n.sort((e, t) => ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(e).SortNumber - ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(t).SortNumber) : n
    }
    GetIsTabViewHaveData(e)
    {
        let t = void 0;
        if ("NewSoundAreaView" === e ? t = 3 : "DisposableChallengeView" === e ? t = 2 : "PeriodicityChallengeView" === e && (t = 5), !t) return !0;
        for (var [r, i] of this.VVe)
        {
            i = i[0];
            if (!(0 === i.Type && i.DungeonDetectionRecord.Conf.GuideId !== t || 1 === i.Type && i.SilentAreaDetectionRecord.Conf.GuideId !== t) && (!ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(r)?.Shield && this.CheckTargetDungeonTypeCanShow(r))) return !0
        }
        return !1
    }
    get DetectionSilentAreasDataList()
    {
        return this.jVe
    }
    InitAllDetectSilentAreasList()
    {
        var e = new Map;
        for (const o of this.AllSilentAreaDetectionRecord.values())
        {
            var t = e.get(o.Conf.Secondary);
            t ? t.push(o) : ((t = new Array).push(o), e.set(o.Conf.Secondary, t))
        }
        for (const n of e.values()) n.sort(AdventureGuideController_1.silentAreasSortFunc);
        for (const a of Array.from(e.keys()).sort((e, t) => t - e))
        {
            var r = e.get(a);
            if (0 !== r.length)
            {
                var i = r[0].Conf.DangerType;
                for (const s of r) this.jVe.push(
                {
                    IsShow: !1,
                    DangerType: i,
                    SilentAreaDetectionData: s,
                    SilentAreaTitleData: void 0
                })
            }
        }
    }
    UpdateDetectSilentAreas(e)
    {
        for (const t of this.jVe)
            if (t.SilentAreaDetectionData && t.SilentAreaDetectionData.Conf.Id === e.Conf.Id)
            {
                t.SilentAreaDetectionData = e;
                break
            }
    }
    GetShowSilentAreasList(e, t, r)
    {
        if (void 0 !== t)
        {
            var i = t;
            for (const n of this.jVe) this.XVe(e, n, i)
        }
        else if (void 0 !== r)
        {
            var o = this.GetSilentAreaDetectData(r);
            if (o)
                for (const a of this.jVe) this.XVe(e, a, o.Conf.Secondary)
        }
        else
            for (const s of this.jVe) this.XVe(e, s, void 0)
    }
    XVe(e, t, r)
    {
        e.push(t)
    }
    CheckShowDoubleRewardRedDot()
    {
        var e;
        return !!ActivityDoubleRewardController_1.ActivityDoubleRewardController.HasAnyDoubleRewardActivityShowing() && !!ActivityDoubleRewardController_1.ActivityDoubleRewardController.IsAnyActivityHasLeftUpCount() && (!(e = this.GetRedDotAdventureNewSoundAreaTabLastUpdateTime()) || e < TimeUtil_1.TimeUtil.GetCurrentCrossDayStamp())
    }
    CheckRedDotAdventureNewSoundAreaTab()
    {
        if (this.CheckShowDoubleRewardRedDot()) return !0;
        for (const e of this.GetAllCanShowDungeonTypeList("NewSoundAreaView", !1))
            if (this.CheckRedDotSecondary(e)) return !0;
        return !1
    }
    CheckRedDotChallengeTab()
    {
        for (const e of this.GetAllCanShowDungeonTypeList("DisposableChallengeView", !1))
            if (this.CheckRedDotSecondary(e)) return !0;
        return !1
    }
    CheckRedDotSecondary(e)
    {
        for (const t of this.GetDungeonRecordsForRedDot(e, void 0))
            if (this.CheckRedDotDetectionItemByRecord(t)) return !0;
        return !1
    }
    CheckRedDotDetectionItemByRecord(e)
    {
        var t = e.Conf;
        return !(!t || e.IsLock || this.DetectionRedDotCache?.Has(t.Id)) && (62 === t.Secondary || t.LockCon ? !this.IsDetectionFinished(e) : this.IsDetectionNewContentOpen(e))
    }
    CheckRedDotPeriodicityTab()
    {
        return !!ModelManager_1.ModelManager.AdventureGuideModel.GetPeriodicityRedDot(3, ModelManager_1.ModelManager.TowerModel.CurrentSeason) || !!ModelManager_1.ModelManager.AdventureGuideModel.GetPeriodicityRedDot(6, ModelManager_1.ModelManager.ShipTowerModel.CurSeason) || !(!ModelManager_1.ModelManager.AdventureGuideModel.GetPeriodicityRedDot(9, 0) && !ModelManager_1.ModelManager.AdventureGuideModel.GetPeriodicityRedDot(8, 0))
    }
    IsDetectionFinished(e)
    {
        var t = e.Conf.Secondary;
        return 61 === t ? ModelManager_1.ModelManager.LordGymModel.GetGymEntranceAllFinish(e.Conf.AdditionalId) : (6 === t || 62 === t) && (t = e.Conf.SubDungeonId, ModelManager_1.ModelManager.ExchangeRewardModel.IsFinishInstance(t))
    }
    RecordAllDetectionBySecondary(e)
    {
        for (const t of this.GetDungeonRecordsForRedDot(e, void 0)) this.CheckRedDotDetectionItemByRecord(t) && this.RecordDetection(t)
    }
    RecordDetection(e)
    {
        e = e.Conf.Id;
        this.DetectionRedDotCache && !this.DetectionRedDotCache.Has(e) && this.DetectionRedDotCache.Add(e)
    }
    CheckExtraRedDotSecondary(e)
    {
        for (const t of this.GetDungeonRecordsForRedDot(e, void 0))
            if (this.CheckExtraRedDotDetectionItemByRecord(t)) return !0;
        return !1
    }
    CheckExtraRedDotDetectionItemByRecord(e)
    {
        return !1
    }
    IsDetectionTypeAllowPreOpen(e)
    {
        return this.tql.has(e)
    }
    GetIsDetectionPreOpen(e, t, r)
    {
        if (!this.IsDetectionTypeAllowPreOpen(t)) return !1;
        var i = this.GetPreOpenDetectionConf(e, t, r);
        if (void 0 === i) return !1;
        let o = !1;
        for (const t of AdventureGuideController_1.AdventureGuideController.GetPlayerType())
            if (i.PlayTypeArray.includes(t))
            {
                o = !0;
                break
            } if (!o) return !1;
        e = i.ConditionGroup;
        let n = !0;
        0 < e && (n = !ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(e.toString(), void 0));
        var r = this.U4l.get(t)?.get(i.Id);
        let a = !1;
        return r && (e = MathUtils_1.MathUtils.LongToNumber(r.AE_); t = MathUtils_1.MathUtils.LongToNumber(r.PE_), e <= (r = TimeUtil_1.TimeUtil.GetServerTimeStamp())) && r <= t && (a = !0), n && a
    }
    GetIsDetectionPreOpenByData(e)
    {
        return this.GetIsDetectionPreOpen(e.Conf.Id, e.Type, e.Conf.PreOpenId)
    }
    GetIsDetectionPreOpenByRecord(e)
    {
        return this.GetIsDetectionPreOpen(e.Conf.Id, e instanceof AdventureDefine_1.DungeonDetectionRecord ? 0 : 1, e.Conf.PreOpenId)
    }
    GetIsDetectionPreOpenByPreOpenId(e)
    {
        e = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetPreOpenDetectionConfById(e);
        return void 0 !== e && this.GetIsDetectionPreOpen(e.DetectionId, e.SoundAreaType, e.Id)
    }
    GetIsDetectionPreOpenByDungeonType(e)
    {
        for (const t of this.VVe.get(e) ?? [])
            if (this.GetIsDetectionPreOpen(t.Conf.Id, t.Type, t.Conf.PreOpenId)) return !0;
        return !1
    }
    IsDetectionNewContentOpen(e)
    {
        var t;
        r = this.eql.get(e.Type)?.get(e.Conf.Id);
        let i = !1;
        return (i = r && (t = MathUtils_1.MathUtils.LongToNumber(r.xE_); r = MathUtils_1.MathUtils.LongToNumber(r.UE_), t <= (t = TimeUtil_1.TimeUtil.GetServerTimeStamp())) && t <= r ? !0 : i) && this.IsAdventrueItemNew(e.Conf.Id)
    }
    GetPreOpenDetectionConf(e, t, r)
    {
        var e = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetPreOpenDetectionConfList(e, t, r);
        i = this.U4l.get(t);
        let o = void 0;
        for (const n of e) i?.get(n.Id) && (!o || n.Id > o.Id) && (o = n);
        return o
    }
    GetSearchList(t, r)
    {
        var i = [];
        if (!(t.length <= 0))
        {
            let e = void 0;
            try
            {
                e = new RegExp(r, "i")
            }
            catch
            {
                return i
            }
            for (const o of t) o.IsLock || !o.Conf || (MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o.Conf.Name) ?? "").search(e) < 0 || i.push(o)
        }
        return i
    }
    UpdateNightMareMsg(e, t, r)
    {
        e = this.BDu(e, t);
        this.DDu.set(e, r)
    }
    BDu(e, t)
    {
        return MapUtil_1.MapUtil.GetGamePlayKey(e, t)
    }
    rGg(e)
    {
        return ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopInsByDungeonId(e)?.LevelPlayParam ?? 0
    }
    GetNightMarePreOpenTarget(e)
    {
        return [ModelManager_1.ModelManager.ActivityRegressModel.NightmarePhantomInstInfoMap.get(e) ?? 0;
this.rGg(e)]
    }
    GetNightMareTarget(e, t)
    {
        if (!e || !t) return [-1, -1];
        var r = ConfigManager_1.ConfigManager.AdventureModuleConfig?.GetLevelPlayNightMareConfig(t);
        if (!r) return [-1, -1];
        var i = [-1, -1];
        for (const n of r?.Vars ?? [])
        {
            var o = this.GetVar(e, t, n);
            i[0] < 0 ? i[0] = o ?? 0 : i[1] = o ?? r.DefaultValues.at(1) ?? 0
        }
        return i
    }
    GetVar(e, t, r)
    {
        var i = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(t);
        let o = void 0;
        if (void 0 === (o = i ? i.Tree?.GetTreeVarByKey(r) : o))
        {
            i = this.BDu(e, t);
            e = this.DDu.get(i);
            if (void 0 === e) return;
            o = e[r]
        }
        if (void 0 !== o)
        {
            let e = void 0;
            switch ((0, IVar_1.getVarTypeByIndex)(o.iTs))
            {
                case "Boolean":
                    e = o.rTs;
                    break;
                case "Float":
                    e = o.sTs;
                    break;
                case "Int":
                    e = MathUtils_1.MathUtils.LongToNumber(o.oTs);
                    break;
                case "String":
                    e = o.nTs;
                    break;
                default:
                    e = void 0
            }
            return e
        }
    }
    IsNightMareHaveConfig(e, t)
    {
        return void 0 !== ConfigManager_1.ConfigManager.AdventureModuleConfig?.GetLevelPlayNightMareConfig(t)
    }
    IsRoleTutorialNew(e)
    {
        return !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleTutorialNew) ?? new Map).get(e)
    }
    IsAdventrueItemNew(e)
    {
        return !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.AdventrueItemNew) ?? new Map).get(e)
    }
    SetRoleTutorialNew(e)
    {
        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleTutorialNew) ?? new Map;
        t.set(e, !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleTutorialNew, t)
    }
    SetAdventureItemNew(e)
    {
        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.AdventrueItemNew) ?? new Map;
        t.set(e, !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.AdventrueItemNew, t)
    }
    IsTowerType(e)
    {
        return 3 === e || 1 === e || 2 === e || 4 === e
    }
    IsShipTowerType(e)
    {
        return 6 === e || 5 === e
    }
    IsWeeklyRogueType(e)
    {
        return 7 === e
    }
    IsWheelTowerType(e)
    {
        return 8 === e || 9 === e
    }
    GetShipTowerStateListByType(e)
    {
        var t = [];
        r = ModelManager_1.ModelManager.ShipTowerModel.GetZeroSeasonInstConfig();
        if (5 === e)
            for (const o of r) t.push(o.Id);
        else
        {
            if (6 !== e) return [];
            var i = ModelManager_1.ModelManager.ShipTowerModel.TowerStageDataList;
            for (let e = r.length; e < i.length; e++) t.push(i[e].Id)
        }
        return t
    }
    GetPeriodicityRedDot(e, t)
    {
        return this.IsTowerType(e) ? !!this.CheckTargetDungeonTypeCanShow(5) && ModelManager_1.ModelManager.TowerModel.GetLoopTowerIsClickSeason() < t : this.IsShipTowerType(e) ? !!this.CheckTargetDungeonTypeCanShow(28) && ((ActivityControllerHolder_1.ActivityControllerHolder.ActivityShipTowerController?.Data)?.HasNewCycle() ?? !1) : !!this.IsWheelTowerType(e) && !!this.CheckTargetDungeonTypeCanShow(30) && ModelManager_1.ModelManager.WheelTowerModel.ActivityData.CheckFirstOpenPage()
    }
    SetPeriodicityRedDot(e, t)
    {
        this.IsTowerType(e) && ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_AdventrueTower).Set(t);
        this.IsShipTowerType(e) && ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_AdventrueShipTowerSeason).Set(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotAdventurePeriodicityTabUpdate)
    }
    GetRecordById(e)
    {
        return this.AllDungeonDetectionRecord.get(e) ?? this.AllSilentAreaDetectionRecord.get(e)
    }
    GetRedDotAdventureNewSoundAreaTabLastUpdateTime()
    {
        return ServerStorageUtil_1.ServerStorageUtil.OverrideLocalNumberToServerLong(LocalStorageDefine_1.ELocalStoragePlayerKey.RedDotAdventureNewSoundAreaTabLastUpdateTime, Protocol_1.Aki.Protocol.Wjg.Proto_RedDotAdventureNewSoundAreaTabLastUpdateTime), ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RedDotAdventureNewSoundAreaTabLastUpdateTime).Get()
    }
    SetRedDotAdventureNewSoundAreaTabLastUpdateTime(e)
    {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RedDotAdventureNewSoundAreaTabLastUpdateTime).Set(e)
    }
    cbC(e)
    {
        let t = 0;
        r = 0;
        switch (e)
        {
            case 9:
                t = ModelManager_1.ModelManager.TowerModel.CurrentSeason;
                r = TowerModel_1.TOWER_LOOP_ACTIVITY_ID;
                break;
            case 27:
                t = ModelManager_1.ModelManager.ShipTowerModel.CurSeason;
                var i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityShipTowerController?.Data;
                if (!i) return;
                r = i.Id;
                break;
            default:
                return
        }
        if (!(t <= 0)) return {
            ActivityId: r,
            Round: t
        }
    }
    dbC(e, t)
    {
        switch (e)
        {
            case 9:
                return ModelManager_1.ModelManager.TowerModel.GetRewardIdsByDifficulties(TowerData_1.VARIATION_RISK_DIFFICULTY, t);
            case 27:
                return ModelManager_1.ModelManager.ShipTowerModel.GetRewardIdsByDifficulties(t);
            default:
                return
        }
    }
    YPC(e)
    {
        switch (e)
        {
            case 9:
                var t = ModelManager_1.ModelManager.TowerModel.GetDifficultyReward(TowerData_1.VARIATION_RISK_DIFFICULTY);
                return t ? t.map(e => e.RewardId) : void 0;
            case 27:
            {
                t = ModelManager_1.ModelManager.ShipTowerModel.GetAreaList();
                const r = [];
                return t.forEach(e =>
                {
                    e.RewardList.forEach(e =>
                    {
                        r.push(e.Id)
                    })
                }), 0 < r.length ? r : void 0
            }
            default:
                return
        }
    }
    mbC(e)
    {
        switch (e)
        {
            case 9:
                return !0;
            case 27:
                return ModelManager_1.ModelManager.ShipTowerModel.IsOpenedViewByWorld;
            default:
                return !1
        }
    }
    zPC(e, t)
    {
        var r = t - PERIODIC_ACTIVITY_CLEAR_ROUND_COUNT;
        if (!(r <= 0))
        {
            var i = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_PeriodicActivityRedLogReport);
            t = generatePeriodicActivityRedLogKey(e, r, 1, 0);
            t = (i.Remove(t), generatePeriodicActivityRedLogKey(e, r, 2, 0));
            t = (i.Remove(t); this.YPC(e));
            if (t)
                for (const n of t)
                {
                    var o = generatePeriodicActivityRedLogKey(e, r, 3, n);
                    o = (i.Remove(o), generatePeriodicActivityRedLogKey(e, r, 4, n));
                    i.Remove(o)
                }
        }
    }
    ReportPeriodicActivityRedAppear(e)
    {
        var t, r;
        i = this.cbC(e);
        i && (r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_PeriodicActivityRedLogReport); t = generatePeriodicActivityRedLogKey(e, i.Round, 1), r.Has(t) || (r.Add(t); this.zPC(e, i.Round), (r = new LogReportDefine_1.PeriodicActivityRedAppearReport).i_activity_id = i.ActivityId; r.i_round = i.Round, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(r)))
    }
    ReportPeriodicActivityRedClear(e, t)
    {
        var r, i, o;
        n = this.cbC(e);
        n && (r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_PeriodicActivityRedLogReport); o = generatePeriodicActivityRedLogKey(e, n.Round, 1); i = generatePeriodicActivityRedLogKey(e, n.Round, 2), r.Has(o)) && !r.Has(i) && (r.Add(i), (o = new LogReportDefine_1.PeriodicActivityRedClearReport).i_activity_id = n.ActivityId; o.i_round = n.Round; o.i_result = t ? 2 : 1; o.i_way = this.mbC(e) ? 2 : 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o))
    }
    ReportPeriodicActivityRewardAppear(e)
    {
        var t = this.cbC(e);
        if (t)
        {
            var r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_PeriodicActivityRedLogReport);
            i = this.dbC(e, !0);
            if (i)
                for (const n of i)
                {
                    var o = generatePeriodicActivityRedLogKey(e, t.Round, 3, n);
                    r.Has(o) || (r.Add(o), (o = new LogReportDefine_1.PeriodicActivityRewardAppearReport).i_activity_id = t.ActivityId; o.i_round = t.Round; o.i_step_id = n, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o))
                }
        }
    }
    ReportPeriodicActivityRewardClear(e)
    {
        var t = this.cbC(e);
        if (t)
        {
            var r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_PeriodicActivityRedLogReport);
            i = this.dbC(e, !1);
            if (i)
                for (const a of i)
                {
                    var o = generatePeriodicActivityRedLogKey(e, t.Round, 3, a);
                    n = generatePeriodicActivityRedLogKey(e, t.Round, 4, a);
                    r.Has(o) && !r.Has(n) && (r.Add(n), (o = new LogReportDefine_1.PeriodicActivityRewardClearReport).i_activity_id = t.ActivityId; o.i_round = t.Round; o.i_step_id = a; o.i_way = this.mbC(e) ? 2 : 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o))
                }
        }
    }
}
exports.AdventureGuideModel = AdventureGuideModel;
//# sourceMappingURL=AdventureGuideModel.js.map
