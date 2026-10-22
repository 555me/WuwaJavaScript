"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var o;
    h = arguments.length;
    f = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) f = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(o = t[n]) && (f = (h < 3 ? o(f) : 3 < h ? o(e, i, f) : o(e, i)) || f);
    return 3 < h && f && Object.defineProperty(e, i, f), f
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiModelEffectComponent = exports.UiModelEffectPlayContext = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../GlobalData");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelComponentBase_1 = require("../UiModelComponentBase");
UiModelComponentInterface_1 = require("../UiModelComponentInterface");
UiModelLoadComponent_1 = require("./UiModelLoadComponent");
class UiModelEffectPlayContext
{
    constructor()
    {
        this.EffectPath = void 0;
        this.Transform = MathUtils_1.MathUtils.DefaultTransformDouble;
        this.AttachTargetComponent = void 0;
        this.Attached = !0;
        this.AttachLocationOnly = !1;
        this.SocketName = FNameUtil_1.FNameUtil.EMPTY;
        this.IsForceShow = !0;
        this.Location = Vector_1.Vector.ZeroVectorDouble;
        this.Rotator = Rotator_1.Rotator.ZeroRotator;
        this.Scale = Vector_1.Vector.OneVectorDouble;
        this.LocationRule = 0;
        this.RotationRule = 0;
        this.ScaleRule = 0;
        this.EffectType = 1;
        this.Callback = void 0
    }
    Reset()
    {
        this.EffectPath = void 0;
        this.Transform = MathUtils_1.MathUtils.DefaultTransformDouble;
        this.AttachTargetComponent = void 0;
        this.Attached = !0;
        this.AttachLocationOnly = !1;
        this.SocketName = FNameUtil_1.FNameUtil.EMPTY;
        this.IsForceShow = !0;
        this.Location = Vector_1.Vector.ZeroVectorDouble;
        this.Rotator = Rotator_1.Rotator.ZeroRotator;
        this.Scale = Vector_1.Vector.OneVectorDouble;
        this.LocationRule = 0;
        this.RotationRule = 0;
        this.ScaleRule = 0;
        this.EffectType = 1;
        this.Callback = void 0
    }
}
exports.UiModelEffectPlayContext = UiModelEffectPlayContext;
let UiModelEffectComponent = class UiModelEffectComponent extends UiModelComponentBase_1.UiModelComponentBase
{
    constructor()
    {
        super(...arguments);
        this.NeedSetUiScale = !1;
        this.led = new Set;
        this.Ywr = new Map;
        this.MOM = new Set;
        this.Jwr = void 0;
        this.rb1 = void 0;
        this.HDy = void 0;
        this.Vnp = new Map;
        this.k3M = new Map;
        this.Zla = !0;
        this.e1a = .5;
        this.t1a = .5;
        this.G3M = t =>
        {
            this.O3M(t)
        };
        this.OnAnsBegin = t =>
        {
            this.PlayEffectByAnsContext(t)
        };
        this.OnAnsPreHide = t =>
        {
            var e = this.Ywr.get(t);
            e && (EffectSystem_1.EffectSystem.SetEffectHidden(e, !0); this.MOM.add(t))
        };
        this.OnAnsPreHideRevert = t =>
        {
            this.MOM.delete(t) && (t = this.Ywr.get(t)) && EffectSystem_1.EffectSystem.SetEffectHidden(t, !this.Zla)
        };
        this.OnAnsEnd = t =>
        {
            var e = t.EffectContext.AnsSlotName;
            !e || e.op_Equality(FNameUtil_1.FNameUtil.NONE) || this.EBd(t) || this.HideEffectByAnsContext(t);
            this.StopEffectByAnsContext(t)
        }
    }
    OnInit()
    {
        this.Jwr = this.Owner.CheckGetComponent(6);
        this.rb1 = this.Owner.CheckGetComponent(0);
        this.HDy = this.Owner.GetComponentByCtor(UiModelLoadComponent_1.UiModelLoadComponent)
    }
    OnTick(t)
    {
        if (this.NeedSetUiScale && 0 !== this.Vnp.size)
        {
            const s = [];
            this.Vnp.forEach((t, e) =>
            {
                var i;
                EffectSystem_1.EffectSystem.IsValid(e) ? (i = EffectSystem_1.EffectSystem.GetSureNiagaraComponent(e)) && t && t.IsValid() && (t = t.K2_GetComponentScale().X; i.SetNiagaraVariableFloat("UiScale", t)) : s.push(e)
            });
            for (const e of s) this.Vnp.delete(e)
        }
    }
    OnStart()
    {
        this.Jwr?.RegisterAnsTrigger("UiEffectAnsContext"; this.OnAnsBegin; this.OnAnsEnd; this.OnAnsPreHide; this.OnAnsPreHideRevert), ControllerHolder_1.ControllerHolder.UiModelEffectController.SetEffectAdditionTimeScaleEnable(!0; this.Owner.Id);
        this.NeedTick = !0
    }
    OnEnd()
    {
        ControllerHolder_1.ControllerHolder.UiModelEffectController.SetEffectAdditionTimeScaleEnable(!1; this.Owner.Id);
        this.DestroyAllEffect()
    }
    OnModelVisibleChange(t)
    {
        var e = this.rb1.GetDitherEffectValue();
        t && !this.Zla && e > this.e1a && (this.Zla = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "可见性变化-显示特效"); this.SetAllEffectShowState(this.Zla)), !t && this.Zla && (this.Zla = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "可见性变化-隐藏特效"); this.SetAllEffectShowState(this.Zla)), t ? this.VCm() : this.jCm()
    }
    OnModelDitherEffectChange(t)
    {
        var e = this.rb1.GetVisible();
        t > this.e1a && !this.Zla && e && (this.Zla = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "Dither变化-显示特效"); this.SetAllEffectShowState(this.Zla)), t < this.t1a && this.Zla && (this.Zla = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "Dither变化-隐藏特效"); this.SetAllEffectShowState(this.Zla))
    }
    OnModelPlanarReflectionRenderOffsetChange(e, i)
    {
        this.led.forEach(t =>
        {
            this.T3S(t, e, i)
        })
    }
    T3S(t, e, i)
    {
        t = EffectSystem_1.EffectSystem.GetSureEffectActor(t);
        if (t?.IsValid())
        {
            var s = t.K2_GetComponentsByClass(UE.PrimitiveComponent.StaticClass());
            for (let t = 0; t < s.Num(); t++)
            {
                var o = s.Get(t);
                o?.IsValid() && o.SetPlanarReflectionRenderOffset(e, i)
            }
        }
    }
    PWy(t)
    {
        var e = this.rb1?.GetPlanarReflectionRenderOffsetEnabled();
        void 0 !== e && this.T3S(t, e; this.rb1?.GetPlanarReflectionRenderOffset())
    }
    q3M()
    {
        return UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("BP_UIShowRoom"), 1)?.PlanarReflection
    }
    F3M(t, e)
    {
        var i, s;
        void 0 !== e && ConfigManager_1.ConfigManager.CommonConfig.GetUiModelEffectReflectionBlacklist().has(e) && (i = EffectSystem_1.EffectSystem.GetSureEffectActor(t); s = this.q3M(), i?.IsValid()) && s && (s.HiddenActors.Contains(i) || s.HiddenActors.Add(i); this.k3M.set(t, i), EffectSystem_1.EffectSystem.AddFinishCallback(t; this.G3M), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("UiModel", 99, "特效命中镜面反射黑名单", ["effectPath", e], ["handle", t])
    }
    O3M(t)
    {
        var e = this.k3M.get(t);
        e && (this.k3M.delete(t); t = this.q3M()) && 0 <= (e = t.HiddenActors.FindIndex(e)) && t.HiddenActors.RemoveAt(e)
    }
    N3M()
    {
        if (0 !== this.k3M.size)
        {
            const e = this.q3M();
            e && this.k3M.forEach(t =>
            {
                t = e.HiddenActors.FindIndex(t);
                0 <= t && e.HiddenActors.RemoveAt(t)
            });
            this.k3M.clear()
        }
    }
    PlayEffectOnRoot(t, e, i, s)
    {
        this.PlayEffectByPath(t, e, i, !0, !1, Vector_1.Vector.ZeroVectorDouble, Rotator_1.Rotator.ZeroRotator, Vector_1.Vector.OneVectorDouble, s)
    }
    PlayEffectByPath(i, s, o, h, f, n, r, a, l, t, c)
    {
        t = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, i, "[RoleAnimStateEffectManager.PlayEffect]", t || new EffectContext_1.EffectContext(void 0, s), 1; t =>
        {
            var e;
            i = EffectSystem_1.EffectSystem.GetEffectActor(t);
            i && i.IsValid() && (h && !f ? (i.K2_AttachToComponent(s, o, 0, 0, 0, !1); e = new UE.TransformDouble(r, n, a), i.D_K2_SetActorRelativeTransform(e, !1, void 0, !0)) : (e = s.D_GetSocketTransform(o, 0), i.D_K2_SetActorLocationAndRotation(e.TransformPosition(n), e.TransformRotation(r.Quaternion()).Rotator(), !1, void 0, !0), i.D_SetActorScale3D(a)); i.SetActorHiddenInGame(!this.Zla && !l); this.NeedSetUiScale) && this.Vnp.set(t, s)
        }, (t, e) =>
        {
            5 === t && (this.F3M(e, i); this.PWy(e)), c?.(t, e)
        });
        return EffectSystem_1.EffectSystem.IsValid(t) && (this.led.add(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("UiModel", 99, "播放特效(ByPath)", ["effectPath", i], ["handle", t]), t
    }
    PlayEffectByContext(s)
    {
        var t = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, s.Transform, s.EffectPath, "[RoleAnimStateEffectManager.PlayEffect]", new EffectContext_1.EffectContext(void 0, s.AttachTargetComponent), s.EffectType; t =>
        {
            var e;
            i = EffectSystem_1.EffectSystem.GetEffectActor(t);
            i && i.IsValid() && (s.Attached && !s.AttachLocationOnly ? (i.K2_AttachToComponent(s.AttachTargetComponent, s.SocketName, s.LocationRule, s.RotationRule, s.ScaleRule, !1); e = new UE.TransformDouble(s.Rotator, s.Location, s.Scale), i.D_K2_SetActorRelativeTransform(e, !1, void 0, !0)) : (e = s.AttachTargetComponent.D_GetSocketTransform(s.SocketName, 0), i.D_K2_SetActorLocationAndRotation(e.TransformPosition(s.Location), e.TransformRotation(s.Rotator.Quaternion()).Rotator(), !1, void 0, !0), i.D_SetActorScale3D(s.Scale)); i.SetActorHiddenInGame(!this.Zla && !s.IsForceShow); this.NeedSetUiScale) && s.AttachTargetComponent && this.Vnp.set(t, s.AttachTargetComponent)
        }, (t, e) =>
        {
            5 === t && (this.F3M(e, s.EffectPath); this.PWy(e)), s.Callback?.(t, e)
        });
        return EffectSystem_1.EffectSystem.IsValid(t) && (this.led.add(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("UiModel", 99, "播放特效(ByContext)", ["effectPath", s.EffectPath], ["handle", t]), t
    }
    PlayEffectByAnsContext(t)
    {
        var e;
        this.Ywr.has(t) || t.PlayOnEnd || ((e = (this.HDy?.GetReplaceEffectMap())?.get(t.EffectPath) ?? t.EffectPath) !== t.EffectPath && Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "播放特效路径替换(AnsContext)", ["old", t.EffectPath], ["new", e]); e = this.PlayEffectByPath(e, t.MeshComponent, t.Socket, t.Attached, t.AttachLocationOnly, t.Location, t.Rotation, t.Scale, !1, t.EffectContext), t.OnEffectSpawn && t.OnEffectSpawn(t.MeshComponent, e); this.Ywr.set(t, e); t.Handle = e)
    }
    StopEffectByAnsContext(t)
    {
        var e;
        t.PlayOnEnd ? ((e = (this.HDy?.GetReplaceEffectMap())?.get(t.EffectPath) ?? t.EffectPath) !== t.EffectPath && Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "播放特效路径替换(PlayOnEnd)", ["old", t.EffectPath], ["new", e]); this.PlayEffectByPath(e, t.MeshComponent, t.Socket, t.Attached, t.AttachLocationOnly, t.Location, t.Rotation, t.Scale, !1, t.EffectContext)) : ((e = this.Ywr.get(t)) && (this.StopEffect(e, t.FasterStop); this.Ywr.delete(t)); this.MOM.delete(t))
    }
    HideEffectByAnsContext(t)
    {
        t = this.Ywr.get(t);
        t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "隐藏Ans特效", ["handle", t]), EffectSystem_1.EffectSystem.SetEffectHidden(t, !0))
    }
    DestroyAllEffect()
    {
        this.N3M();
        this.led && 0 !== this.led.size && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "销毁全部特效", ["effectCount";
this.led.size], ["handles", [...this.led]]); this.led.forEach(t =>
        {
            EffectSystem_1.EffectSystem.IsValid(t) && (EffectSystem_1.EffectSystem.SetEffectHidden(t, !0), EffectSystem_1.EffectSystem.StopEffectById(t, "[RoleAnimStateEffectManager.RecycleEffect]", !0))
        }); this.led.clear(); this.Ywr.clear(); this.MOM.clear(); this.Vnp.clear())
    }
    SetAllEffectShowState(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "设置全部特效显示状态", ["state", e], ["effectCount";
this.led.size], ["handles", [...this.led]]);
        this.led.forEach(t =>
        {
            EffectSystem_1.EffectSystem.SetEffectHidden(t, !e)
        })
    }
    VCm()
    {
        this.led.forEach(t =>
        {
            EffectSystem_1.EffectSystem.SetAdditionTimeScale(21, t, 1)
        })
    }
    jCm()
    {
        this.led.forEach(t =>
        {
            EffectSystem_1.EffectSystem.SetAdditionTimeScale(21, t, 0)
        })
    }
    StopEffect(t; e = !0)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "停止特效", ["handle", t], ["bFastStop", e]), EffectSystem_1.EffectSystem.IsValid(t) && (EffectSystem_1.EffectSystem.StopEffectById(t, "[RoleAnimStateEffectManager.StopEffect]", e), !e) || (this.led.delete(t); this.O3M(t));
        this.Vnp.delete(t)
    }
    EBd(t)
    {
        var e = t.EffectContext.AnsSlotName;
        if (void 0 !== e && !e.op_Equality(FNameUtil_1.FNameUtil.NONE))
            for (const s of this.Jwr.GetAnsContextSet("UiEffectAnsContext").AnsContextSet)
                if (s !== t)
                {
                    var i = s;
                    if (0 < i.ExistCount && i.EffectContext.AnsSlotName && i.EffectContext.AnsSlotName.op_Equality(e)) return !0
                } return !1
    }
};
UiModelEffectComponent = __decorate([(0, UiModelComponentInterface_1.RegisterUiModelComponentImplements)(0, 1, 3), (0, UiModelComponentDefine_1.RegisterUiModelComponent)(4)], UiModelEffectComponent);
exports.UiModelEffectComponent = UiModelEffectComponent;
//# sourceMappingURL=UiModelEffectComponent.js.map
