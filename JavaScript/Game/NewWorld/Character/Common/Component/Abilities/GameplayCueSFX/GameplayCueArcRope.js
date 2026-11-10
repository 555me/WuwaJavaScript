"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayCueArcRope = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../../../GlobalData");
CharacterNameDefines_1 = require("../../../CharacterNameDefines");
GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueArcRope extends GameplayCueBase_1.GameplayCueBase
{
    constructor()
    {
        super(...arguments);
        this.fxC = void 0;
        this.S9y = void 0;
        this.p$o = void 0;
        this.M9y = void 0;
        this.E9y = !1;
        this.uO0 = 0;
        this.I9y = !1;
        this.FPo = void 0;
        this.cdg = ""
    }
    OnInit()
    {
        this.p$o = this.CueConfig.Socket.split("#").map(t => FNameUtil_1.FNameUtil.GetDynamicFName(t))
    }
    OnCreate()
    {
        this.fxC = this.CxC();
        this.fxC ? (this.S9y = this.fxC.GetComponentByClass(UE.ArcRopeComponent.StaticClass()); this.S9y ? (this.IsActive = !0; this.uO0++; this.V2v()) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "[ArcRope] 获取 ArcRopeComponent 失败")) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "[ArcRope] 创建 ArcRope Actor 失败")
    }
    OnTick(t)
    {
        var e, i;
        this.S9y && this.M9y && (!this.ActorInternal.bHidden && (this.cHr(); this.FPo) ? (this.T9y(!0); e = GameplayCueArcRope.L50(this.ActorInternal; this.p$o?.[0]); i = this.w50(this.FPo; this.cdg); this.S9y.SetStartDirection(this.ActorInternal.GetActorForwardVector()); this.S9y.SetEndDirection(this.FPo.GetActorForwardVector()); this.fxC?.K2_SetActorLocation(e, !1, void 0, !1); this.E9y ? this.S9y.SetEndpoints(i, e) : (this.E9y = !0; this.S9y.SetupNiagara(this.M9y, e, i))) : this.T9y(!1))
    }
    T9y(t)
    {
        this.I9y !== !t && (this.I9y = !t; this.fxC?.SetActorHiddenInGame(!t))
    }
    OnDestroy()
    {
        this.IsActive = !1;
        this.E9y = !1;
        this.M9y = void 0;
        this.uO0++;
        this.I9y = !1;
        this.FPo = void 0;
        this.cdg = "";
        this.fxC && (ActorSystem_1.ActorSystem.Put("GameplayCueArcRope.Destroy"; this.fxC); this.fxC = void 0);
        this.S9y = void 0
    }
    static IsSingleInstance()
    {
        return !1
    }
    CxC()
    {
        var t = GameplayCueArcRope.L50(this.ActorInternal; this.p$o?.[0]);
        e = new UE.TransformDouble;
        t = (e.SetLocation(new UE.VectorDouble(t.X, t.Y, t.Z)); e.SetRotation(new UE.Quat(0, 0, 0, 1)); e.SetScale3D(new UE.VectorDouble(1, 1, 1)), ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), e));
        if (t)
        {
            if (GlobalData_1.GlobalData.IsPlayInEditor && t.SetActorLabel(this.ActorInternal.GetActorLabel() + ":ArcRope"), t.AddComponentByClass(UE.ArcRopeComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "[ArcRope] AddComponentByClass(ArcRopeComponent) 返回空"), ActorSystem_1.ActorSystem.Put("GameplayCueArcRope.CreateFailed", t)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "[ArcRope] ActorSystem.Get 返回空")
    }
    V2v()
    {
        const e = this.S9y;
        if (e)
        {
            const i = this.uO0;
            s = this.GetPath();
            s ? ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.ArcRopeDataAsset; t =>
            {
                i === this.uO0 && this.IsActive && (t?.IsValid() ? e.IsValid() && e === this.S9y && this.H2v(e, t) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "[ArcRope] 加载 ArcRopeDataAsset 失败", ["Path", s]))
            }) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "[ArcRope] CueConfig.Path 未配置 DA 路径", ["CueId";
this.CueConfig.Id])
        }
    }
    H2v(e, t)
    {
        e.ApplyDataAsset(t);
        const i = t.NiagaraEffect?.ToAssetPathName();
        if (i)
        {
            const s = this.uO0;
            ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.NiagaraSystem; t =>
            {
                s === this.uO0 && this.IsActive && (t?.IsValid() && e === this.S9y ? this.M9y = t : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 103, "[ArcRope] 加载 Niagara 失败", ["Path", i]))
            })
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 103, "[ArcRope] DA 未配置 NiagaraEffect", ["CueId";
this.CueConfig.Id])
    }
    cHr()
    {
        var t = this.EntityHandle.Entity;
        let e = void 0;
        i = "";
        var s = t?.GetComponent(36);
        o = t?.GetComponent(3);
        s = (s && o?.IsAutonomousProxy && (e = s.GetCurrentTarget(); i = s.GetCurrentTargetSocketName()), e?.Entity?.Valid || (o = t?.GetComponent(46); e = o?.SkillTarget; i = o?.SkillTargetSocket ?? ""), e?.Entity?.GetComponent(3)?.Actor);
        s?.IsValid() && s !== this.ActorInternal ? (this.FPo = s; this.cdg = i) : (this.FPo = void 0; this.cdg = "")
    }
    w50(t, e)
    {
        var i = t.Mesh;
        if (!i) return t.K2_GetActorLocation();
        let s = e ? FNameUtil_1.FNameUtil.GetDynamicFName(e) : this.p$o?.[1];
        return s && i.DoesSocketExist(s) || (s = CharacterNameDefines_1.CharacterNameDefines.HIT_CASE_NAME);
        i.GetSocketLocation(s)
    }
    static L50(t, e)
    {
        var i = t.Mesh;
        return e && i ? i.GetSocketLocation(e) : t.K2_GetActorLocation()
    }
}
exports.GameplayCueArcRope = GameplayCueArcRope;
//# sourceMappingURL=GameplayCueArcRope.js.map
