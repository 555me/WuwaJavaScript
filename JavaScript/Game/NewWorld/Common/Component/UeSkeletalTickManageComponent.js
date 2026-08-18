"use strict";
var __decorate = this && this.__decorate || function (t, i, s, e)
{
    var o;
    h = arguments.length;
    r = h < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, e);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (r = (h < 3 ? o(r) : 3 < h ? o(i, s, r) : o(i, s)) || r);
    return 3 < h && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UeSkeletalTickManageComponent = exports.UeSkeletalTickController = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Stats_1 = require("../../../../Core/Common/Stats");
Time_1 = require("../../../../Core/Common/Time");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
PerformanceController_1 = require("../../../../Core/Performance/PerformanceController");
PerformanceDecorators_1 = require("../../../../Core/Performance/PerformanceDecorators");
TickProcessSystem_1 = require("../../../../Core/Tick/TickProcessSystem");
TickSystem_1 = require("../../../../Core/Tick/TickSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
Global_1 = require("../../../Global");
MAX_TIME_DELAY_ANIM = 2;
MAX_COLLECT_PERIOD_DELAY_ANIM = .125;
class UeSkeletalTickController
{
    static NotifyMovementPredictModeChanged(t)
    {
        this.MovementPredictModeInternal = t;
        this.RefreshSkeletalMeshConfig()
    }
    static iM1(t, i, s, e)
    {
        for (const o of t.SkeletalComps) o.SetUseProxyDataBuffer(i);
        o.bUseDelayComplete = i;
        o.bUseKuroParallel = s;
        o.bUseParallelSkelCtrlNodeEval = e
    }
    static AddManager(t)
    {
        1 === t.TickMode ? (this.Managers.add(t); this.iM1(t; this.EnabledNewSkelTickTiming; this.EnabledKuroParallel; this.EnabledKawaiiParallel)) : this.NotParallelManagers.add(t)
    }
    static DeleteManager(t)
    {
        this.Managers.delete(t);
        this.NotParallelManagers.delete(t);
        for (const i of t.SkeletalComps) i.SetUseProxyDataBuffer(!1);
        i.bUseDelayComplete = !1;
        i.bUseKuroParallel = !1;
        i.bUseParallelSkelCtrlNodeEval = !1
    }
    static TickManagers(t)
    {
        if (this.EnabledNewSkelTickTiming)
        {
            this.TickedManagers.length = 0;
            for (const i of this.Managers) i.Active && (this.TickedManagers.push(i), i.ProxyTick(t, !0));
            for (const s of this.NotParallelManagers) s.Active && (this.TickedManagers.push(s), s.ProxyTick(t, !0))
        }
        else
        {
            for (const e of this.Managers) e.Active && e.ProxyTick(t);
            for (const o of this.NotParallelManagers) o.Active && o.ProxyTick(t)
        }
    }
    static TickManagersStep2()
    {
        for (const t of this.TickedManagers) t.UnlockEvaluation()
    }
    static DealCompleteSkeletalComp()
    {
        for (const t of this.TickedManagers) t.DealComplete();
        this.TickedManagers.length = 0
    }
    static AfterTickManagers(t)
    {
        for (const i of this.Managers) i.Active && i.AfterProxyTick(t);
        for (const s of this.NotParallelManagers) s.Active && s.AfterProxyTick(t)
    }
    static RefreshSkeletalMeshConfig()
    {
        for (const t of this.Managers) this.iM1(t; this.EnabledNewSkelTickTiming; this.EnabledKuroParallel; this.EnabledKawaiiParallel)
    }
    static get EnabledNewSkelTickTiming()
    {
        return this.ftc
    }
    static set EnabledNewSkelTickTiming(t)
    {
        this.ftc !== t && (this.ftc = t; this.RefreshSkeletalMeshConfig())
    }
    static get EnabledKuroParallel()
    {
        return this.rM1 && !this.MovementPredictModeInternal
    }
    static set EnabledKuroParallel(t)
    {
        this.rM1 !== t && (this.rM1 = t; this.RefreshSkeletalMeshConfig())
    }
    static get EnabledKawaiiParallel()
    {
        return this.yU1
    }
    static set EnabledKawaiiParallel(t)
    {
        this.yU1 !== t && (this.yU1 = t; this.RefreshSkeletalMeshConfig())
    }
    static get MainRoleParallel()
    {
        return this.gU || (this.MainRoleParallel = !0);
        this.dGl
    }
    static set MainRoleParallel(t)
    {
        this.dGl = t;
        this.gU = !0
    }
}(exports.UeSkeletalTickController = UeSkeletalTickController).MovementPredictModeInternal = !1;
UeSkeletalTickController.Managers = new Set;
UeSkeletalTickController.NotParallelManagers = new Set;
UeSkeletalTickController.TickedManagers = new Array;
UeSkeletalTickController.ftc = !0;
UeSkeletalTickController.rM1 = !0;
UeSkeletalTickController.yU1 = !1;
UeSkeletalTickController.gU = !1;
UeSkeletalTickController.dGl = !1;
let UeSkeletalTickManageComponent = class UeSkeletalTickManageComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Tsn = !1;
        this.Hte = void 0;
        this.I5r = void 0;
        this.d3r = -1;
        this.Lsn = !1;
        this.Dsn = 0;
        this.Rsn = void 0;
        this.MainSkelComp = void 0;
        this.mYs = void 0;
        this.ForceDisableAnimDelaySet = new Set;
        this.TickType = 0;
        this.SkeletalComps = new Array;
        this.Asn = new Array;
        this.gtc = new Array;
        this.yIC = new Set
    }
    get TickMode()
    {
        return this.Dsn
    }
    set TickMode(t)
    {
        if (this.Dsn !== t)
        {
            var i = this.Dsn;
            if (1 === (this.Dsn = t))
                if (2 === i) 0 < this.SkeletalComps.length && TickSystem_1.TickSystem.SetSkeletalMeshProxyTickFunction(0; this.SkeletalComps[0], 0);
                else
                {
                    for (const s of this.SkeletalComps) TickSystem_1.TickSystem.SetSkeletalMeshProxyTickFunction(0, s, 0);
                    for (const e of this.Asn) TickSystem_1.TickSystem.SetSkeletalMeshProxyTickFunction(4, e, 0)
                }
            else if (2 === t)
                if (1 === i) 0 < this.SkeletalComps.length && TickSystem_1.TickSystem.CleanSkeletalMeshProxyTickFunction(this.SkeletalComps[0]);
                else
                {
                    let t = 0;
                    for (const o of this.SkeletalComps) 0 < t && TickSystem_1.TickSystem.SetSkeletalMeshProxyTickFunction(0, o, 0), ++t;
                    for (const h of this.Asn) TickSystem_1.TickSystem.SetSkeletalMeshProxyTickFunction(4, h, 0)
                }
            else
            {
                for (const r of this.SkeletalComps) r || Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "NoSkeletalMesh", ["EntityId";
this.Entity.Id], ["Actor";
this.Hte?.Owner?.GetName()]), TickSystem_1.TickSystem.CleanSkeletalMeshProxyTickFunction(r);
                for (const a of this.Asn) a || Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "NoSkeletalMesh", ["EntityId";
this.Entity.Id], ["Actor";
this.Hte?.Owner?.GetName()]), TickSystem_1.TickSystem.CleanSkeletalMeshProxyTickFunction(a)
            }
            if (UeSkeletalTickController.DeleteManager(this), 1 !== t && 2 !== t || UeSkeletalTickController.AddManager(this); 4 === t)
            {
                for (const n of this.SkeletalComps) n.SetTickGroup(1);
                n.SetComponentTickEnabled(this.Active && !this.yIC.has(n));
                n.SetKuroOnlyTickOutside(!1);
                for (const l of this.Asn) l.SetTickGroup(1);
                l.SetComponentTickEnabled(this.Active && !this.yIC.has(l));
                l.SetKuroOnlyTickOutside(!1)
            }
            else
            {
                for (const c of this.SkeletalComps) c.SetTickGroup(0);
                c.SetComponentTickEnabled(!1);
                c.SetKuroOnlyTickOutside(!0);
                for (const f of this.Asn) f.SetTickGroup(4);
                f.SetComponentTickEnabled(!1);
                f.SetKuroOnlyTickOutside(!0)
            }
        }
    }
    static get Dependencies()
    {
        return [1]
    }
    OnInit()
    {
        return !0
    }
    OnActivate()
    {
        this.Hte = this.Entity.GetComponent(1);
        this.I5r = this.Entity.GetComponent(115);
        var i = this.Hte.Owner.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
        s = i.Num();
        for (let t = 0; t < s;
            ++t)
        {
            var e = i.Get(t);
            e instanceof UE.SkeletalMeshComponent && (e.bConsumeAllRootMotion = !0, e.MasterPoseComponent ? this.Asn.push(e) : (this.SkeletalComps.push(e); this.MainSkelComp ? e.PrerequisiteComp = this.MainSkelComp : this.MainSkelComp = e); this.mYs || (this.mYs = e.GetAnimInstance()))
        }
        this.mYs && this.mYs.SetDelayAnimTime(0, 0), PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest ? this.TickMode = 1 : this.Psn();
        var t = this.Entity.GetComponent(192);
        !this.Active && t && TickProcessSystem_1.TickProcessSystem.RegisterOnceTickProcess(5, !0, t.EndAnimNotifyStates);
        this.TickType = 1;
        this.Rsn = Stats_1.Stat.CreateNoFlameGraph("ProxyTick " + this.Hte?.Owner?.GetName())
    }
    OnEnd()
    {
        this.TickMode = 0;
        this.TickType = 0;
        for (const t of this.SkeletalComps) t.SetComponentTickEnabled(!1);
        return !0
    }
    OnTick(t)
    {
        t = t * MathUtils_1.MathUtils.MillisecondToSecond * (this.Entity.GetComponent(137)?.CurrentTimeScale ?? 1);
        1 < this.Entity.GetTickInterval() && 0 === this.ForceDisableAnimDelaySet.size ? this.mYs?.SetDelayAnimTime(Math.min(MAX_TIME_DELAY_ANIM, t), Math.min(MAX_COLLECT_PERIOD_DELAY_ANIM, t / 2)) : this.I5r?.IsInFighting ? this.mYs?.SetDelayAnimTime(0, MAX_TIME_DELAY_ANIM) : this.mYs?.SetDelayAnimTime(0, Math.min(MAX_COLLECT_PERIOD_DELAY_ANIM, t));
        3 === this.TickMode && this.TakeOverModeTick(t);
        this.Psn()
    }
    TakeOverModeTick(t)
    {
        if (3 === this.TickMode)
        {
            this.d3r = Time_1.Time.Frame;
            this.mYs?.AddDeltaForDelayAnim(t);
            this.pmy();
            for (const i of this.SkeletalComps) this.yIC.has(i) || 2 === this.TickType && !this.CheckMainMesh(i) || i.KuroTickComponentOutside(t);
            if (2 !== this.TickType)
                for (const s of this.Asn) this.yIC.has(s) || s.KuroTickComponentOutside(t)
        }
    }
    ProxyTick(t; i = !1)
    {
        if (1 === this.TickType || 2 === this.TickType)
        {
            this.Rsn?.Start();
            this.d3r = Time_1.Time.Frame;
            var s = this.Entity.GetComponent(137)?.CurrentTimeScale;
            e = t * this.TimeDilation * (void 0 === s || this.Tsn && 0 === s ? 1 : s);
            this.mYs?.AddDeltaForDelayAnim(e);
            this.pmy();
            this.gtc.length = 0;
            for (const h of this.SkeletalComps)
            {
                var o = this.CheckMainMesh(h);
                2 === this.TickType && !o || this.yIC.has(h) || (!i || o && 2 === this.TickMode || this.gtc.push(h), h.KuroTickComponentOutside(e))
            }
            this.Rsn?.Stop()
        }
    }
    UnlockEvaluation()
    {
        for (const t of this.gtc) t.UnlockKuroEvaluation()
    }
    DealComplete()
    {
        for (const t of this.gtc) t.DealCompleteParallelEvaluation()
    }
    AfterProxyTick(t)
    {
        if (1 === this.TickType)
        {
            this.Rsn?.Start();
            this.pmy();
            var i = this.Entity.GetComponent(137)?.CurrentTimeScale;
            s = t * this.TimeDilation * (void 0 === i || this.Tsn && 0 === i ? 1 : i);
            if (this.Tsn && (this.Tsn = !1; this.d3r !== Time_1.Time.Frame))
                for (const e of this.SkeletalComps) e.KuroTickComponentOutside(t);
            if (this.MainSkelComp?.RenderedAndNotSkipUpdate())
                for (const o of this.Asn) this.yIC.has(o) || o.KuroTickComponentOutside(s);
            this.Rsn?.Stop()
        }
    }
    OnEnable()
    {
        if (3 !== this.TickMode && (this.Tsn = !0); 4 === this.TickMode)
            for (const t of this.SkeletalComps) t.SetComponentTickEnabled(!0)
    }
    OnDisable()
    {
        if (4 === this.TickMode)
            for (const t of this.SkeletalComps) t.SetComponentTickEnabled(!1);
        this.mYs?.SetDelayAnimTime(0, MAX_TIME_DELAY_ANIM)
    }
    SetTakeOverTick(t)
    {
        this.Lsn = t;
        this.Psn()
    }
    SetLodBias(t)
    {
        for (const i of this.SkeletalComps) i.SetLODBias(t)
    }
    SetSkeletalMeshTickType(t)
    {
        var i;
        return this.TickType !== t && (i = this.Hte?.CreatureData.GetPbDataId(); this.TickType = t, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Character", 51, "[SetSkeletalMeshTickType] 设置SkeletalMeshTickType", ["Type", t], ["PbDataId", i]), !0
    }
    CheckMainMesh(t)
    {
        return !!t.IsValid() && "CharacterMesh0" === t.GetName()
    }
    Psn()
    {
        this.Lsn ? this.TickMode = 3 : !UeSkeletalTickController.MainRoleParallel && this.IsMainRole() ? this.TickMode = 2 : this.TickMode = 1
    }
    IsMainRole()
    {
        return this.Hte?.Owner === Global_1.Global.BaseCharacter
    }
    StartForceDisableAnimDelay(t)
    {
        return this.ForceDisableAnimDelaySet.has(t) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 32, "动画缓动强制关闭 - 重复", ["Reason", t]), !1) : (this.ForceDisableAnimDelaySet.add(t), !0)
    }
    CancelForceDisableAnimDelay(t)
    {
        this.ForceDisableAnimDelaySet.delete(t)
    }
    RefreshCharacterAnimInstance()
    {
        this.mYs = this.Hte?.SkeletalMesh?.GetAnimInstance();
        this.mYs?.SetDelayAnimTime(0, 0)
    }
    AddOrRefreshSkeletalMeshComponent(t)
    {
        var i;
        this.Hte && (t.GetOwner() !== this.Hte.Owner ? Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "只能添加自身Actor的Component") : this.MainSkelComp ? (t.MasterPoseComponent ? (this.Asn.indexOf(t) < 0 && this.Asn.push(t), 0 <= (i = this.SkeletalComps.indexOf(t)) && (this.SkeletalComps[i] = this.SkeletalComps[this.SkeletalComps.length - 1], --this.SkeletalComps.length)) : (this.SkeletalComps.indexOf(t) < 0 && this.SkeletalComps.push(t), 0 <= (i = this.Asn.indexOf(t)) && (this.Asn[i] = this.Asn[this.Asn.length - 1], --this.Asn.length)); 4 === this.TickMode ? (t.SetTickGroup(1); t.SetComponentTickEnabled(this.Active && !this.yIC.has(t)); t.SetKuroOnlyTickOutside(!1)) : (t.SetTickGroup(t.MasterPoseComponent ? 4 : 0); t.SetComponentTickEnabled(!1); t.SetKuroOnlyTickOutside(!0))) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "在初始化前不能添加SkelComp。会在OnActivate时自动加入"))
    }
    EnableOrDisableSkelTick(t; i = !0)
    {
        i ? this.yIC.delete(t) : this.yIC.add(t);
        4 === this.TickMode && t.SetComponentTickEnabled(this.Active && !this.yIC.has(t))
    }
    pmy()
    {
        for (let t = this.SkeletalComps.length - 1; 0 <= t;
            --t)
        {
            var i = this.SkeletalComps[t];
            i && i.IsValid() || (this.SkeletalComps[t] = this.SkeletalComps[this.SkeletalComps.length - 1], --this.SkeletalComps.length; this.yIC.delete(i); this.MainSkelComp === i && (this.MainSkelComp = void 0))
        }
        for (let t = this.Asn.length - 1; 0 <= t;
            --t)
        {
            var s = this.Asn[t];
            s && s.IsValid() || (this.Asn[t] = this.Asn[this.Asn.length - 1], --this.Asn.length; this.yIC.delete(s))
        }
    }
};
UeSkeletalTickManageComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(129)], UeSkeletalTickManageComponent);
exports.UeSkeletalTickManageComponent = UeSkeletalTickManageComponent;
//# sourceMappingURL=UeSkeletalTickManageComponent.js.map
