"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PilotThrowController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    EffectContext_1 = require("../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    GlobalData_1 = require("../../GlobalData"),
    GameSplineUtils_1 = require("../../LevelGamePlay/Common/GameSplineUtils"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    PILOT_AUTO_THROW_SKILL_ID = 210043;
class PilotThrowController extends ControllerBase_1.ControllerBase {
    static EnterInteractHookPoint(t, e, o) {
        let r = !0;
        ModelManager_1.ModelManager.PilotThrowModel.InitInteractInfo(t, e, o);
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)?.Entity;
        if (e) {
            o = e.GetComponent(88)?.GetHookInteractConfig();
            if (o) {
                var t = o.AutoThrowType,
                    i = o.TargetList;
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("PilotThrow", 31, "[PilotThrowController] EnterInteractHookPoint ", ["autoLaunchType", t], ["targetList.length", i.length]), t && 1 === i.length) {
                    var i = Vector_1.Vector.Create(i[0].Position.X ?? 0, i[0].Position.Y ?? 0, i[0].Position.Z ?? 0),
                        e = Vector_1.Vector.Create(e.GetComponent(1)?.ActorLocationProxy),
                        l = o?.FlySpeed ?? ModelManager_1.ModelManager.PilotThrowModel.Setting.初速度,
                        a = o?.Gravity ?? ModelManager_1.ModelManager.PilotThrowModel.Setting.重力加速度,
                        t = this.Fxf(e, i, a, l, t);
                    if (t) {
                        ModelManager_1.ModelManager.PilotThrowModel.LaunchDirection.DeepCopy(t), ModelManager_1.ModelManager.PilotThrowModel.LaunchSpeed = l, ModelManager_1.ModelManager.PilotThrowModel.LaunchGravity = a, ModelManager_1.ModelManager.PilotThrowModel.NeedMotorRide = o.IsAutoRide ?? !1, ModelManager_1.ModelManager.PilotThrowModel.DisableInterrupt = o.DisableInterrupt ?? !1;
                        t = Vector_1.Vector.Create(), l = (t.DeepCopy(i), t.SubtractionEqual(e), t.Normalize(), ModelManager_1.ModelManager.PilotThrowModel.ForceLookDir = t, ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity);
                        if (!l || !l.Entity) return void(Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "PilotThrowController.EnterInteractHookPoint:当前编队实体为空"));
                        l.Entity.GetComponent(41).BeginSkillAsync(PILOT_AUTO_THROW_SKILL_ID), TimerSystem_1.TimerSystem.Delay(() => {
                            this.RequestChangePilotState(!0)
                        }, ModelManager_1.ModelManager.PilotThrowModel.Setting.自动投掷转状态延迟 * TimeUtil_1.TimeUtil.InverseMillisecond), r = !1
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "[PilotThrowController] EnterInteractHookPoint CalculateLaunchAngle result is null")
                }
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "[PilotThrowController] EnterInteractHookPoint hookPointConfig is null");
        ModelManager_1.ModelManager.PilotThrowModel.CurrentInRangePoint = void 0, r && TimerSystem_1.TimerSystem.Delay(() => {
            UiManager_1.UiManager.OpenView("PilotThrowView")
        }, 1e3)
    }
    static get ProjectileSpline() {
        return this.msr
    }
    static GenerateProjectilePoints() {
        this.hsr || (this.hsr = UE.NewArray(UE.VectorDouble));
        var t, e, o = ModelManager_1.ModelManager.PilotThrowModel.Setting;
        o ? (e = GameSplineUtils_1.GameSplineUtils.GenerateGuideEffect(ControllerHolder_1.ControllerHolder.CameraController.CameraLocation, this.hsr, o.样条特效.ToAssetPathName())) ? (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) && t.Entity ? (this.usr = e.EffectHandle, this.csr = e.SplineActor, this.msr = e.SplineComp, this.dsr = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, o.终点特效.ToAssetPathName(), "[PilotThrowController] FinalDestinationEffectHandle", new EffectContext_1.EffectContext(t.Entity.Id)), e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(ModelManager_1.ModelManager.PilotThrowModel.GetCurrentInteractHookPoint())?.Entity?.GetComponent(88)?.GetHookInteractConfig(), ModelManager_1.ModelManager.PilotThrowModel.LaunchSpeed = e?.FlySpeed ?? o.初速度, ModelManager_1.ModelManager.PilotThrowModel.LaunchGravity = e?.Gravity ?? o.重力加速度, ModelManager_1.ModelManager.PilotThrowModel.NeedMotorRide = e?.IsAutoRide ?? !1, ModelManager_1.ModelManager.PilotThrowModel.DisableInterrupt = e?.DisableInterrupt ?? !1, this.ResumeTick()) : Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "[PilotThrowController] GenerateProjectilePoints currentEntity is null") : Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "[PilotThrowController] GenerateProjectilePoints projectileSpine is null") : Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "[PilotThrowController] GenerateProjectilePoints setting is null")
    }
    static ClearProjectilePoints() {
        this.usr && EffectSystem_1.EffectSystem.IsValid(this.usr) && (EffectSystem_1.EffectSystem.StopEffectById(this.usr, "[PortalController] ClearProjectilePoints", !0), this.usr = void 0), this.dsr && EffectSystem_1.EffectSystem.IsValid(this.dsr) && (EffectSystem_1.EffectSystem.StopEffectById(this.dsr, "[PortalController] ClearProjectilePoints", !0), this.dsr = void 0), this.csr && this.csr.IsValid() && (ActorSystem_1.ActorSystem.Put("PilotThrowController.ClearProjectilePoints", this.csr), this.csr = void 0, this.msr = void 0), this.PauseTick()
    }
    static psr() {
        if (this.msr) {
            var t = ModelManager_1.ModelManager.PilotThrowModel.Setting;
            if (t) {
                var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                if (e && e.Entity) {
                    e = e.Entity.GetComponent(3);
                    if (e && e.Owner && e.Owner.IsValid()) {
                        var o = ModelManager_1.ModelManager.PilotThrowModel.GetCurrentInteractHookPoint(),
                            o = (ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o)?.Entity)?.GetComponent(88)?.GetHookInteractConfig();
                        if (o) {
                            var r = o.Gravity ?? t.重力加速度,
                                o = o.FlySpeed ?? t.初速度,
                                i = Vector_1.Vector.Create(e.ActorLocationProxy),
                                l = Vector_1.Vector.Create(),
                                l = (l.FromUeVector(e.ActorTransform.TransformVector(t.抛物线起点偏移)), i.AdditionEqual(l), this.kWm.Set(0, 0, 0), this.qWm.DeepCopy(ControllerHolder_1.ControllerHolder.CameraController.CameraRotator), this.OWm || (this.OWm = Rotator_1.Rotator.Create(t.初速度仰角, 0, 0)), MathUtils_1.MathUtils.ComposeRotator(this.OWm, this.qWm, MathUtils_1.MathUtils.CommonTempRotator), MathUtils_1.MathUtils.CommonTempRotator.Vector(this.kWm), this.kWm.Normalize(), ModelManager_1.ModelManager.PilotThrowModel.LaunchDirection.DeepCopy(this.kWm), this.kWm.MultiplyEqual(o), this.GWm || (this.GWm = UE.NewArray(UE.BuiltinByte), this.GWm.Add(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), this.GWm.Add(QueryTypeDefine_1.KuroObjectTypeQuery.Destructible), this.GWm.Add(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet)), this.FWm || (this.FWm = new UE.PredictProjectilePathParams), UE.KismetMathLibrary.WD_WorldToLocal(GlobalData_1.GlobalData.World, i.ToUeVector())),
                                o = (this.FWm.StartLocation = l, this.FWm.LaunchVelocity = this.kWm.ToUeVectorOld(), this.FWm.bTraceWithCollision = !0, this.FWm.ProjectileRadius = t.射线检测半径, this.FWm.ObjectTypes = this.GWm, this.FWm.bTraceComplex = !1, this.FWm.DrawDebugType = t.DebugMode ? 2 : 0, this.FWm.DrawDebugTime = .1, this.FWm.MaxSimTime = 40, this.FWm.SimFrequency = 3, this.FWm.OverrideGravityZ = r, UE.NewArray(UE.Actor)),
                                r = (o.Add(e.Owner), this.FWm.ActorsToIgnore = o, this.NWm || (this.NWm = (0, puerts_1.$ref)(new UE.PredictProjectilePathResult)), UE.GameplayStatics.Blueprint_PredictProjectilePath_Advanced(GlobalData_1.GlobalData.World, this.FWm, this.NWm)),
                                a = (0, puerts_1.$unref)(this.NWm).PathData,
                                n = (this.hsr ? this.hsr.Empty() : this.hsr = UE.NewArray(UE.VectorDouble), new UE.VectorDouble(l));
                            for (let e = 0; e < a.Num(); e++) {
                                let t = new UE.VectorDouble(a.Get(e).Location);
                                t = t.op_Subtraction(n), this.hsr.Add(t)
                            }
                            this.msr.D_SetSplinePoints(this.hsr, 0, !0), this.csr.D_K2_SetActorLocation(i.ToUeVector(), !1, void 0, !0), MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.hsr.Get(this.hsr.Num() - 1)), MathUtils_1.MathUtils.CommonTempVector.AdditionEqual(i), ModelManager_1.ModelManager.PilotThrowModel.ProjectileSplineLastPoint.DeepCopy(MathUtils_1.MathUtils.CommonTempVector), r ? this.dsr && EffectSystem_1.EffectSystem.IsValid(this.dsr) ? EffectSystem_1.EffectSystem.GetEffectActor(this.dsr)?.D_K2_SetActorLocation(MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), !1, void 0, !0) : (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity, this.dsr = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, t.终点特效.ToAssetPathName(), "[PilotThrowController] FinalDestinationEffectHandle", new EffectContext_1.EffectContext(e.Entity.Id))) : this.dsr && EffectSystem_1.EffectSystem.IsValid(this.dsr) && (EffectSystem_1.EffectSystem.StopEffectById(this.dsr, "[PortalController] ClearProjectilePoints", !0), this.dsr = void 0)
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "[PilotThrowController] UpdateProjectileSpline hookPointConfig is null")
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "[PilotThrowController] UpdateProjectileSpline actorComp is null")
                } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "[PilotThrowController] UpdateProjectileSpline curEntity is null")
            } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "[PilotThrowController] UpdateProjectileSpline setting is null")
        }
    }
    static OnTick(t) {
        this.psr()
    }
    static OnInit() {
        return this.PauseTick(), !0
    }
    static Fxf(t, e, o, r, i) {
        var l, a, n = Vector_1.Vector.Create(),
            e = (n.DeepCopy(e), n.SubtractionEqual(t), Math.sqrt(n.X * n.X + n.Y * n.Y)),
            t = n.Z;
        return e < .001 ? 0 < t && r * r >= 2 * Math.abs(o) * t ? Vector_1.Vector.Create(0, 0, 1) : void 0 : (e = e, t = t, l = (a = r * r) * a - (o = Math.abs(o)) * (o * e * e + 2 * a * t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PilotThrow", 31, `[PilotThrowController] CalculateLaunchAngle Debug - v0=${r}, g=${o}, d=${e}, h=` + t, ["v0Sq", a], ["g*d²", o * e * e], ["2*v0²*h", 2 * a * t], ["discriminant", l]), l < 0 ? void(Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31, "[PilotThrowController] CalculateLaunchAngle 初速度不足或参数设置错误", ["距离", e], ["高度差", t], ["初速度", r], ["重力", o])) : (r = (a + (t = Math.sqrt(l))) / (o * e), l = (a - t) / (o * e), a = (i === IComponent_1.EPilotThrowAutoThrowType.HighAngle ? Math.max : Math.min)(Math.abs(r), Math.abs(l)) === Math.abs(r) ? r : l, t = Math.atan(a), o = Math.atan2(n.Y, n.X), e = Rotator_1.Rotator.Create(t, o, 0), i = Vector_1.Vector.Create(), e.Vector(i), (r = Vector_1.Vector.Create()).X = Math.cos(t) * Math.cos(o), r.Y = Math.cos(t) * Math.sin(o), r.Z = Math.sin(t), r.Normalize(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PilotThrow", 31, "[PilotThrowController] CalculateLaunchAngle Debug", ["direction", r], ["dir", i]), r))
    }
    static RequestChangePilotState(t) {
        var e = Protocol_1.Aki.Protocol.jzm.create();
        e.nKn = t ? Protocol_1.Aki.Protocol.Wzm.Proto_PTOThrow : Protocol_1.Aki.Protocol.Wzm.Proto_PTOCancel, Net_1.Net.Call(28549, e, () => {})
    }
}(exports.PilotThrowController = PilotThrowController).hsr = void 0, PilotThrowController.usr = void 0, PilotThrowController.csr = void 0, PilotThrowController.msr = void 0, PilotThrowController.dsr = void 0, PilotThrowController.GWm = void 0, PilotThrowController.FWm = void 0, PilotThrowController.NWm = void 0, PilotThrowController.kWm = Vector_1.Vector.Create(), PilotThrowController.qWm = Rotator_1.Rotator.Create(), PilotThrowController.OWm = void 0;
//# sourceMappingURL=PilotThrowController.js.map