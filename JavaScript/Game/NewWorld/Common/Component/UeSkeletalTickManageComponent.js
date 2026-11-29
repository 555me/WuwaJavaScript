"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s)
{
    var o;
    h = arguments.length;
    r = h < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(o = t[n]) && (r = (h < 3 ? o(r) : 3 < h ? o(i, e, r) : o(i, e)) || r);
    return 3 < h && r && Object.defineProperty(i, e, r), r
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
UeTickManageDefine_1 = require("./UeTickManageDefine");
MAX_TIME_DELAY_ANIM = 2;
MAX_COLLECT_PERIOD_DELAY_ANIM = .125;
TRAIL_CHAIN_AFTER_MOVEMENT_TAG = new UE.FName("KuroTrailChainAfterMovement");
PAPER_CLUSTER_MESH_PATH = "/Game/Aki/Character/Monster/Ordinary/MRO1MeiTiFeiPuMd00001/Model/SK_PaperClusterMain.SK_PaperClusterMain";
class UeSkeletalTickController
{
    static iM1(t, i, e, s)
    {
        for (const o of t.SkeletalComps) o.SetUseProxyDataBuffer(i);
        o.bUseDelayComplete = i;
        o.bUseKuroParallel = e;
        o.bUseParallelSkelCtrlNodeEval = s
    }
    static AddManager(t)
    {
        1 === t.TickMode ? (this.Managers.add(t); this.iM1(t, UeTickManageDefine_1.UeTickManageDefine.EnabledNewSkelTickTiming, UeTickManageDefine_1.UeTickManageDefine.EnabledKuroParallel, UeTickManageDefine_1.UeTickManageDefine.EnabledKawaiiParallel)) : (6 === t.TickMode ? this.T0E : this.NotParallelManagers).add(t)
    }
    static DeleteManager(t)
    {
        this.Managers.delete(t);
        this.NotParallelManagers.delete(t);
        this.T0E.delete(t);
        for (const i of t.SkeletalComps) i.SetUseProxyDataBuffer(!1);
        i.bUseDelayComplete = !1;
        i.bUseKuroParallel = !1;
        i.bUseParallelSkelCtrlNodeEval = !1
    }
    static TickManagersStep1(t)
    {
        if (UeTickManageDefine_1.UeTickManageDefine.EnabledNewSkelTickTiming)
        {
            this.TickedManagers.length = 0;
            for (const i of this.Managers) i.Active && (this.TickedManagers.push(i), i.TickStep1(t, !0));
            for (const e of this.NotParallelManagers) e.Active && (this.TickedManagers.push(e), e.TickStep1(t, !0))
        }
        else
        {
            for (const s of this.Managers) s.Active && s.TickStep1(t);
            for (const o of this.NotParallelManagers) o.Active && o.TickStep1(t)
        }
    }
    static TickManagersStep2()
    {
        for (const t of this.TickedManagers) 1 !== t.TickMode && 2 !== t.TickMode || t.UnlockEvaluation()
    }
    static DealCompleteSkeletalComp()
    {
        for (const t of this.TickedManagers) t.DealComplete();
        this.TickedManagers.length = 0
    }
    static AfterTickManagers(t)
    {
        for (const i of this.Managers) i.Active && i.AfterProxyTick(t);
        for (const e of this.NotParallelManagers) e.Active && e.AfterProxyTick(t)
    }
    static TickAfterMovement(t)
    {
        for (const i of this.T0E) i.Active && i.TickAfterMovement(t)
    }
    static RefreshSkeletalMeshConfig()
    {
        for (const t of this.Managers) this.iM1(t, UeTickManageDefine_1.UeTickManageDefine.EnabledNewSkelTickTiming, UeTickManageDefine_1.UeTickManageDefine.EnabledKuroParallel, UeTickManageDefine_1.UeTickManageDefine.EnabledKawaiiParallel)
    }
}(exports.UeSkeletalTickController = UeSkeletalTickController).Managers = new Set;
UeSkeletalTickController.NotParallelManagers = new Set;
UeSkeletalTickController.T0E = new Set;
UeSkeletalTickController.TickedManagers = new Array, UeTickManageDefine_1.UeTickManageDefine.RegisterConfigChanged(() =>
{
    UeSkeletalTickController.RefreshSkeletalMeshConfig()
});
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
        this.R0E = new Map;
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
            if (6 === i && this.w0E(); 1 === (this.Dsn = t) || 5 === t)
                if (2 === i) 0 < this.SkeletalComps.length && TickSystem_1.TickSystem.SetSkeletalMeshProxyTickFunction(0; this.SkeletalComps[0], 0);
                else
                {
                    for (const e of this.SkeletalComps) TickSystem_1.TickSystem.SetSkeletalMeshProxyTickFunction(0, e, 0);
                    for (const s of this.Asn) TickSystem_1.TickSystem.SetSkeletalMeshProxyTickFunction(4, s, 0)
                }
            else if (2 === t)
                if (1 === i || 5 === i) 0 < this.SkeletalComps.length && TickSystem_1.TickSystem.CleanSkeletalMeshProxyTickFunction(this.SkeletalComps[0]);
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
                for (const n of this.Asn) n || Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "NoSkeletalMesh", ["EntityId";
this.Entity.Id], ["Actor";
this.Hte?.Owner?.GetName()]), TickSystem_1.TickSystem.CleanSkeletalMeshProxyTickFunction(n)
            }
            if (UeSkeletalTickController.DeleteManager(this), 1 !== t && 2 !== t && 5 !== t && 6 !== t || UeSkeletalTickController.AddManager(this); 6 === t)
            {
                for (const a of this.SkeletalComps) this.L0E(a);
                for (const c of this.Asn) this.L0E(c)
            }
            else if (4 === t)
            {
                for (const f of this.SkeletalComps) f.SetTickGroup(1);
                f.SetComponentTickEnabled(this.Active && !this.yIC.has(f));
                f.SetKuroOnlyTickOutside(!1);
                for (const l of this.Asn) l.SetTickGroup(1);
                l.SetComponentTickEnabled(this.Active && !this.yIC.has(l));
                l.SetKuroOnlyTickOutside(!1)
            }
            else
            {
                for (const _ of this.SkeletalComps) _.SetTickGroup(0);
                _.SetComponentTickEnabled(!1);
                _.SetKuroOnlyTickOutside(!0);
                for (const T of this.Asn) T.SetTickGroup(4);
                T.SetComponentTickEnabled(!1);
                T.SetKuroOnlyTickOutside(!0)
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
        this.I5r = this.Entity.GetComponent(118);
        var i = this.Hte.Owner.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
        e = i.Num();
        for (let t = 0; t < e;
            ++t)
        {
            var s = i.Get(t);
            s instanceof UE.SkeletalMeshComponent && (s.bConsumeAllRootMotion = !0, s.MasterPoseComponent ? this.Asn.push(s) : (this.SkeletalComps.push(s); this.MainSkelComp ? s.PrerequisiteComp = this.MainSkelComp : this.MainSkelComp = s); this.mYs || (this.mYs = s.GetAnimInstance()))
        }
        this.mYs && this.mYs.SetDelayAnimTime(0, 0), PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest && !this.P0E() ? this.TickMode = 1 : this.Psn();
        var t = this.Entity.GetComponent(196);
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
        6 !== this.TickMode && (t = t * MathUtils_1.MathUtils.MillisecondToSecond * (this.Entity.GetComponent(140)?.CurrentTimeScale ?? 1), 1 < this.Entity.GetTickInterval() && 0 === this.ForceDisableAnimDelaySet.size ? this.mYs?.SetDelayAnimTime(Math.min(MAX_TIME_DELAY_ANIM, t), Math.min(MAX_COLLECT_PERIOD_DELAY_ANIM, t / 2)) : this.I5r?.IsInFighting ? this.mYs?.SetDelayAnimTime(0, MAX_TIME_DELAY_ANIM) : this.mYs?.SetDelayAnimTime(0, Math.min(MAX_COLLECT_PERIOD_DELAY_ANIM, t)); 5 === this.TickMode && this.UnlockEvaluation(); 3 === this.TickMode) && this.TakeOverModeTick(t);
        this.Psn()
    }
    TickAfterMovement(t)
    {
        if (6 === this.TickMode && this.d3r !== Time_1.Time.Frame)
            if (this.d3r = Time_1.Time.Frame; this.Tsn = !1; this.wYy(); this.P0E())
            {
                if (1 === this.TickType || 2 === this.TickType)
                {
                    var i = this.MainSkelComp;
                    if (!this.yIC.has(i))
                    {
                        var e = this.Entity.GetComponent(140)?.CurrentTimeScale ?? 1;
                        s = t * this.TimeDilation * e;
                        if (!(s <= 0))
                        {
                            this.Rsn?.Start();
                            try
                            {
                                if (this.mYs = i.GetAnimInstance(); this.mYs?.SetDelayAnimTime(0, 0); this.mYs?.AddDeltaForDelayAnim(s); this.L0E(i), i.KuroTickComponentOutside(s), i.DealCompleteParallelEvaluation(); 1 === this.TickType)
                                    for (const o of this.Asn) this.yIC.has(o) || (this.L0E(o), o.KuroTickComponentOutside(s), o.DealCompleteParallelEvaluation())
                            }
                            finally
                            {
                                this.Rsn?.Stop()
                            }
                        }
                    }
                }
            }
        else this.Psn()
    }
    P0E()
    {
        var t = this.MainSkelComp;
        return 1 === this.SkeletalComps.length && !!t?.IsValid() && this.CheckMainMesh(t) && t.ComponentHasTag(TRAIL_CHAIN_AFTER_MOVEMENT_TAG) && UE.KismetSystemLibrary.GetPathName(t.SkeletalMesh) === PAPER_CLUSTER_MESH_PATH
    }
    L0E(t)
    {
        this.R0E.has(t) || (this.R0E.set(t,
        {
            UpdateRateOptimizations: t.bEnableUpdateRateOptimizations,
            VisibilityTickOption: t.VisibilityBasedAnimTickOption
        }), TickSystem_1.TickSystem.CleanSkeletalMeshProxyTickFunction(t); t.SetUseProxyDataBuffer(!1); t.bUseDelayComplete = !1; t.bUseKuroParallel = !1; t.bUseParallelSkelCtrlNodeEval = !1; t.SetComponentTickEnabled(!1); t.SetKuroOnlyTickOutside(!0); t.SetTickGroup(4));
        t.bEnableUpdateRateOptimizations = !1;
        t.VisibilityBasedAnimTickOption = 0
    }
    w0E()
    {
        for (var [t, i] of this.R0E) t.IsValid() && (t.bEnableUpdateRateOptimizations = i.UpdateRateOptimizations; t.VisibilityBasedAnimTickOption = i.VisibilityTickOption);
        this.R0E.clear()
    }
    TakeOverModeTick(t)
    {
        if (3 === this.TickMode)
        {
            this.d3r = Time_1.Time.Frame;
            this.mYs?.AddDeltaForDelayAnim(t);
            this.wYy();
            for (const i of this.SkeletalComps) this.yIC.has(i) || 2 === this.TickType && !this.CheckMainMesh(i) || i.KuroTickComponentOutside(t);
            if (2 !== this.TickType)
                for (const e of this.Asn) this.yIC.has(e) || e.KuroTickComponentOutside(t)
        }
    }
    TickStep1(t; i = !1)
    {
        if (1 === this.TickType || 2 === this.TickType)
        {
            this.Rsn?.Start();
            this.d3r = Time_1.Time.Frame;
            var e = this.Entity.GetComponent(140)?.CurrentTimeScale;
            s = t * this.TimeDilation * (void 0 === e || this.Tsn && 0 === e ? 1 : e);
            this.mYs?.AddDeltaForDelayAnim(s);
            this.wYy();
            this.gtc.length = 0;
            for (const h of this.SkeletalComps)
            {
                var o = this.CheckMainMesh(h);
                2 === this.TickType && !o || this.yIC.has(h) || (!i || o && 2 === this.TickMode || this.gtc.push(h), h.KuroTickComponentOutside(s))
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
            this.wYy();
            var i = this.Entity.GetComponent(140)?.CurrentTimeScale;
            e = t * this.TimeDilation * (void 0 === i || this.Tsn && 0 === i ? 1 : i);
            if (this.Tsn && (this.Tsn = !1; this.d3r !== Time_1.Time.Frame))
                for (const s of this.SkeletalComps) s.KuroTickComponentOutside(t);
            if (this.MainSkelComp?.RenderedAndNotSkipUpdate())
                for (const o of this.Asn) this.yIC.has(o) || o.KuroTickComponentOutside(e);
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
        this.Lsn ? this.TickMode = 3 : this.P0E() ? this.TickMode = 6 : !UeTickManageDefine_1.UeTickManageDefine.MainRoleParallel && this.IsMainRole() ? this.TickMode = 2 : this.TickMode = 1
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
        if (this.Hte)
            if (t.GetOwner() !== this.Hte.Owner) Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "只能添加自身Actor的Component");
            else if (this.MainSkelComp)
        {
            var i;
            if (t.MasterPoseComponent ? (this.Asn.indexOf(t) < 0 && this.Asn.push(t), 0 <= (i = this.SkeletalComps.indexOf(t)) && (this.SkeletalComps[i] = this.SkeletalComps[this.SkeletalComps.length - 1], --this.SkeletalComps.length)) : (this.SkeletalComps.indexOf(t) < 0 && this.SkeletalComps.push(t), 0 <= (i = this.Asn.indexOf(t)) && (this.Asn[i] = this.Asn[this.Asn.length - 1], --this.Asn.length)); 6 === this.TickMode)
            {
                if (this.P0E()) return void this.L0E(t);
                this.Psn()
            }
            4 === this.TickMode ? (t.SetTickGroup(1); t.SetComponentTickEnabled(this.Active && !this.yIC.has(t)); t.SetKuroOnlyTickOutside(!1)) : (t.SetTickGroup(t.MasterPoseComponent ? 4 : 0); t.SetComponentTickEnabled(!1); t.SetKuroOnlyTickOutside(!0))
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "在初始化前不能添加SkelComp。会在OnActivate时自动加入")
    }
    EnableOrDisableSkelTick(t; i = !0)
    {
        i ? this.yIC.delete(t) : this.yIC.add(t);
        4 === this.TickMode && t.SetComponentTickEnabled(this.Active && !this.yIC.has(t))
    }
    wYy()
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
            var e = this.Asn[t];
            e && e.IsValid() || (this.Asn[t] = this.Asn[this.Asn.length - 1], --this.Asn.length; this.yIC.delete(e))
        }
    }
};
__decorate([(0, PerformanceDecorators_1.TickEntitySkeletonProxyPerformance)()], UeSkeletalTickManageComponent.prototype, "TickStep1", null), __decorate([(0, PerformanceDecorators_1.TickEntitySkeletonProxyPerformance)()], UeSkeletalTickManageComponent.prototype, "AfterProxyTick", null);
UeSkeletalTickManageComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(132)], UeSkeletalTickManageComponent);
exports.UeSkeletalTickManageComponent = UeSkeletalTickManageComponent;
//# sourceMappingURL=UeSkeletalTickManageComponent.js.map
