"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InstanceDungeonModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
PrewarFormationData_1 = require("./Define/PrewarFormationData");
InstanceDungeonInfo_1 = require("./InstanceDungeonInfo");
Info_1 = require("../../../Core/Common/Info");
MATCHINGTEAMSIZE = 3;
class InstanceDungeonModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.NUe = 0;
        this.FUc = !1;
        this.R1i = void 0;
        this.U1i = new Map;
        this.A1i = new Array;
        this.P1i = new Map;
        this.x1i = void 0;
        this.w1i = new Map;
        this.InstanceFinishSuccess = 0;
        this.InstanceRewardHaveTake = !1;
        this.B1i = void 0;
        this.b1i = void 0;
        this.q1i = void 0;
        this.CurrentInstanceIsFinish = !1;
        this.HidePowerLackConfirmBox = !1;
        this.InstanceEnterContentText = new Protocol_1.Aki.Protocol.$ah;
        this.TrialRoleDungeonWhiteList = [];
        this.TR1 = new Set
    }
    OnLeaveLevel()
    {
        return this.B1i?.SetTrack(!1);
        this.InstanceFinishSuccess = 0;
        this.InstanceRewardHaveTake = !1;
        this.ClearInstanceDungeonInfo(), !0
    }
    GetInstanceId()
    {
        return this.NUe
    }
    SetInstanceId(e)
    {
        this.NUe = e
    }
    get InstanceContinue()
    {
        return this.FUc
    }
    set InstanceContinue(e)
    {
        this.FUc = e
    }
    SetMatchTeamInfo(e)
    {
        this.R1i = e
    }
    GetMatchTeamInfo()
    {
        return this.R1i
    }
    SetMatchTeamHost(e)
    {
        this.R1i.qVn = e
    }
    SetMatchTeamState(e)
    {
        this.R1i.P9n = e
    }
    GetMatchTeamName(e)
    {
        for (const t of this.R1i.TRs)
            if (t.W5n === e) return t.JMs;
        Log_1.Log.CheckError() && Log_1.Log.Error("InstanceDungeon", 5, "获取匹配副本队伍队员信息失败", ["队员Id", e])
    }
    GetMatchTeamOnlineId(e)
    {
        for (const t of this.R1i.TRs)
            if (t.W5n === e) return Info_1.Info.IsPs5Platform() ? t.Qxa : t.oTC;
        Log_1.Log.CheckError() && Log_1.Log.Error("InstanceDungeon", 5, "获取匹配副本队伍队员信息失败", ["队员Id", e])
    }
    GetMatchTeamRoleCfgId(e)
    {
        var t = [];
        for (const r of this.R1i.TRs)
            if (r.W5n === e)
                for (const a of r.J6n) t.push(a.Q6n);
        return t
    }
    IsMatchTeamHost()
    {
        return ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === this.R1i?.qVn
    }
    IsTeamNotFull()
    {
        return this.G1i() < MATCHINGTEAMSIZE
    }
    GetNeedMatchSize()
    {
        return MATCHINGTEAMSIZE - this.G1i()
    }
    G1i()
    {
        var e = this.R1i.TRs;
        if (!ModelManager_1.ModelManager.GameModeModel.IsMulti) return e.length;
        var t = ModelManager_1.ModelManager.OnlineModel.GetAllWorldTeamPlayer();
        let r = e.length + t.length;
        for (const a of t)
            for (const n of e) a === n.W5n && r--;
        return r
    }
    IsAllPlayerInMatchTeam()
    {
        if (!ModelManager_1.ModelManager.GameModeModel.IsMulti) return !0;
        var e = [];
        for (const r of this.R1i.TRs) e.push(r.W5n);
        let t = !0;
        for (const a of ModelManager_1.ModelManager.OnlineModel.GetAllWorldTeamPlayer()) e.includes(a) || (t = !1);
        return t
    }
    InitMatchingTeamConfirmReadyState(e)
    {
        for (const t of e)
        {
            this.U1i.set(t.W5n, t.ybs);
            this.P1i.set(t.W5n, t.D9n);
            for (const r of this.A1i) r.GetPlayerId() === t.W5n && r.SetIsReady(t.D9n)
        }
    }
    SetMatchingPlayerConfirmState(e, t)
    {
        this.U1i.set(e, t)
    }
    GetMatchingPlayerConfirmStateByPlayerId(e)
    {
        return this.U1i.get(e)
    }
    GetMatchingTeamReady()
    {
        return this.R1i.P9n === Protocol_1.Aki.Protocol.B5s.Proto_ReadyConfirm
    }
    GetPlayerUiState(e)
    {
        for (const t of this.R1i.TRs)
            if (t.W5n === e) return t.w9n;
        return Protocol_1.Aki.Protocol.G5s.Proto_Wait
    }
    SetPlayerUiState(e, t)
    {
        for (const r of this.R1i.TRs) r.W5n === e && (r.w9n = t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshPlayerUiState, e)
    }
    SetPrewarPlayerReadyState(e, t)
    {
        this.P1i.set(e, t);
        for (const r of this.A1i) r.GetPlayerId() === e && r.SetIsReady(t)
    }
    RemovePrewarPlayerReadyState(e)
    {
        this.P1i.delete(e)
    }
    ClearPrewarPlayerReadyState()
    {
        this.P1i.clear()
    }
    RemoveMatchingTeamConfirmState(e)
    {
        this.U1i.delete(e)
    }
    ClearMatchingTeamConfirmState()
    {
        this.U1i.clear()
    }
    GetPrewarPlayerReadyState(e)
    {
        e = this.P1i.get(e);
        return e || !1
    }
    Kzs(e, t)
    {
        e.SetLevel(t.Ebs);
        e.SetConfigId(t.Q6n);
        e.SetSkinId(t.eI_);
        e.SetMultiSkillBranchId(t.ajC)
    }
    SetPrewarFormationDataList()
    {
        this.ClearPrewarData();
        var e = this.GetMatchTeamInfo();
        if (e)
        {
            for (const r of e.TRs)
                for (const a of r.J6n)
                {
                    var t = new PrewarFormationData_1.PrewarFormationData;
                    t.SetPlayerId(r.W5n);
                    t.SetIsReady(this.GetPrewarPlayerReadyState(r.W5n));
                    t.SetLife(1);
                    t.SetMaxLife(1);
                    this.Kzs(t, a);
                    this.A1i.push(t)
                }
            this.N1i()
        }
    }
    AddPrewarFormationDataByPlayerInfo(e; t = !0)
    {
        t && this.R1i.TRs.push(e);
        for (const a of e.J6n)
        {
            var r = new PrewarFormationData_1.PrewarFormationData;
            r.SetPlayerId(e.W5n);
            r.SetIsReady(this.GetPrewarPlayerReadyState(e.W5n));
            r.SetLife(1);
            r.SetMaxLife(1);
            this.Kzs(r, a);
            this.A1i.push(r)
        }
        this.N1i()
    }
    N1i()
    {
        var e = this.GetMatchTeamInfo().qVn;
        let t = 1;
        r = 1;
        for (const a of this.A1i) a.GetPlayerId() === e && (a.SetIndex(t++); a.SetOnlineNumber(r));
        r++;
        for (const n of this.A1i) n.GetPlayerId() !== e && (n.SetIndex(t++); n.SetOnlineNumber(r++));
        this.A1i.sort((e, t) => e.GetIndex() - t.GetIndex())
    }
    SetMatchTeamInfoPlayerRole(e, t)
    {
        for (const n of this.R1i.TRs)
        {
            var r, a;
            n.W5n === e && (r = n.J6n.length; a = t.length; n.J6n = t; r === a && this.O1i(n), r < a && (this.k1i(e); this.AddPrewarFormationDataByPlayerInfo(n, !1)), a < r) && this.F1i(n)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PrewarFormationChanged)
    }
    GetPrewarFormationDataList()
    {
        return this.A1i
    }
    RemovePrewarFormationDataByPlayer(t)
    {
        let r = !1;
        for (let e = this.A1i.length - 1; 0 <= e;
            --e) this.A1i[e].GetPlayerId() === t && (r = !0; this.A1i.splice(e, 1); this.RemovePrewarPlayerReadyState(t); this.RemoveMatchingTeamConfirmState(t));
        for (let e = this.R1i.TRs.length - 1; 0 <= e;
            --e)
        {
            var a = this.R1i.TRs[e];
            a && a.W5n === t && (r = !0; this.R1i.TRs.splice(e, 1))
        }
        return this.N1i(), r
    }
    O1i(t)
    {
        var r = this.A1i.length;
        let a = 0;
        for (let e = 0; e < r; e++)
        {
            var n;
            o = this.A1i[e];
            t.W5n === o.GetPlayerId() && (n = t.J6n[a++]; this.Kzs(o, n))
        }
    }
    F1i(e)
    {
        var r = e.W5n;
        a = e.J6n;
        for (let t = this.A1i.length - 1; 0 <= t;
            --t)
        {
            var n = this.A1i[t];
            if (n.GetPlayerId() === r)
            {
                let e = !1;
                for (const o of a)
                    if (o.Q6n === n.GetConfigId())
                    {
                        e = !0;
                        break
                    } e || this.A1i.splice(t, 1)
            }
        }
        this.N1i()
    }
    k1i(t)
    {
        for (let e = this.A1i.length - 1; 0 <= e;
            --e) this.A1i[e].GetPlayerId() === t && this.A1i.splice(e, 1)
    }
    IsInPrewarFormation(e)
    {
        for (const t of this.A1i)
            if (t.GetPlayerId() === e) return !0;
        return !1
    }
    ClearPrewarData()
    {
        this.A1i.length = 0
    }
    MatchingPlayerCount()
    {
        return this.U1i.size
    }
    get FormationAverageRoleLevel()
    {
        let e = 0;
        var t = ModelManager_1.ModelManager.BattleTeamModel.GetAllSlots();
        if (!t) return 0;
        let r = 0;
        for (const a of t) a.RoleData && (e += a.RoleData?.Level ?? 0, r++);
        return r ? e /= r : 0
    }
    CheckPrewarFormationAverageLowLevel(e)
    {
        var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e).FightFormationId;
        if (t)
        {
            t = ConfigManager_1.ConfigManager.FormationConfig.GetFightFormationConfig(t);
            if (0 < t.AutoRole.length && 0 < t.TrialRole.length) return !1
        }
        var t = this.FormationAverageRoleLevel,
            [r, a] = ModelManager_1.ModelManager.ActivityModel.CheckActivityLevelBelongToType(e);
        return r ? t < ModelManager_1.ModelManager.ActivityModel.GetActivityLevelRecommendLevel(e, ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel, a) : t < ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetRecommendLevel(e, ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel)
    }
    GetInstanceBeInviteDataList()
    {
        return this.x1i
    }
    AddInstanceBeInviteData(e)
    {
        e && (this.x1i ? this.RemoveInstanceBeInviteData(e.GetPlayerId()) : this.x1i = new Array; this.x1i.push(e))
    }
    RemoveInstanceBeInviteData(t)
    {
        for (let e = 0; e < this.x1i.length; e++)
            if (this.x1i[e].GetPlayerId() === t) return this.x1i.splice(e, 1), !0;
        return !1
    }
    GetInvitePlayerCd(e)
    {
        e = this.w1i.get(e);
        return e || 0
    }
    SetInvitePlayerCd(e, t)
    {
        this.w1i.set(e, t)
    }
    CreateInstanceInfo(e)
    {
        return this.B1i = new InstanceDungeonInfo_1.InstanceDungeonInfo(e);
        this.B1i.InitConfig();
        this.B1i
    }
    ClearInstanceDungeonInfo()
    {
        var e;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InstanceDungeon", 28, "尝试清除副本行为树");
        this.B1i && (e = this.B1i; this.B1i = void 0, e.Destroy())
    }
    GetInstanceDungeonInfo()
    {
        return this.B1i
    }
    ResetData()
    {
        this.ClearPrewarData();
        this.ClearPrewarPlayerReadyState();
        this.ClearMatchingTeamConfirmState();
        this.R1i = void 0
    }
    get LastEnterRoleList()
    {
        return this.b1i
    }
    set LastEnterRoleList(e)
    {
        this.b1i = e
    }
    SetInstanceDungeonName(e)
    {
        this.q1i = e
    }
    GetInstanceDungeonName()
    {
        return this.q1i
    }
    ConstructCurrentDungeonAreaName()
    {
        this.q1i = void 0, ModelManager_1.ModelManager.TowerModel.CheckInTower() && this.SetInstanceDungeonName(ModelManager_1.ModelManager.TowerModel.GetCurrentFloorName())
    }
    ClearInstanceEnterContentText()
    {
        this.InstanceEnterContentText = new Protocol_1.Aki.Protocol.$ah
    }
    ParseExitDungeonConfirmData(e)
    {
        e = e.ExitDungeonConfirmId;
        return {
            ParseRuleType: 0 < e.length ? e[0] : 0,
            UnfinishedBoxId: 1 < e.length ? e[1] : void 0,
            FinishBoxId: 2 < e.length ? e[2] : void 0,
            UnfinishedTelBoxId: 3 < e.length ? e[3] : void 0,
            FinishTelBoxId: 4 < e.length ? e[4] : void 0
        }
    }
    GetCurrentDungeonExitConfirmData()
    {
        var e = this.ParseExitDungeonConfirmData(ModelManager_1.ModelManager.GameModeModel.InstanceDungeon);
        t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id;
        r = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.InstSubType;
        return 0 !== e.ParseRuleType || 1 !== r && 2 !== r && 16 !== r || (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.IsDungeonSupportArchive(t) ? (e.UnfinishedBoxId || (e.UnfinishedBoxId = 284), e.UnfinishedTelBoxId || (e.UnfinishedTelBoxId = 284)) : (e.UnfinishedBoxId || (e.UnfinishedBoxId = 285), e.UnfinishedTelBoxId || (e.UnfinishedTelBoxId = 285)), e.FinishBoxId || (e.FinishBoxId = 290), e.FinishTelBoxId) || (e.FinishTelBoxId = 290), e
    }
    GetCurrentDungeonExitConfirmId()
    {
        var e = this.GetCurrentDungeonExitConfirmData();
        return ModelManager_1.ModelManager.InstanceDungeonModel.InstanceFinishSuccess ? e.FinishBoxId : e.UnfinishedBoxId
    }
    GetCurrentDungeonTelExitConfirmId()
    {
        var e = this.GetCurrentDungeonExitConfirmData();
        return ModelManager_1.ModelManager.InstanceDungeonModel.InstanceFinishSuccess ? e.FinishTelBoxId : e.UnfinishedTelBoxId
    }
    ClearInstanceIdsWithSaveData()
    {
        this.TR1.clear()
    }
    AddInstanceIdsWithSaveData(...e)
    {
        for (const t of e) this.TR1.add(t)
    }
    GetIfInstanceHasSaveData(e)
    {
        return ModelManager_1.ModelManager.RecallQuestModel.IsInRecallInstance() ? ModelManager_1.ModelManager.RecallQuestModel.GetIfInstanceHasSaveData(e) : this.TR1.has(e)
    }
}
exports.InstanceDungeonModel = InstanceDungeonModel;
//# sourceMappingURL=InstanceDungeonModel.js.map
