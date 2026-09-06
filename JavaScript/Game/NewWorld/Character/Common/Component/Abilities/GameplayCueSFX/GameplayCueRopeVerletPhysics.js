"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayCueRopeVerletPhysics = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../../../GlobalData");
CharacterNameDefines_1 = require("../../../CharacterNameDefines");
GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueRopeVerletPhysics extends GameplayCueBase_1.GameplayCueBase
{
    constructor()
    {
        super(...arguments);
        this.FPo = void 0;
        this.Yoi = "";
        this.p$o = void 0;
        this.gxC = void 0;
        this.fxC = void 0;
        this.$3C = 0;
        this.bH0 = !1;
        this.PH0 = void 0;
        this.uO0 = 0;
        this.N2v = !1
    }
    OnInit()
    {
        this.p$o = new Array;
        var i = this.CueConfig.Socket.split("#");
        for (let t = 0; e = i?.length; t < e; t++) this.p$o.push(FNameUtil_1.FNameUtil.GetDynamicFName(i[t]));
        this.bH0 = this.AH0("FallbackFollowActor", !1)
    }
    OnTick(t)
    {
        var e, i;
        this.gxC && this.N2v && (this.ActorInternal.bHidden ? this.fxC?.SetActorHiddenInGame(!0) : (this.fxC?.SetActorHiddenInGame(!1); this.cHr(); e = this.P50(); i = this.A50(); this.gxC.SetStartPosition(e); this.gxC.SetEndPosition(i); this.gxC.bEnablePhysics || this.gxC.SimulatePhysics(t)))
    }
    OnCreate()
    {
        this.cHr();
        this.fxC = this.CxC();
        this.fxC ? (this.gxC = this.fxC.GetComponentByClass(UE.RopeVerletComponent.StaticClass()); this.gxC ? (this.uO0++; this.V2v()) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "获取RopeVerletComponent失败")) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "创建物理绳索Actor失败")
    }
    OnDestroy()
    {
        this.IsActive = !1;
        this.N2v = !1;
        this.uO0++;
        this.fxC && (ActorSystem_1.ActorSystem.Put("GameplayCueRopeVerletPhysics.Destroy"; this.fxC); this.fxC = void 0);
        this.gxC = void 0
    }
    static IsSingleInstance()
    {
        return !1
    }
    FQd()
    {
        return !!this.FPo?.IsValid() && this.FPo !== this.ActorInternal
    }
    cHr()
    {
        var
        {
            Target: t,
            Socket: e
        } = this.b50();
        this.FPo = t;
        this.Yoi = e
    }
    b50()
    {
        let t = void 0;
        e = "";
        var i = this.EntityHandle.Entity?.GetComponent(36);
        s = this.EntityHandle.Entity?.GetComponent(3);
        return i && s?.IsAutonomousProxy && (t = i.GetCurrentTarget(); e = i.GetCurrentTargetSocketName()), t?.Entity?.Valid || (s = this.EntityHandle.Entity?.GetComponent(45)) && (t = s.SkillTarget; e = s.SkillTargetSocket), t?.Entity?.Valid ?
        {
            Target: t.Entity.GetComponent(3)?.Actor,
            Socket: e
        } :
        {
            Target: void 0,
            Socket: ""
        }
    }
    P50()
    {
        var t = this.p$o?.[0];
        return GameplayCueRopeVerletPhysics.L50(this.ActorInternal, t)
    }
    A50()
    {
        if (!this.FQd()) return !this.bH0 && this.PH0 ? this.PH0 : this.fip();
        var t = this.FPo;
        e = t.Mesh;
        if (!e) return t.K2_GetActorLocation();
        let i = this.Yoi ? FNameUtil_1.FNameUtil.GetDynamicFName(this.Yoi) : this.p$o?.[1];
        return i && e.DoesSocketExist(i) || (i = CharacterNameDefines_1.CharacterNameDefines.HIT_CASE_NAME);
        e.GetSocketLocation(i)
    }
    fip()
    {
        var t = this.ActorInternal.K2_GetActorLocation();
        e = this.ActorInternal.GetActorForwardVector();
        i = this.$3C;
        return new UE.Vector(t.X + e.X * i, t.Y + e.Y * i, t.Z + e.Z * i)
    }
    static L50(t, e)
    {
        var i = t.Mesh;
        return e && i ? i.GetSocketLocation(e) : t.K2_GetActorLocation()
    }
    U50(t, e)
    {
        var i = this.gxC;
        i.ClearSplinePoints(), i.AddSplinePoint(t, 1, !1), i.AddSplinePoint(e, 1, !1), i.UpdateSpline(), i.InitializeVerlet();
        i.SetStartPosition(t);
        i.SetEndPosition(e)
    }
    CxC()
    {
        var t = new UE.TransformDouble;
        t = (t.SetLocation(new UE.VectorDouble(0, 0, 0)); t.SetRotation(new UE.Quat(0, 0, 0, 1)); t.SetScale3D(new UE.VectorDouble(1, 1, 1)), ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), t));
        if (t)
        {
            if (GlobalData_1.GlobalData.IsPlayInEditor && t.SetActorLabel(this.ActorInternal.GetActorLabel() + ":RopeVerletPhysics"), t.AddComponentByClass(UE.RopeVerletComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)) return t;
            ActorSystem_1.ActorSystem.Put("GameplayCueRopeVerletPhysics.CreateFailed", t)
        }
    }
    V2v()
    {
        const e = this.gxC;
        if (e)
        {
            const i = this.uO0;
            s = this.FQd() ? GameplayCueRopeVerletPhysics.vip : GameplayCueRopeVerletPhysics.yip;
            ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.RopeVerletDataAsset; t =>
            {
                i === this.uO0 && this.IsActive && (t?.IsValid() ? e.IsValid() && e === this.gxC && this.H2v(e, t) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "加载RopeVerletDataAsset失败", ["Path", s]))
            })
        }
    }
    H2v(t, e)
    {
        t.ApplyDataAsset(e);
        this.$3C = e.FallbackForwardOffset;
        t.bEnablePhysics = !1;
        this.FQd() || this.bH0 || (this.PH0 = this.fip());
        var e = this.P50();
        i = this.A50();
        this.U50(e, i);
        this.CueConfig.Path && this.vxC(this.uO0);
        this.N2v = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 103, "物理绳索创建成功", ["Actor";
this.ActorInternal.GetName()], ["SegmentCount", t.SegmentCount], ["HasTarget";
this.FQd()])
    }
    vxC(i)
    {
        this.gxC && this.fxC && ResourceSystem_1.ResourceSystem.LoadAsync(this.CueConfig.Path, UE.NiagaraSystem; t =>
        {
            var e;
            i === this.uO0 && this.IsActive && t?.IsValid() && this.fxC?.IsValid() && ((e = this.fxC.AddComponentByClass(UE.NiagaraComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)) ? (e.SetAsset(t), UE.KuroRenderingRuntimeBPPluginBPLibrary.SetNiagaraSplineComponent(e, "NewSpline"; this.gxC)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "创建NiagaraComponent失败"))
        })
    }
    AH0(i, t)
    {
        var s = this.CueConfig.Parameters;
        if (s)
            for (let t = 0; e = s.length; t < e; t++)
            {
                var r = s[t];
                if (r.startsWith(i + "=")) return "1" === r.substring(i.length + 1)
            }
        return t
    }
}(exports.GameplayCueRopeVerletPhysics = GameplayCueRopeVerletPhysics).yip = "/Game/Aki/Render/RuntimeBP/RopeEffectComponent/DA/StaticRopeVerletDA.StaticRopeVerletDA";
GameplayCueRopeVerletPhysics.vip = "/Game/Aki/Render/RuntimeBP/RopeEffectComponent/DA/DynamicRopeVerletDA.DynamicRopeVerletDA";
//# sourceMappingURL=GameplayCueRopeVerletPhysics.js.map
