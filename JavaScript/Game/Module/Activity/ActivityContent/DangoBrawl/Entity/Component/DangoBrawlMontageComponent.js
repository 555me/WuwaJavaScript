"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlMontageComponent = exports.EMovePhase = exports.EDangoBrawlMontageState = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../../../../Core/Define/CommonDefine");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ActivityGameplayComponentBase_1 = require("../../../../../ActivityGamePlay/ActivityGameplayEntity/Component/ActivityGameplayComponentBase");
DangoBrawlEntityDefine_1 = require("../DangoBrawlEntityDefine");
DangoBrawlActorComponent_1 = require("./DangoBrawlActorComponent");
DangoBrawlDataComponent_1 = require("./DangoBrawlDataComponent");
var EDangoBrawlMontageState, EMovePhase;
! function (t)
{
    t[t.Idle = 0] = "Idle";
    t[t.AttackStart = 1] = "AttackStart";
    t[t.AttackLoop = 2] = "AttackLoop";
    t[t.AttackEnd = 3] = "AttackEnd";
    t[t.Victory = 4] = "Victory";
    t[t.Defeat = 5] = "Defeat"
}(EDangoBrawlMontageState = exports.EDangoBrawlMontageState || (exports.EDangoBrawlMontageState = {})),
function (t)
{
    t[t.None = 0] = "None";
    t[t.Rising = 1] = "Rising";
    t[t.Falling = 2] = "Falling"
}(EMovePhase = exports.EMovePhase || (exports.EMovePhase = {}));
class DangoBrawlMontageComponent extends ActivityGameplayComponentBase_1.ActivityGameplayComponentBase
{
    constructor()
    {
        super(...arguments);
        this.F$ = new Map;
        this.XLv = new Map;
        this.YLv = void 0;
        this.qPS = void 0;
        this.vAa = !1;
        this.NPS = 0;
        this.VPS = 0;
        this.HPS = EMovePhase.None;
        this.jPS = 0;
        this.Uk0 = 0;
        this.$PS = 0;
        this.WPS = 0;
        this.G2e = EDangoBrawlMontageState.Idle;
        this.KPS = !1;
        this.QPS = !1;
        this.XPS = !1;
        this.YPS = void 0;
        this.zPS = (t, a) =>
        {
            var e;
            void 0 === t || a || void 0 !== (e = this.Jx0(t)) && this.JPS(t, e, a)
        };
        this.zLv = (t, a) =>
        {
            if (void 0 !== t)
            {
                var e = this.Jx0(t);
                if (void 0 !== e)
                {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] 蒙太奇结束回调", ["side";
this.ZPS], ["endedState", e], ["interrupted", a], ["isTerminated";
this.KPS], ["pendingVictory";
this.XPS], ["chainAdvanced";
this.YPS === t]), e !== EDangoBrawlMontageState.Victory && e !== EDangoBrawlMontageState.Defeat || (this.QPS = !0);
                    this.JPS(t, e, a);
                    t = this.XLv.get(e);
                    if (void 0 !== t)
                        for (const o of t) o(a)
                }
            }
        }
    }
    static get Dependencies()
    {
        return [DangoBrawlDataComponent_1.DangoBrawlDataComponent]
    }
    IsTerminalAnimFinished()
    {
        return this.QPS
    }
    IsPlayingDefeat()
    {
        return this.G2e === EDangoBrawlMontageState.Defeat
    }
    GetJumpDurationMs()
    {
        return this.NPS
    }
    GetLandDurationMs()
    {
        return this.VPS
    }
    get ZPS()
    {
        var t = this.OwnerEntity.GetComponent(DangoBrawlDataComponent_1.DangoBrawlDataComponent);
        return void 0 === t ? "?" : t.Data.Identity === DangoBrawlEntityDefine_1.EDangoBrawlSide.Self ? "Self" : "Opponent"
    }
    OnInit()
    {
        this.SetNeedTick(!0)
    }
    ResetTerminalState()
    {
        this.KPS = !1;
        this.QPS = !1;
        this.XPS = !1;
        this.YPS = void 0;
        this.HPS = EMovePhase.None
    }
    async LoadAsync()
    {
        if (this.vAa) return Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlMontageComponent 已 End，禁止 LoadAsync"), Promise.resolve();
        if (void 0 !== this.qPS) return this.qPS.Promise;
        var t = this.OwnerEntity.CheckGetComponent(DangoBrawlDataComponent_1.DangoBrawlDataComponent);
        if (void 0 === t) return Promise.resolve();
        var a = t.Data.DangoId;
        let e = "";
        o = "";
        i = "";
        n = "";
        s = "";
        r = "";
        t.Data.Identity === DangoBrawlEntityDefine_1.EDangoBrawlSide.Self ? void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(a)) && (e = t.MontageIdle; o = t.MontageAttack; i = t.MontageAttackLoop; n = t.MontageAttackEnd; s = t.MontageSuccess; r = t.MontageFail) : void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(a)) && (e = t.MontageIdle; o = t.MontageAttack; i = t.MontageAttackLoop; n = t.MontageAttackEnd; s = t.MontageSuccess; r = t.MontageFail);
        a = new Map([[EDangoBrawlMontageState.Idle, e], [EDangoBrawlMontageState.AttackStart, o], [EDangoBrawlMontageState.AttackLoop, i], [EDangoBrawlMontageState.AttackEnd, n], [EDangoBrawlMontageState.Victory, s], [EDangoBrawlMontageState.Defeat, r]]);
        const h = new CustomPromise_1.CustomPromise;
        this.qPS = h;
        var g = [];
        for (const l of a) l[1] && g.push(l);
        if (0 === g.length) h.SetResult(void 0);
        else
        {
            let a = g.length;
            for (const D of g)
            {
                const [v, B] = D;
                ResourceSystem_1.ResourceSystem.LoadAsync(B, UE.AnimMontage; t =>
                {
                    this.vAa || (void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlMontageComponent 加载蒙太奇失败", ["state", v], ["path", B]) : (this.F$.set(v, t); v === EDangoBrawlMontageState.AttackStart ? this.NPS = t.GetPlayLength() * CommonDefine_1.MILLIONSECOND_PER_SECOND : v === EDangoBrawlMontageState.AttackEnd && (this.VPS = t.GetPlayLength() * CommonDefine_1.MILLIONSECOND_PER_SECOND)));
                    0 === --a && h.SetResult(void 0)
                })
            }
        }
        return h.Promise
    }
    PlayMontage(t)
    {
        var a, e;
        this.KPS ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] 蒙太奇 PlayMontage 被拦(已终结)", ["side";
