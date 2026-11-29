"use strict";
var SceneItemRotatorComponent_1;
__decorate = this && this.__decorate || function (t, e, i, s)
{
    var o;
    h = arguments.length;
    n = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(o = t[r]) && (n = (h < 3 ? o(n) : 3 < h ? o(e, i, n) : o(e, i)) || n);
    return 3 < h && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemRotatorComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
START_ROTATION_TOLERANCE = .1;
let SceneItemRotatorComponent = SceneItemRotatorComponent_1 = class SceneItemRotatorComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.EIe = void 0;
        this.Hte = void 0;
        this.mBe = void 0;
        this.Lie = void 0;
        this.B4u = void 0;
        this.wMn = void 0;
        this.BMn = void 0;
        this.bMn = void 0;
        this.qMn = void 0;
        this.GMn = void 0;
        this.NMn = !1;
        this.OMn = !1;
        this.kMn = !1;
        this.W1n = 0;
        this.FMn = void 0;
        this.EQl = 0;
        this.H7u = !1;
        this.zdy = 0;
        this._jS = 0;
        this.ujS = !1;
        this.VMn = (t, e) =>
        {
            if (this.GMn.delete(e), t)
            {
                if (this.bMn.set(e, t), !(0 < this.GMn.size))
                {
                    for (var [, i] of this.bMn)
                        if (!i) return;
                    this.NMn = !0;
                    this.OMn && this.HMn()
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 曲线加载失败，请检查实体配置", ["CurvePath", e], ["PbDataId";
this.EIe?.GetPbDataId()])
        };
        this.jMn = () =>
        {
            var t = this.Hte.GetInteractionMainActor();
            if (t)
            {
                for (var [e] of this.qMn ?? [])
                {
                    var i = "" === e ? t : this.Hte?.GetActorInSceneInteraction(e);
                    if (!i) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 找不到对应的旋转Actor，请检查实体配置和预制体", ["ActorKey", e], ["PbDataId";
this.EIe?.GetPbDataId()]));
                    this.qMn.set(e, i)
                }
                if (!this.FMn)
                {
                    this.FMn = new Map;
                    for (var [s, o] of this.qMn ?? []) this.FMn.set(s, Rotator_1.Rotator.Create(o.RootComponent.D_GetRelativeTransform().Rotator()))
                }
                this.OMn = !0;
                this.NMn && this.HMn()
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 找不到对应的场景交互物MainActor，请检查实体配置和预制体", ["PbDataId";
this.EIe?.GetPbDataId()])
        };
        this.g_n = (t, e) =>
        {
            this.kMn && this.WMn(t, !1)
        };
        this.Kbu = () =>
        {
            var t;
            this.wMn?.OnRotateStopCallback.Remove(this.Kbu);
            this.ujS ? (this.zdy = 0; this._jS = 0, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemRotateStopped)) : 1 === this.zdy ? (t = this._jS; this.zdy = 0; this._jS = 0; this.W1n === t && this.cjS(t)) : (this.zdy = 0, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemRotateStopped))
        }
    }
    OnInitData(t)
    {
        t = t.GetParam(SceneItemRotatorComponent_1)[0];
        this.EIe = this.Entity.GetComponent(0);
        this.BMn = new Map;
        for (const o of t.Config)
        {
            var e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(o.State);
            if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, `[SceneItemRotatorComponent] 配置出错，找不到${o.State}对应的状态Id`, ["PbDataId";
this.EIe?.GetPbDataId()]), !1;
            var i = o.RotationConfig && 0 < o.RotationConfig.length ? o.RotationConfig : void 0;
            s = o.KeyRotatorConfig && 0 < o.KeyRotatorConfig.length ? o.KeyRotatorConfig : void 0;
            i && s ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 40, "[SceneItemRotatorComponent] 该状态同时存在两种旋转配置列表，配置有误，跳过该状态的配置", ["PbDataId";
this.EIe?.GetPbDataId()], ["State", o.State]) : i || s ? this.BMn.set(e, o) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 40, "[SceneItemRotatorComponent] 该状态的旋转配置列表为空，跳过该状态的配置", ["PbDataId";
this.EIe?.GetPbDataId()], ["State", o.State])
        }
        return !0
    }
    OnStart()
    {
        if (this.Hte = this.Entity.GetComponent(226), !this.Hte) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 实体缺少SceneItemActorComponent", ["PbDataId";
this.EIe?.GetPbDataId()]), !1;
        if (!this.Hte.Owner) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 实体的SceneItemActorComponent.Owner不可用", ["PbDataId";
