"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleManager = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../GlobalData");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityGameplayEntitySystem_1 = require("../../../ActivityGamePlay/ActivityGameplayEntity/ActivityGameplayEntitySystem");
DamageUiManager_1 = require("../../../DamageUi/DamageUiManager");
DangoBrawlDamageReporter_1 = require("./DangoBrawlDamageReporter");
DangoBrawlDefine_1 = require("./DangoBrawlDefine");
DangoAttributeComponent_1 = require("./Entity/Component/DangoAttributeComponent");
DangoBrawlActorComponent_1 = require("./Entity/Component/DangoBrawlActorComponent");
DangoBrawlDataComponent_1 = require("./Entity/Component/DangoBrawlDataComponent");
DangoBrawlMontageComponent_1 = require("./Entity/Component/DangoBrawlMontageComponent");
DangoBrawlEntityDefine_1 = require("./Entity/DangoBrawlEntityDefine");
DangoBrawlFsm_1 = require("./FSM/DangoBrawlFsm");
DangoBrawlBattleReportPlayer_1 = require("./Playback/DangoBrawlBattleReportPlayer");
DangoBrawlFightingClock_1 = require("./Playback/DangoBrawlFightingClock");
class DangoBrawlBattleManager
{
    constructor()
    {
        this.usu = 0;
        this.SelfId = 0;
        this.OpponentId = 0;
        this.ChallengeId = 0;
        this.Coin = 0;
        this.LoseCount = 0;
        this.WinCount = 0;
        this.IsRestoreFight = !1;
        this.NeedTrashTalk = !1;
        this.BattleReport = [];
        this.CurrentBattleProgress = 0;
        this.IsWin = void 0;
        this.ReportEnd = void 0;
        this.FinalWin = !1;
        this.IsForceEnterFinalState = !1;
        this.IsLeavingBattle = !1;
        this.HasEnteredAdditionRound = !1;
        this.LastRoundSwitch = void 0;
        this.SelfEntity = void 0;
        this.OpponentEntity = void 0;
        this.$LS = void 0;
        this.FightingClock = void 0;
        this.BattleReportPlayer = void 0;
        this.Damage = void 0;
        this.DangoReady = !1;
        this.BattleFsm = void 0;
        this.WLS = new Map;
        this.KLS = new Map;
        this.QLS = new Map;
        this.DangoBrawlTimerSystem = new TimerSystem_1.TimerSystemInstance;
        this.TDe = void 0;
        this.myM = [];
        this.IsPause = !1;
        this.XLS = 0;
        this.J_ = t =>
        {
            this.IsPause || 0 < this.XLS || (this.cNv(t); this.dNv(t); this.DangoBrawlTimerSystem.Tick(t))
        }
    }
    SetIsLeavingBattle(t)
    {
        this.IsLeavingBattle = t
    }
    get Round()
    {
        return this.usu
    }
    set Round(t)
    {
        this.usu = t
    }
    Init()
    {
        this.BattleFsm = new DangoBrawlFsm_1.DangoBrawlFsm;
        this.BattleFsm.Init();
        this.Damage = new DangoBrawlDamageReporter_1.DangoBrawlDamageReporter;
        this.HasEnteredAdditionRound = !1
    }
    Destroy()
    {
        this.DestroyEntity(!0);
        this.DestroyEntity(!1);
        this.ClearTimerSystem();
        this.BattleFsm?.Clear();
        this.BattleFsm = void 0;
        this.DestroyBattleReportPlayer();
        this.Damage?.Reset();
        this.Damage = void 0, ModelManager_1.ModelManager.DangoBrawlModel.ResetPlayRate();
        this.IsForceEnterFinalState = !1;
        this.HasEnteredAdditionRound = !1
    }
    SetForceEnterFinalState(t)
    {
        this.IsForceEnterFinalState = t
    }
    SetHasEnteredAdditionRound(t)
    {
        this.HasEnteredAdditionRound = t
    }
    DestroyBattleReportPlayer()
    {
        void 0 !== this.BattleReportPlayer && (this.BattleReportPlayer.Destroy(); this.BattleReportPlayer = void 0)
    }
    OnBaseNotify(t)
    {
        var i = this.SelfId;
        e = this.OpponentId;
        a = t.Q6n;
        o = t.oz0;
        i = (this.SelfId = a; this.OpponentId = o; this.ChallengeId = t.e8n; this.Round = t.Zg1; this.Coin = t.az0; this.WinCount = t.sz0; this.LoseCount = t.nz0; this.IsRestoreFight = t.SZ0 === Protocol_1.Aki.Protocol.Tnv.Proto_FightRestore; this.NdM(t.sz0), i !== a);
        a = (i && this.CreateEntity(a, !0), e !== o);
        a && this.CreateEntity(o, !1);
        this.IsRestoreFight || (this.NeedTrashTalk = !0), (i || a) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlEntityCreate, i, a);
        this.BattleFsm?.ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.GameStart);
        this.UpdateFighterInfo(t.Nz0)
    }
    CreateEntity(t, i)
    {
        t = {
            DangoId: t,
            Identity: i ? DangoBrawlEntityDefine_1.EDangoBrawlSide.Self : DangoBrawlEntityDefine_1.EDangoBrawlSide.Opponent
        };
        this.DestroyEntity(i);
        this.$LS = void 0, i ? this.SelfEntity = ActivityGameplayEntitySystem_1.ActivityGameplayEntitySystem.CreateEntity(0, t) : this.OpponentEntity = ActivityGameplayEntitySystem_1.ActivityGameplayEntitySystem.CreateEntity(0, t)
    }
    GetEntity(t)
    {
        return t ? this.SelfEntity : this.OpponentEntity
    }
    ShowSceneDamageText(t, i, e, a, o)
    {
        var n;
        r = DamageUiManager_1.DamageUiManager.UeDamageUiManager;
        void 0 !== r && (!0 !== DamageUiManager_1.DamageUiManager.GetDamageViewData(t)?.DamageTextConfig?.UseForOptimization ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[ShowSceneDamageText] 飘字配置未注册进UE(缺 DamageText 行或未勾 UseForOptimization)，跳过", ["sceneDamageConfigId", t]) : (i = this.GetIsSelfByFighterUid(i), void 0 !== (n = this.GetEntity(i)?.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent)) && (n = n.GetActorWorldLocation(); e = new UE.DamageInfo(Math.abs(e), t, n, i, a, o, "", 0, !1, void 0), r.AddDamageInfo(e))))
    }
    ShowUiDamageText(t, i, e, a, o, n; r = void 0)
    {
        var s = DamageUiManager_1.DamageUiManager.UeDamageUiManager;
        void 0 !== s && void 0 !== i && (!0 !== DamageUiManager_1.DamageUiManager.GetDamageViewData(t)?.DamageTextConfig?.UseForOptimization ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[ShowUiDamageText] 飘字配置未注册进UE(缺 DamageText 行或未勾 UseForOptimization)，跳过", ["uiDamageConfigId", t]) : (i = DamageUiManager_1.DamageUiManager.ConvertUiItemToLguiPosition(i), r && (i.X += r.X, i.Y += r.Y); r = new UE.DamageInfo(Math.abs(a), t, void 0, e, o, n, "", 0, !0, i), s.AddDamageInfo(r)))
    }
    GetDangoId(t)
    {
        return t ? this.SelfId : this.OpponentId
    }
    ShowDamageDA(t, i, e, a)
    {
        t = this.GetIsSelfByFighterUid(t);
        this.YLS(i, t, a);
        this.YLS(e, !t, a)
    }
    YLS(t, i, e)
    {
        if (t)
        {
            if (0 < e && void 0 !== this.FightingClock)
            {
                var a = t + "|" + (i ? 1 : 0);
                o = this.FightingClock.Elapsed;
                n = this.WLS.get(a);
                if (void 0 !== n && o - n < e) return;
                this.WLS.set(a, o)
            }
            n = (this.GetEntity(i)?.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent))?.GetRootBoneTransform();
            void 0 !== n && EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, n, t, DangoBrawlBattleManager.zLS, new EffectContext_1.EffectContext)
        }
    }
    PlayHitFlash(t)
    {
        var i = this.GetIsSelfByFighterUid(t);
        e = this.GetDangoId(i);
        const a = (i ? ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e) : ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(e))?.HitDAPath;
        if (a)
        {
            if (void 0 !== this.FightingClock)
            {
                var e = this.FightingClock.Elapsed;
                o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetHitDAInterval();
                n = this.KLS.get(t);
                if (void 0 !== n && e - n < o) return;
                this.KLS.set(t, e)
            }
            n = this.GetEntity(i)?.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent);
            const r = n?.SpawnedActor;
            s = n?.GetBodyMesh();
            void 0 !== r && void 0 !== s && ResourceSystem_1.ResourceSystem.LoadAsync(a, UE.Object; t =>
            {
                var i, e;
                void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[PlayHitFlash] 受击闪白 DA 加载失败", ["daPath", a]) : r.IsValid() && s.IsValid() && (void 0 === (i = r?.CharRenderingComponent) ? ((e = r.AddComponentByClass(UE.CharRenderingComponent_C.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1))?.Init(8), e?.SetLogicOwner(r), e) : i)?.QuickInitAndAddDataWithMeshComponent(t, s)
            })
        }
    }
    GetIsSelfByFighterUid(t)
    {
        return this.QLS.get(t) ?? !1
    }
    GetOppositeFighterUid(t)
    {
        for (const i of this.QLS.keys())
            if (i !== t) return i;
        return t
    }
    GetFighterUidToIsSelfMap()
    {
        return this.QLS
    }
    DestroyEntity(t)
    {
        var i = t ? this.SelfEntity : this.OpponentEntity;
        ActivityGameplayEntitySystem_1.ActivityGameplayEntitySystem.DestroyEntity(i), t ? this.SelfEntity = void 0 : this.OpponentEntity = void 0
    }
    GetBattleFsm()
    {
        return this.BattleFsm
    }
    CacheRoundSwitch(t)
    {
        this.LastRoundSwitch = t;
        this.Round = t.Zg1;
        this.WinCount = t.sz0;
        this.LoseCount = t.nz0;
        var i = this.OpponentId;
        e = t.oz0;
        i !== (this.OpponentId = e) && (this.CreateEntity(e, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlEntityCreate, !1, !0));
        this.NeedTrashTalk = !0;
        this.UpdateFighterInfo(t.Nz0)
    }
    UpdateFighterInfo(t)
    {
        if (void 0 !== t)
            for (const n of t)
            {
                var i = n.nys === Protocol_1.Aki.Protocol.Rnv.Proto_Player ? this.SelfEntity : this.OpponentEntity;
                if (void 0 !== i)
                {
                    var e = i.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent);
                    if (void 0 !== e)
                    {
                        e.ClearData();
                        for (var [a, o] of Object.entries(n.Fz0)) e.SetAttribute(Number(a), o)
                    }
                }
            }
    }
    NdM(t)
    {
        var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(this.ChallengeId);
        e = i?.AdditionRound ?? 0;
        i = i?.WinCount ?? 0;
        this.HasEnteredAdditionRound = 0 < e && i <= t
    }
    IsFinalRound()
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(this.ChallengeId);
        return void 0 !== t && (this.LoseCount >= t.HpCount || this.Round >= t.RoundList.length)
    }
    async LoadEntityResource()
    {
        return void 0 === this.$LS && (this.$LS = this.JLS());
        this.$LS
    }
    async JLS()
    {
        try
        {
            var t = [];
            void 0 !== this.SelfEntity && this.mNv(this.SelfEntity, t), void 0 !== this.OpponentEntity && this.mNv(this.OpponentEntity, t), await Promise.all(t);
            this.SelfEntity?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)?.ResetTerminalState();
            this.OpponentEntity?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)?.ResetTerminalState();
            this.SelfEntity?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)?.PlayMontage(DangoBrawlMontageComponent_1.EDangoBrawlMontageState.Idle);
            this.OpponentEntity?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)?.PlayMontage(DangoBrawlMontageComponent_1.EDangoBrawlMontageState.Idle)
        }
        finally
        {
            this.$LS = void 0
        }
    }
    mNv(t, i)
    {
        var e = t.CheckGetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent);
        e = (void 0 !== e && i.push(e.SpawnAsync()), t.CheckGetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent));
        void 0 !== e && i.push(e.LoadAsync())
    }
    BattleReportClear()
    {
        this.BattleReport.length = 0;
        this.CurrentBattleProgress = 0;
        this.IsWin = void 0;
        this.ReportEnd = void 0;
        this.DangoReady = !1;
        this.Damage?.Reset()
    }
    InitDango(t)
    {
        this.QLS.clear();
        for (const r of t)
        {
            var i = r.nys === Protocol_1.Aki.Protocol.Rnv.Proto_Player;
            i = (this.QLS.set(r.uE1, i), i ? this.SelfEntity : this.OpponentEntity);
            if (void 0 !== i)
            {
                var e = i.GetComponent(DangoBrawlDataComponent_1.DangoBrawlDataComponent);
                a = (void 0 !== e && e.SetUid(r.uE1); i.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent));
                if (void 0 !== a)
                {
                    a.ClearData();
                    for (var [o, n] of Object.entries(r.Fz0)) a.SetAttribute(Number(o), n)
                }
            }
        }
        this.DangoReady = !0;
        this.BattleFsm?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState && (this.BattleFsm?.GetCurrentState())?.SetReportReady()
    }
    CheckDangoReady()
    {
        return this.DangoReady && !0 === this.ReportEnd
    }
    OnReceiveBattleReport(t)
    {
        var e = t.llu ?? new Array;
        if (t.uWn && (this.ReportEnd = !0; this.IsWin = t.J9g), 0 < e.length)
        {
            var a = [];
            for (const r of e) a.push(Object.assign(new DangoBrawlDefine_1.DangoBrawlBattleAction,
            {
                TimeMs: r.Uz0,
                ActionGroupUid: r.o4v,
                SkillCast: r.Dz0,
                FatigueDamage: r.eFv,
                BuffChange: r.Hmy,
                BuffRemove: r.kz0,
                AttrChange: r.Gz0,
                Death: r.qz0,
                BuffTick: r.n4v,
                Heal: r.xz0,
                ReflectDamage: r.rVv,
                WeaponStop: r.hly,
                ShieldAdd: r.ccy,
                Lifesteal: r.iVv,
                EffectShow: r.q5y,
                InitWeaponCd: r.NMS
            }));
            let i = !0;
            for (let t = 1; t < a.length; t++)
                if (a[t - 1].TimeMs > a[t].TimeMs)
                {
                    i = !1;
                    break
                } i || a.sort((t, i) => t.TimeMs - i.TimeMs);
            var o = this.BattleReport;
            e = o.length - 1;
            if (e < 0 || o[e].TimeMs <= a[0].TimeMs)
                for (const s of a) o.push(s);
            else
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoNetDebug] 战报下发未保序: 新批次首条 TimeMs 早于已存战报末条, 触发归并插入保底", ["existingLastTimeMs", o[e].TimeMs], ["incomingFirstTimeMs", a[0].TimeMs], ["existingCount", o.length], ["incomingCount", a.length]);
                var n = [];
                let t = 0;
                i = 0;
                for (; t < o.length && i < a.length;) o[t].TimeMs <= a[i].TimeMs ? n.push(o[t++]) : n.push(a[i++]);
                for (; t < o.length;) n.push(o[t++]);
                for (; i < a.length;) n.push(a[i++]);
                this.BattleReport = n
            }
        }
        t.uWn && (this.ZLS(); this.DestroyBattleReportPlayer(); this.BattleReportPlayer = new DangoBrawlBattleReportPlayer_1.DangoBrawlBattleReportPlayer; this.BattleReportPlayer.Init());
        this.BattleFsm?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState && t.uWn && this.BattleFsm.GetCurrentState()?.SetReportReady()
    }
    ZLS()
    {
        var i = this.BattleReport;
        const e = this.GetFighterUidToIsSelfMap();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] === 战报全量收齐 ===", ["round";