this.ZPS], ["reqState", t], ["curState";
this.G2e]) : void 0 !== (a = this.Suo()) && (void 0 === (e = this.F$.get(t)) ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlMontageComponent 播放失败：未加载该状态的蒙太奇", ["state", t]) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] 蒙太奇播放", ["side";
this.ZPS], ["from";
this.G2e], ["to", t], ["pendingVictory";
this.XPS]); t === EDangoBrawlMontageState.AttackStart && (this.YPS = void 0); this.G2e = t; this.JLv(a), a.Montage_Play(e, 1); t === EDangoBrawlMontageState.AttackStart ? this.ebS() : t === EDangoBrawlMontageState.AttackEnd && this.$LC()))
    }
    PlayDefeat()
    {
        var t, a, e;
        this.KPS ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] 蒙太奇 PlayDefeat 被拦(已终结)", ["side";
this.ZPS], ["curState";
this.G2e]) : (this.KPS = !0, void 0 !== (t = this.Suo()) && (e = void 0 !== (a = this.F$.get(EDangoBrawlMontageState.Defeat)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] 蒙太奇 PlayDefeat", ["side";
this.ZPS], ["from";
this.G2e], ["hasDefeatMontage", e]), e && (this.G2e = EDangoBrawlMontageState.Defeat; this.JLv(t), t.Montage_Play(a, 1)); this.tbS()))
    }
    PlayVictorySequence()
    {
        if (this.KPS) Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] 蒙太奇 PlayVictorySequence 被拦(已终结)", ["side";
this.ZPS], ["curState";
this.G2e]);
        else switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] 蒙太奇 PlayVictorySequence 入口", ["side";