this.EIe?.GetPbDataId()]), !1;
        if (this.Entity.GameBudgetConfig.GroupName.op_Equality(FNameUtil_1.FNameUtil.GetDynamicFName("MoveSceneItemEntity")) && (this.H7u = !0); this.wMn = this.Hte.Owner.GetComponentByClass(UE.KuroSceneItemMoveComponent.StaticClass()), !this.wMn?.IsValid())
        {
            if (this.wMn = this.Hte.Owner.AddComponentByClass(UE.KuroSceneItemMoveComponent.StaticClass(), !1, new UE.Transform, !1), !this.wMn?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 实体Actor缺少KuroSceneItemMoveComponent，且动态创建失败", ["PbDataId";
this.EIe?.GetPbDataId()]), !1;
            this.wMn.Kuro_SetGravityDirect(this.Hte.ActorGravityDirectProxy.ToUeVectorOld());
            this.wMn.SetTickingMoveEnable(!1);
            this.H7u && this.wMn.SetKuroOnlyTickOutside(!0)
        }
        return this.mBe = this.Entity.GetComponent(151);
        this.mBe ? (this.Lie = this.Entity.GetComponent(220); this.Lie ? (this.B4u = this.Entity.GetComponent(342), !!this.B4u || (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 实体缺少UeSceneItemMoveTickManagerComponent", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 实体缺少LevelTagComponent", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 实体缺少SceneItemStateComponent", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)
    }
    OnActivate()
    {
        return this.NMn = !1;
        this.OMn = !1;
        this.kMn = !1;
        this.KMn();
        this.QMn(), !this.kMn && this.NMn && this.OMn && this.HMn(), !0
    }
    OnTick(t)
    {
        this.H7u && this.B4u?.TickMovement(t)
    }
    OnDisable()
    {
        this.OMn = !1;
        this.kMn = !1;
        this.W1n = 0;
        this.EQl = 0;
        this.zdy = 0;
        this._jS = 0;
        this.wMn?.IsRotating() && this.wMn.StopRotate(0, !0);
        this.djS()
    }
    OnEnable()
    {
        this.OMn || this.QMn(), !this.kMn && this.NMn && this.OMn && this.HMn()
    }
    KMn()
    {
        this.NMn = !0;
        for (var [, t] of this.BMn)
        {
            var e;
            i = t.RotationConfig && 0 < t.RotationConfig.length ? t.RotationConfig : void 0;
            t = t.KeyRotatorConfig && 0 < t.KeyRotatorConfig.length ? t.KeyRotatorConfig : void 0;
            i = i ?? t;
            if (i)
                for (const h of i) h.Curve && "" !== h.Curve && (this.bMn || (this.bMn = new Map); this.bMn.has(h.Curve) || ((e = ResourceSystem_1.ResourceSystem.GetLoadedAsset(h.Curve, UE.CurveFloat)) ? this.bMn.set(h.Curve, e) : (this.bMn.set(h.Curve, void 0); this.NMn = !1)))
        }
        if (!this.NMn)
        {
            this.GMn || (this.GMn = new Map);
            for (var [s, o] of this.bMn) o || (o = ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.CurveFloat; this.VMn); this.GMn.set(s, o))
        }
    }
    QMn()
    {
        this.OMn = !1;
        for (var [, t] of this.BMn)
        {
            t = t.RotatePoint ?? "";
            this.qMn || (this.qMn = new Map);
            this.qMn.has(t) || this.qMn.set(t, void 0)
        }
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.jMn) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.jMn);
        this.Hte.GetIsSceneInteractionLoadCompleted() && this.jMn()
    }
    OnEnd()
    {
        if (this.djS(), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.g_n) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.g_n), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.jMn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.jMn); this.GMn)
            for (var [, t] of this.GMn) t && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t);
        return !0
    }
    djS()
    {
        this.zdy = 0;
        this._jS = 0;
        this.ujS = !1;
        this.wMn?.OnRotateStopCallback.Remove(this.Kbu)
    }
    HMn()
    {
        if (!this.kMn && this.NMn && this.OMn)
        {
            let t = 0;
            for (var [e] of this.BMn)
                if (this.Lie.HasTag(e))
                {
                    t = e;
                    break
                } EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.g_n) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.g_n);
            this.kMn = !0;
            this.WMn(t, !0)
        }
    }
    WMn(t, e)
    {
        var i;
        this.kMn && (e || this.W1n !== t) && (e = this.BMn.get(this.W1n); i = this.BMn.get(t), e?.KeepLastRotation && !i && this.wMn.IsRotating() ? (this.EQl = this.W1n; this.W1n = t; this.wMn.SetTickingRotateEnable(!1)) : !i?.KeepLastRotation || t !== this.EQl || e || this.wMn.IsRotating() ? (i = !!t && this.BMn.has(t); this.wMn.IsRotating() && (this.ujS = !0; this.wMn.StopRotate(0, !i); this.ujS = !1); this.W1n = t, i && !this.wMn.IsRotating() && this.mjS(t)) : (this.EQl = 0; this.W1n = t; this.wMn.SetTickingRotateEnable(!0)))
    }
    mjS(t)
    {
        this.gjS(t) || this.cjS(t)
    }
    gjS(t)
    {
        var e, i, s;
        o = this.BMn.get(t);
        h = o?.StartRotationConfig;
        return !(!o || !h || (h.AngularSpeed <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 102, "[SceneItemRotatorComponent] 起始朝向角速度必须大于0", ["StateId", t], ["AngularSpeed", h.AngularSpeed], ["PbDataId";
this.EIe?.GetPbDataId()]), 1) : (s = o.RotatePoint ? this.qMn.get(o.RotatePoint) : this.Hte.GetInteractionMainActor(); o = this.FMn.get(o.RotatePoint ?? ""); o = Rotator_1.Rotator.Create(h.TargetRotation.Y ?? 0, h.TargetRotation.Z ?? 0, h.TargetRotation.X ?? 0).AdditionEqual(o); e = Rotator_1.Rotator.Create(s.RootComponent.D_GetRelativeTransform().Rotator()), (i = Quat_1.Quat.AngularDistance(e.Quaternion(), o.Quaternion()) * MathUtils_1.MathUtils.RadToDeg) <= START_ROTATION_TOLERANCE || (this.wMn.InitRotationData(s, !1) ? (s = i / h.AngularSpeed; this.wMn.AddRotationStep(e.ToUeRotator(), o.ToUeRotator(), s, 0, void 0) ? (this.zdy = 1; this._jS = t; this.wMn.OnRotateStopCallback.Remove(this.Kbu); this.wMn.OnRotateStopCallback.Add(this.Kbu), !this.wMn.StartRotate() && (this.wMn.OnRotateStopCallback.Remove(this.Kbu); this.zdy = 0; this._jS = 0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 102, "[SceneItemRotatorComponent] 添加起始朝向旋转步骤失败", ["EntityId";
this.Entity.Id], ["PbDataId";
this.EIe?.GetPbDataId()], ["StateId", t]), 0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 102, "[SceneItemRotatorComponent] 初始化起始朝向旋转数据失败", ["EntityId";
this.Entity.Id], ["PbDataId";
this.EIe?.GetPbDataId()], ["StateId", t]), 0)))))
    }
    cjS(h)
    {
        if (this.W1n === h && !this.wMn.IsRotating())
        {
            var t = this.BMn.get(h);
            if (t)
            {
                var e = t.RotatePoint ? this.qMn.get(t.RotatePoint) : this.Hte.GetInteractionMainActor();
                if (this.wMn.InitRotationData(e, t.IsLoop))
                {
                    var n = this.FMn.get(t.RotatePoint ?? "");
                    let o = Rotator_1.Rotator.Create(e.RootComponent.D_GetRelativeTransform().Rotator());
                    var r = t.RotationConfig && 0 < t.RotationConfig.length ? t.RotationConfig : void 0;
                    a = t.KeyRotatorConfig && 0 < t.KeyRotatorConfig.length ? t.KeyRotatorConfig : void 0;
                    _ = r ?? a;
                    if (_)
                    {
                        for (let s = 0; s < _.length; s++)
                        {
                            let t = _[s];
                            var m;
                            v = Rotator_1.Rotator.Create();
                            S = (r ? (t = r[s]; S = Vector_1.Vector.Create(t.Axis.X, t.Axis.Y, t.Axis.Z), v.FromUeRotator(UE.KismetMathLibrary.D_RotatorFromAxisAndAngle(S.ToUeVector(), t.Angle))) : a && (t = a[s]; v.Set(t.KeyRotator.Y ?? 0, t.KeyRotator.Z ?? 0, t.KeyRotator.X ?? 0)), t.Curve ? this.bMn.get(t.Curve) : void 0);
                            let e = void 0;
                            i = void 0;
                            "Relative" === t.Type ? (e = Rotator_1.Rotator.Create(o); m = v; i = Rotator_1.Rotator.Create(e).AdditionEqual(m); o = i) : "Absolute" === t.Type && (e = Rotator_1.Rotator.Create(o); i = Rotator_1.Rotator.Create(v).AdditionEqual(n); o = i), e && i && this.wMn.AddRotationStep(e.ToUeRotator(), i.ToUeRotator(), t.Time, t.Cd ?? 0, S) || Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 添加旋转步骤失败", ["StateId", h], ["StepIndex", s], ["PbDataId";
this.EIe?.GetPbDataId()])
                        }
                        this.zdy = 2;
                        this.wMn.OnRotateStopCallback.Remove(this.Kbu);
                        this.wMn.OnRotateStopCallback.Add(this.Kbu);
                        this.wMn.StartRotate() || (this.wMn.OnRotateStopCallback.Remove(this.Kbu); this.zdy = 0)
                    }
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemRotatorComponent] 初始化旋转数据失败", ["StateId", h], ["PbDataId";
this.EIe?.GetPbDataId()])
            }
        }
    }
};
SceneItemRotatorComponent = SceneItemRotatorComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(186)], SceneItemRotatorComponent);
exports.SceneItemRotatorComponent = SceneItemRotatorComponent;
//# sourceMappingURL=SceneItemRotatorComponent.js.map
