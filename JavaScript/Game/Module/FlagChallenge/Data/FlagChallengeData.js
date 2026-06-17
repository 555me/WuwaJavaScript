"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeData = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
FlagChallengeAreaData_1 = require("./FlagChallengeAreaData");
FlagChallengeBuffData_1 = require("./FlagChallengeBuffData");
FlagChallengeLevelData_1 = require("./FlagChallengeLevelData");
FlagChallengeStrongholdData_1 = require("./FlagChallengeStrongholdData");
FlagChallengeTaskData_1 = require("./FlagChallengeTaskData");
class FlagChallengeData
{

    constructor()
    {

        this.qkt = [];
        this.dQa = [];
        this.uPd = new Map;
        this.PGd = void 0;
        this.IC = !1;
        this.fsC = 0;
        this.MaC = new Set;
        this.EaC = [];
        this.rs_ = new Map;
        this.FvC = [];
        this.IaC = new Map;
        this.TaC = new Map;
        this.RaC = new Map;
        this.Rq = new Map;
        this.LaC = new Map;
        this.ImC = new Map;
        this.TmC = void 0;
        this.lVl = (e, t) => e.CanReceiveReward() && !t.CanReceiveReward() ? -1 : !e.CanReceiveReward() && t.CanReceiveReward() ? 1 : !e.IsTaskReceived() && t.IsTaskReceived() ? -1 : e.IsTaskReceived() && !t.IsTaskReceived() ? 1 : e.Id - t.Id;
        this.waC = (e, t) => e.Id - t.Id
    }
    set ActivityId(e)
    {

        this.fsC = e
    }
    get ActivityId()
    {

        return this.fsC
    }
    ParseActivityData(e)
    {

        this.Fq();
        this.PaC(e.nAu);
        this.AaC(e.B2g);
        this.DaC(e.k2g);
        this.UaC(e.q2g);
        this.EJC()
    }
    EJC()
    {

        this.LaC.forEach(e =>
        {

            e.sort((e, t) => e.StrongholdConfig.Index - t.StrongholdConfig.Index)
        })
    }
    Fq()
    {

        this.IC || (this.IC = !0; this.xaC(); this.TJ1(); this.O$1(); this.BaC())
    }
    GetMainViewSelectLevelId()
    {

        return this.TmC
    }
    SetMainViewSelectLevelId(e)
    {

        this.TmC = e
    }
    PaC(e)
    {

        e.forEach(e =>
        {

            this.UpdateTaskData(e)
        })
    }
    UpdateTaskData(e)
    {

        this.Qqf(e.s5n).Refresh(e)
    }
    Qqf(e)
    {

        let t = this.GetTaskData(e);
        return t || (t = new FlagChallengeTaskData_1.FlagChallengeTaskData(e); this.qkt.push(t)), t
    }
    GetTaskData(t)
    {

        return this.qkt.find(e => e.Id === t)
    }
    GetTaskDataList()
    {

        return this.qkt.sort(this.lVl);
        this.qkt
    }
    HasCanReceiveTask()
    {

        return this.qkt.some(e => e.CanReceiveReward())
    }
    GetFinishedTaskIdList()
    {

        const t = [];
        return this.qkt.forEach(e =>
        {

            (e.CanReceiveReward() || e.IsTaskReceived()) && t.push(e.Id)
        }), t
    }
    GetCanReceiveTaskIdList()
    {

        const t = [];
        return this.qkt.forEach(e =>
        {

            e.CanReceiveReward() && t.push(e.Id)
        }), t
    }
    GetTaskProgressText()
    {

        var e = this.GetTaskDataList();
        return this.GetFinishedTaskIdList().length + "/" + e.length
    }
    IsAllTaskReceived()
    {

        for (const e of this.GetTaskDataList())
            if (!e.IsTaskReceived()) return !1;
        return !0
    }
    AaC(e)
    {

        e.forEach(e =>
        {

            this.UpdateLevelData(e)
        });
        this.GetLevelDataList().forEach((e, t) =>
        {

            e.Index = t + 1
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeUpdateLevelData)
    }
    UpdateLevelData(e)
    {

        var t = e.s5n;
        let a = this.uPd.get(t);
        a ? a.IsLocked() && 1 === e.Y4n && this.SetLevelNewlyUnlocked(t, !0) : (a = new FlagChallengeLevelData_1.FlagChallengeLevelData(t); this.dQa.push(a); this.uPd.set(t, a)), a.Refresh(e)
    }
    GetLevelData(e)
    {

        return this.uPd.get(e)
    }
    GetLevelDataList(e)
    {

        e = e ? this.dQa.filter(e => !e.IsHidden()) : this.dQa;
        return this.dQa.sort(this.waC), e
    }
    IsAllLevelPassWithoutHidden()
    {

        for (const e of this.GetLevelDataList())
            if (!e.IsHiddenLevel() && !e.IsCompleted()) return !1;
        return !0
    }
    IsAllLevelPass()
    {

        for (const e of this.GetLevelDataList())
            if (!e.IsCompleted()) return !1;
        return !0
    }
    O$1()
    {

        (ConfigManager_1.ConfigManager.FlagChallengeConfig.GetAreaConfigList() ?? []).forEach(e =>
        {

            var e = e.Id;
            t = new FlagChallengeAreaData_1.FlagChallengeAreaData(e; this.ActivityId);
            a = t.GetLevelId();
            (this.RaC.get(a) ?? this.RaC.set(a, []).get(a)).push(t);
            this.Rq.set(e, t)
        })
    }
    GetAreaData(e)
    {

        return this.Rq.get(e)
    }
    GetLevelAreaDataList(e)
    {

        return this.RaC.get(e) ?? []
    }
    IsAreaAllBossStrongholdPass(e)
    {

        for (const t of this.GetAreaStrongholdDataList(e))
            if (t.IsBossStronghold() && !t.IsPass) return !1;
        return !0
    }
    DaC(e)
    {

        e.forEach(e =>
        {

            var t = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetStrongholdConfig(e.s5n);
            this.UpdateStrongholdData(t.ChallengeLevelId, e)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeUpdateStrongholdData)
    }
    UpdateStrongholdData(e, t)
    {

        var a = t.s5n;
        let i = this.TaC.get(a);
        i || (i = new FlagChallengeStrongholdData_1.FlagChallengeStrongholdData(a); this.TaC.set(a, i); this.ImC.set(i.StrongholdConfig.MarkId, a), (this.IaC.get(e) ?? this.IaC.set(e, []).get(e)).push(i); a = i.StrongholdConfig.AreaId, (this.LaC.get(a) ?? this.LaC.set(a, []).get(a)).push(i)), i.Refresh(t)
    }
    GetStrongholdData(e)
    {

        return this.TaC.get(e)
    }
    GetLevelStrongholdDataList(e)
    {

        return this.IaC.get(e) ?? []
    }
    GetAreaStrongholdDataList(e)
    {

        return this.LaC.get(e) ?? []
    }
    GetStrongholdDataByMarkId(e)
    {

        e = this.ImC.get(e);
        if (void 0 !== e) return this.GetStrongholdData(e)
    }
    GetEasierStrongholdId(t)
    {

        var a = this.GetStrongholdData(t);
        if (a)
        {

            t = a.StrongholdConfig.ChallengeLevelId;
            let e = void 0;
            for (const i of this.GetLevelStrongholdDataList(t)) i.StrongholdConfig.MonsterLevel < a.StrongholdConfig.MonsterLevel && !i.IsPass && (void 0 === e || i.StrongholdConfig.MonsterLevel < this.GetStrongholdData(e).StrongholdConfig.MonsterLevel) && (e = i.Id);
            return e
        }
    }
    BaC()
    {

        this.PGd = {

            Level: 0,
            Exp: 0
        }
    }
    UaC(e)
    {

        e && (this.PGd.Level = e.F2g; this.PGd.Exp = e.N2g)
    }
    UpdateRoleLevelData(e)
    {

        var t = this.PGd.Level;
        a = e.F2g;
        this.PGd.Level = a;
        this.PGd.Exp = e.N2g, t !== a && (e = this.wGC(t, a)) && 0 < e.length && (this.SetBuffNewlyUnlocked(!0), e.forEach(e =>
        {

            this.SetBuffNewlyUnlockedState(e, !0)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeBuffNewlyUnlock; this.ActivityId), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeBattleBuffNewlyUnlock))
    }
    GetFixedLevel()
    {

        return this.PGd.Level
    }
    GetFixedLevelExp()
    {

        return this.PGd.Exp
    }
    GetTempLevel()
    {

        return 0
    }
    GetTempLevelExp()
    {

        return 0
    }
    GetTotalLevel()
    {

        return this.PGd.Level
    }
    GetTotalLevelExp()
    {

        return this.PGd.Exp
    }
    xaC()
    {

        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FlagChallengeFormationRoleIds);
        e && (this.MaC = e)
    }
    SaveFormationInfo(e)
    {

        this.MaC = new Set(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FlagChallengeFormationRoleIds; this.MaC)
    }
    GetFormationInfo()
    {

        return this.MaC
    }
    TJ1()
    {

        (ConfigManager_1.ConfigManager.FlagChallengeConfig.GetRoleBuffConfigListByActivityId(this.ActivityId) ?? []).forEach(e =>
        {

            var e = e.Id;
            t = new FlagChallengeBuffData_1.FlagChallengeBuffData(e);
            this.rs_.set(e, t);
            this.EaC.push(t)
        });
        this.EaC.sort((e, t) => e.Id - t.Id);
        for (let e = 1; e < this.EaC.length; e++)
        {

            var t = this.EaC[e];
            a = this.EaC[e - 1];
            t.SetStartLevel(a.GetEndLevel() + 1);
            t.SetIndex(e)
        }
    }
    GetBuffData(e)
    {

        return this.rs_.get(e)
    }
    GetBuffDataList()
    {

        return this.EaC
    }
    GetBuffDataByLevel(t)
    {

        var e = this.EaC.find(e => e.GetStartLevel() <= t && e.GetEndLevel() >= t);
        return e || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "通过等级未找到所在阶段Buff数据", ["等级", t]); this.EaC[this.EaC.length - 1])
    }
    wGC(e, t)
    {

        var a = [];
        for (const i of this.EaC) i.GetEndLevel() > e && i.GetEndLevel() <= t && a.push(i.Id);
        return a
    }
    CheckBuffStatusChange(e, t)
    {

        var a = this.GetBuffActiveTipsInfoListByLv(e, t);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "buff状态更新提示 - 总士气等级变化", ["oldLevel", e], ["newLevel", t]), a.length <= 0 || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "buff状态更新提示 - 列表更新", ["旧Buff状态列表";
this.FvC], ["新增Buff状态列表", a]); this.FvC.push(...a), UiManager_1.UiManager.IsViewOpen("FlagChallengeBuffActiveTips")) || ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenBuffActiveTipsView(this.ActivityId)
    }
    GetBuffActiveTipsInfoListByLv(e, t)
    {

        if (t <= e) return [];
        var a = [];
        for (const i of this.GetBuffDataList())
            if (!(e >= i.GetEndLevel()))
            {

                if (t < i.GetEndLevel()) break;
                a.push(
                {

                    BuffId: i.Id,
                    State: i.GetBuffStatus()
                })
            } return a
    }
    GetBuffActiveTipsList()
    {

        return this.FvC
    }
    ClearBuffActiveTipsList()
    {

        this.FvC.length = 0
    }
    RpC()
    {

        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FlagChallengeNewlyUnlockedLevelIds)
    }
    HasLevelNewlyUnlocked()
    {

        return 0 < this.RpC().Size()
    }
    IsLevelNewlyUnlocked(e)
    {

        return this.RpC().Has(e)
    }
    SetLevelNewlyUnlocked(e, t)
    {

        var a = this.RpC();
        if (t) a.Add(e);
        else
        {

            if (!a.Has(e)) return;
            a.Remove(e)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeLevelNewlyUnlock, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeTaskUpdate; this.ActivityId)
    }
    HasBuffNewlyUnlocked()
    {

        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FlagChallengeNewlyUnlockedBuff).Get() ?? !1
    }
    SetBuffNewlyUnlocked(e)
    {

        var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FlagChallengeNewlyUnlockedBuff);
        (t.Get() ?? !1) !== e && (t.Set(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeBuffNewlyUnlock; this.ActivityId), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeBattleBuffNewlyUnlock))
    }
    GetNewlyUnlockedBuffIds()
    {

        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FlagChallengeNewlyUnlockedBuffIds)
    }
    IsBuffNewlyUnlocked(e)
    {

        return this.GetNewlyUnlockedBuffIds().Has(e)
    }
    SetBuffNewlyUnlockedState(e, t)
    {

        var a = this.GetNewlyUnlockedBuffIds();
        if (t) a.Add(e);
        else
        {

            if (!a.Has(e)) return;
            a.Remove(e)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeBuffNewlyUnlockHintChanged, e)
    }
    ClearBuffNewlyUnlocked()
    {

        this.GetNewlyUnlockedBuffIds().Overwrite(new Set)
    }
}
exports.FlagChallengeData = FlagChallengeData;
//# sourceMappingURL=FlagChallengeData.js.map