this.Round], ["challengeId";
this.ChallengeId], ["playerWinFromServer";
this.IsWin], ["reportActionCount", i.length], ["selfId";
this.SelfId], ["opponentId";
this.OpponentId]);
        for (let t = 0; t < i.length; t++)
        {
            var a = i[t];
            o = DangoBrawlBattleManager.ePS(a);
            const r = DangoBrawlBattleManager.tPS(a);
            var n = (n = void 0) !== (n = e.get(r)) ? n : void 0;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] 战报条目", ["idx", t], ["timeMs", a.TimeMs], ["groupUid", a.ActionGroupUid], ["type", o], ["targetFighterUid", r], ["targetIsSelf", n], ["hasDeath", void 0 !== a.Death], ["hpFinal", DangoBrawlBattleManager.iPS(a)])
        }
    }
    static ePS(t)
    {
        var i = [];
        return void 0 !== t.SkillCast && i.push("SkillCast"), void 0 !== t.AttrChange && i.push("AttrChange"), void 0 !== t.Death && i.push("Death"), void 0 !== t.BuffChange && i.push("BuffChange"), void 0 !== t.BuffRemove && i.push("BuffRemove"), void 0 !== t.BuffTick && i.push("BuffTick"), void 0 !== t.FatigueDamage && i.push("Fatigue"), void 0 !== t.Heal && i.push("Heal"), void 0 !== t.ShieldAdd && i.push("Shield"), void 0 !== t.ReflectDamage && i.push("Reflect"), void 0 !== t.Lifesteal && i.push("Lifesteal"), void 0 !== t.WeaponStop && i.push("WeaponStop"), void 0 !== t.EffectShow && i.push("EffectShow"), 0 < i.length ? i.join("+") : "Empty"
    }
    static tPS(t)
    {
        return void 0 !== t.AttrChange ? t.AttrChange.Rz0 : void 0 !== t.Death ? t.Death.Rz0 : void 0 !== t.Heal ? t.Heal.Rz0 : void 0 !== t.ShieldAdd ? t.ShieldAdd.Rz0 : void 0 !== t.ReflectDamage ? t.ReflectDamage.Rz0 : void 0 !== t.Lifesteal ? t.Lifesteal.Rz0 : void 0 !== t.SkillCast ? t.SkillCast.Rz0 : -1
    }
    static iPS(t)
    {
        if (void 0 !== t.AttrChange)
            for (var [i, e] of Object.entries(t.AttrChange.Az0))
                if (Number(i) === Protocol_1.Aki.Protocol.wnv.Proto_Hp) return String(e);
        return ""
    }
    SetIsPause(t)
    {
        this.IsPause = t;
        this.rPS()
    }
    SetIsPauseByView(t, i)
    {
        var e = this.XLS;
        t ? this.XLS += 1 : (--this.XLS; this.XLS < 0 && (this.XLS = 0)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawl] SetIsPauseByView", ["needPause", t], ["reason", i], ["oldCount", e], ["newCount";
this.XLS]);
        this.rPS()
    }
    rPS()
    {
        var t = this.SelfEntity?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent);
        i = this.OpponentEntity?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent);
        this.IsPause || 0 < this.XLS ? (t?.PauseMontage(), i?.PauseMontage()) : (t?.ResumeMontage(), i?.ResumeMontage())
    }
    InitTimerSystem()
    {
        void 0 !== this.TDe && this._1o();
        this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(this.J_, TimerSystem_1.MIN_TIME);
        this.FightingClock = new DangoBrawlFightingClock_1.DangoBrawlFightingClock, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlFightingTimerInit), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "DangoBrawlFightStart")
    }
    RegisterFightingTickCallback(t, i)
    {
        t = this.DangoBrawlTimerSystem.Forever(t, i);
        return void 0 !== t && this.myM.push(t), t
    }
    UnregisterFightingTickCallback(t)
    {
        void 0 !== t && this.DangoBrawlTimerSystem.Has(t) && (this.DangoBrawlTimerSystem.Remove(t), 0 <= (t = this.myM.indexOf(t))) && this.myM.splice(t, 1)
    }
    cNv(t)
    {
        this.BattleFsm?.Tick(t)
    }
    dNv(t)
    {
        this.SelfEntity?.NeedTick && this.SelfEntity.Tick(t);
        this.OpponentEntity?.NeedTick && this.OpponentEntity.Tick(t)
    }
    _1o()
    {
        this.TDe && TimerSystem_1.GameplayTimerSystem.Has(this.TDe) && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe); this.TDe = void 0)
    }
    ClearTimerSystem()
    {
        this._1o();
        for (const t of this.myM) this.DangoBrawlTimerSystem.Remove(t);
        this.myM.length = 0;
        this.FightingClock = void 0;
        this.WLS.clear();
        this.KLS.clear()
    }
}(exports.DangoBrawlBattleManager = DangoBrawlBattleManager).zLS = "DangoBrawlDamageDA";
//# sourceMappingURL=DangoBrawlBattleManager.js.map