this.ZPS], ["curState";
this.G2e]); this.G2e)
        {
            case EDangoBrawlMontageState.Idle:
            case EDangoBrawlMontageState.AttackEnd:
                this.ibS();
                break;
            case EDangoBrawlMontageState.AttackLoop:
                this.XPS = !0;
                this.PlayMontage(EDangoBrawlMontageState.AttackEnd);
                break;
            default:
                this.XPS = !0
        }
    }
    ibS()
    {
        var t, a, e;
        this.KPS || (this.KPS = !0, void 0 !== (t = this.Suo()) && (e = void 0 !== (a = this.F$.get(EDangoBrawlMontageState.Victory)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] 蒙太奇 PlayVictory", ["side";
this.ZPS], ["from";
this.G2e], ["hasVictoryMontage", e]), e) && (this.G2e = EDangoBrawlMontageState.Victory; this.JLv(t), t.Montage_Play(a, 1); this.rbS()))
    }
    rbS()
    {
        var t, a;
        e = this.OwnerEntity.GetComponent(DangoBrawlDataComponent_1.DangoBrawlDataComponent);
        void 0 !== e && (t = e.Data.Identity === DangoBrawlEntityDefine_1.EDangoBrawlSide.Self; e = e.Data.DangoId; t = (t ? ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e) : ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(e))?.AudioRoundWin) && void 0 !== (a = this.OwnerEntity.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent)?.SpawnedActor) && a.IsValid() && AudioSystem_1.AudioSystem.PostEvent(t, a)
    }
    PauseMontage()
    {
        !0 === this.OwnerEntity.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent)?.IsAnimationReady && this.Suo()?.Montage_Pause(void 0)
    }
    ResumeMontage()
    {
        var t, a;
        !0 === this.OwnerEntity.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent)?.IsAnimationReady && void 0 !== (t = this.Suo()) && void 0 !== (a = this.F$.get(this.G2e)) && t.Montage_Resume(a)
    }
    ebS()
    {
        var t;
        a = this.OwnerEntity.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent);
        void 0 !== a && (a = a.GetBornLocationZ(); t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoJumpHeight(); this.HPS = EMovePhase.Rising; this.jPS = 0; this.Uk0 = this.NPS; this.$PS = a; this.WPS = a + t)
    }
    $LC()
    {
        var t;
        a = this.OwnerEntity.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent);
        void 0 !== a && (t = a.GetBornLocationZ(); this.HPS = EMovePhase.Falling; this.jPS = 0; this.Uk0 = this.VPS; this.$PS = a.GetActorLocationZ(); this.WPS = t)
    }
    tbS()
    {
        var a = this.OwnerEntity.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent);
        if (void 0 !== a)
        {
            var e = a.GetBornLocationZ();
            a = a.GetActorLocationZ();
            o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoJumpHeight();
            i = a - e;
            if (i <= 0 || o <= 0) this.HPS = EMovePhase.None;
            else
            {
                let t = i / o;
                1 < t && (t = 1);
                this.HPS = EMovePhase.Falling;
                this.jPS = 0;
                this.Uk0 = this.VPS * t;
                this.$PS = a;
                this.WPS = e
            }
        }
    }
    OnTick(a)
    {
        if (this.HPS !== EMovePhase.None)
        {
            var e = this.OwnerEntity.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent);
            if (void 0 === e) this.HPS = EMovePhase.None;
            else
            {
                this.jPS += a;
                let t = 0 < this.Uk0 ? this.jPS / this.Uk0 : 1;
                1 <= t && (t = 1);
                a = this.$PS + (this.WPS - this.$PS) * t;
                e.SetActorLocationZ(a), 1 <= t && (this.HPS = EMovePhase.None)
            }
        }
    }
    AddEndedListener(t, a)
    {
        let e = this.XLv.get(t);
        e || (e = new Set; this.XLv.set(t, e)), e.add(a)
    }
    RemoveEndedListener(t, a)
    {
        t = this.XLv.get(t);
        void 0 !== t && t.delete(a)
    }
    OnEnd()
    {
        this.vAa = !0, void 0 !== this.YLv && (this.YLv.OnMontageEnded.Remove(this.zLv); this.YLv.OnMontageBlendingOut.Remove(this.zPS); this.YLv = void 0);
        this.F$.clear();
        this.XLv.clear();
        this.NPS = 0;
        this.VPS = 0;
        this.HPS = EMovePhase.None;
        this.KPS = !1;
        this.QPS = !1;
        this.XPS = !1;
        this.YPS = void 0;
        this.G2e = EDangoBrawlMontageState.Idle
    }
    Suo()
    {
        var t = this.OwnerEntity.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent);
        if (void 0 !== t) return t.GetAnimInstance()
    }
    JLv(t)
    {
        this.YLv !== t && (void 0 !== this.YLv && (this.YLv.OnMontageEnded.Remove(this.zLv); this.YLv.OnMontageBlendingOut.Remove(this.zPS)), t.OnMontageEnded.Add(this.zLv), t.OnMontageBlendingOut.Add(this.zPS); this.YLv = t)
    }
    Jx0(t)
    {
        if (void 0 !== t)
            for (var [a, e] of this.F$)
                if (e === t) return a
    }
    JPS(t, a, e)
    {
        if (!this.KPS && this.YPS !== t)
            if (this.XPS)
            {
                if (a === EDangoBrawlMontageState.AttackStart) return this.YPS = t;
                this.PlayMontage(EDangoBrawlMontageState.AttackEnd), !0;
                if (a === EDangoBrawlMontageState.AttackEnd || a === EDangoBrawlMontageState.AttackLoop) return this.YPS = t;
                this.ibS(), !0
            }
        else if (!e && a === EDangoBrawlMontageState.AttackStart) return this.YPS = t;
        this.PlayMontage(EDangoBrawlMontageState.AttackLoop), !0;
        return !1
    }
}
exports.DangoBrawlMontageComponent = DangoBrawlMontageComponent;
//# sourceMappingURL=DangoBrawlMontageComponent.js.map
