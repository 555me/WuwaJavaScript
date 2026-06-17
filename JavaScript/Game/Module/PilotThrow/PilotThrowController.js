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
            this.NeedKeepCameraAndUi = !0, ModelManager_1.ModelManager.PilotThrowModel.InitInteractInfo(t, e, o);
            e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)
                ?.Entity;
            if (e) {
                o = e.GetComponent(92)
                    ?.GetHookInteractConfig();
                if (o) {
                    var t = o.AutoThrowType,
                        r = o.TargetList;
                    if (Log_1.Log.CheckInfo() && Log_1.Log.Info("PilotThrow", 31,
                            "[PilotThrowController] EnterInteractHookPoint ", ["autoLaunchType", t], [
                                "targetList.length", r.length
                            ]), t && 1 === r.length) {
                        var r = Vector_1.Vector.Create(r[0].Position.X ?? 0, r[0].Position.Y ?? 0, r[0].Position
                                .Z ?? 0),
                            e = Vector_1.Vector.Create(e.GetComponent(1)
                                ?.ActorLocationProxy),
                            i = o?.FlySpeed ?? ModelManager_1.ModelManager.PilotThrowModel.Setting.初速度,
                            l = o?.Gravity ?? ModelManager_1.ModelManager.PilotThrowModel.Setting.重力加速度,
                            t = this.wFf(e, r, l, i, t);
                        if (t) {
                            ModelManager_1.ModelManager.PilotThrowModel.LaunchDirection.DeepCopy(t), ModelManager_1
                                .ModelManager.PilotThrowModel.LaunchSpeed = i, ModelManager_1.ModelManager
                                .PilotThrowModel.LaunchGravity = l, ModelManager_1.ModelManager.PilotThrowModel
                                .NeedMotorRide = o.IsAutoRide ?? !1, ModelManager_1.ModelManager.PilotThrowModel
                                .DisableInterrupt = o.DisableInterrupt ?? !1;
                            t = Vector_1.Vector.Create(), i = (t.DeepCopy(r), t.SubtractionEqual(e), t.Normalize(),
                                ModelManager_1.ModelManager.PilotThrowModel.ForceLookDir = t, ModelManager_1
                                .ModelManager.SceneTeamModel.GetCurrentEntity);
                            if (!i || !i.Entity) return void(Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow",
                                31, "PilotThrowController.EnterInteractHookPoint:当前编队实体为空"));
                            i.Entity.GetComponent(45)
                                .BeginSkillAsync(PILOT_AUTO_THROW_SKILL_ID), TimerSystem_1.TimerSystem.Delay(() => {
                                        this.RequestChangePilotState(!0)
                                    }, ModelManager_1.ModelManager.PilotThrowModel.Setting.自动投掷转状态延迟 * TimeUtil_1
                                    .TimeUtil.InverseMillisecond), this.NeedKeepCameraAndUi = !1
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31,
                            "[PilotThrowController] EnterInteractHookPoint CalculateLaunchAngle result is null")
                    }
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31,
                "[PilotThrowController] EnterInteractHookPoint hookPointConfig is null");
            ModelManager_1.ModelManager.PilotThrowModel.CurrentInRangePoint = void 0, this.NeedKeepCameraAndUi &&
                TimerSystem_1.TimerSystem.Delay(() => {
                    UiManager_1.UiManager.OpenView("PilotThrowView")
                }, 1e3)
        }
        static get ProjectileSpline() {
            return this.msr
        }
        static GenerateProjectilePoints() {
            this.hsr || (this.hsr = UE.NewArray(UE.VectorDouble));
            var t, e, o = ModelManager_1.ModelManager.PilotThrowModel.Setting;
            o ? (e = GameSplineUtils_1.GameSplineUtils.GenerateGuideEffect(ControllerHolder_1.ControllerHolder
                    .CameraController.MainModel.CameraLocation, this.hsr, o.样条特效.ToAssetPathName())) ? (t =
                    ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) && t.Entity ? (this.usr = e
                    .EffectHandle, this.csr = e.SplineActor, this.msr = e.SplineComp, this.dsr = EffectSystem_1
                    .EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils
                        .DefaultTransformDouble, o.终点特效.ToAssetPathName(),
                        "[PilotThrowController] FinalDestinationEffectHandle", new EffectContext_1.EffectContext(t
                            .Entity.Id)), e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(
                        ModelManager_1.ModelManager.PilotThrowModel.GetCurrentInteractHookPoint())
                    ?.Entity?.GetComponent(92)
                    ?.GetHookInteractConfig(), ModelManager_1.ModelManager.PilotThrowModel.LaunchSpeed = e
                    ?.FlySpeed ?? o.初速度, ModelManager_1.ModelManager.PilotThrowModel.LaunchGravity = e?.Gravity ?? o
                    .重力加速度, ModelManager_1.ModelManager.PilotThrowModel.NeedMotorRide = e?.IsAutoRide ?? !1,
                    ModelManager_1.ModelManager.PilotThrowModel.DisableInterrupt = e?.DisableInterrupt ?? !1, this
                    .ResumeTick()) : Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31,
                    "[PilotThrowController] GenerateProjectilePoints currentEntity is null") : Log_1.Log
                .CheckError() && Log_1.Log.Error("PilotThrow", 31,
                    "[PilotThrowController] GenerateProjectilePoints projectileSpine is null") : Log_1.Log
                .CheckError() && Log_1.Log.Error("PilotThrow", 31,
                    "[PilotThrowController] GenerateProjectilePoints setting is null")
        }
        static ClearProjectilePoints() {
            this.usr && EffectSystem_1.EffectSystem.IsValid(this.usr) && (EffectSystem_1.EffectSystem
                    .StopEffectById(this.usr, "[PortalController] ClearProjectilePoints", !0), this.usr = void 0),
                this.dsr && EffectSystem_1.EffectSystem.IsValid(this.dsr) && (EffectSystem_1.EffectSystem
                    .StopEffectById(this.dsr, "[PortalController] ClearProjectilePoints", !0), this.dsr = void 0),
                this.csr && this.csr.IsValid() && (ActorSystem_1.ActorSystem.Put(
                        "PilotThrowController.ClearProjectilePoints", this.csr), this.csr = void 0, this.msr =
                    void 0), this.PauseTick()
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
                                o = (ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o)
                                    ?.Entity)
                                ?.GetComponent(92)
                                ?.GetHookInteractConfig();
                            if (o) {
                                var r = o.Gravity ?? t.重力加速度,
                                    o = o.FlySpeed ?? t.初速度,
                                    i = Vector_1.Vector.Create(ControllerHolder_1.ControllerHolder.CameraController
                                        .MainModel.CameraLocation),
                                    l = Vector_1.Vector.Create(),
                                    a = Rotator_1.Rotator.Create(ControllerHolder_1.ControllerHolder
                                        .CameraController.MainModel.CameraRotator.Pitch, ControllerHolder_1
                                        .ControllerHolder.CameraController.MainModel.CameraRotator.Yaw, 0),
                                    n = new UE.TransformDouble,
                                    a = (n.SetLocation(i.ToUeVector()), n.SetRotation(a.ToUeRotator()
                                            .Quaternion()), l.FromUeVector(n.TransformVector(t.抛物线起点偏移)), i
                                        .AdditionEqual(l), this.PKm.Set(0, 0, 0), this.AKm.DeepCopy(
                                            ControllerHolder_1.ControllerHolder.CameraController.MainModel
                                            .CameraRotator), this.DKm || (this.DKm = Rotator_1.Rotator.Create(t
                                            .初速度仰角, 0, 0)), MathUtils_1.MathUtils.ComposeRotator(this.DKm, this.AKm,
                                            MathUtils_1.MathUtils.CommonTempRotator), MathUtils_1.MathUtils
                                        .CommonTempRotator.Vector(this.PKm), this.PKm.Normalize(), ModelManager_1
                                        .ModelManager.PilotThrowModel.LaunchDirection.DeepCopy(this.PKm), this.PKm
                                        .MultiplyEqual(o), this.UKm || (this.UKm = UE.NewArray(UE.BuiltinByte), this
                                            .UKm.Add(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), this.UKm
                                            .Add(QueryTypeDefine_1.KuroObjectTypeQuery.Destructible), this.UKm.Add(
                                                QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet)),
                                        this.xKm || (this.xKm = new UE.PredictProjectilePathParams), UE
                                        .KismetMathLibrary.WD_WorldToLocal(GlobalData_1.GlobalData.World, i
                                            .ToUeVector())),
                                    n = (this.xKm.StartLocation = a, this.xKm.LaunchVelocity = this.PKm
                                        .ToUeVectorOld(), this.xKm.bTraceWithCollision = !0, this.xKm
                                        .ProjectileRadius = t.射线检测半径, this.xKm.ObjectTypes = this.UKm, this.xKm
                                        .bTraceComplex = !1, this.xKm.DrawDebugType = t.DebugMode ? 2 : 0, this.xKm
                                        .DrawDebugTime = .1, this.xKm.MaxSimTime = 40, this.xKm.SimFrequency = 3,
                                        this.xKm.OverrideGravityZ = r, UE.NewArray(UE.Actor)),
                                    l = (n.Add(e.Owner), this.xKm.ActorsToIgnore = n, this.BKm || (this.BKm = (0,
                                            puerts_1.$ref)(new UE.PredictProjectilePathResult)), UE.GameplayStatics
                                        .Blueprint_PredictProjectilePath_Advanced(GlobalData_1.GlobalData.World,
                                            this.xKm, this.BKm)),
                                    s = (0, puerts_1.$unref)(this.BKm)
                                    .PathData,
                                    h = (this.hsr ? this.hsr.Empty() : this.hsr = UE.NewArray(UE.VectorDouble),
                                        new UE.VectorDouble(a));
                                for (let e = 0; e < s.Num(); e++) {
                                    let t = new UE.VectorDouble(s.Get(e)
                                        .Location);
                                    t = t.op_Subtraction(h), this.hsr.Add(t)
                                }
                                this.msr.D_SetSplinePoints(this.hsr, 0, !0), this.csr.D_K2_SetActorLocation(i
                                        .ToUeVector(), !1, void 0, !0), MathUtils_1.MathUtils.CommonTempVector
                                    .FromUeVector(this.hsr.Get(this.hsr.Num() - 1)), MathUtils_1.MathUtils
                                    .CommonTempVector.AdditionEqual(i), ModelManager_1.ModelManager.PilotThrowModel
                                    .ProjectileSplineLastPoint.DeepCopy(MathUtils_1.MathUtils.CommonTempVector), l ?
                                    this.dsr && EffectSystem_1.EffectSystem.IsValid(this.dsr) ? EffectSystem_1
                                    .EffectSystem.GetEffectActor(this.dsr)
                                    ?.D_K2_SetActorLocation(MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), !1,
                                        void 0, !0) : (o = ModelManager_1.ModelManager.SceneTeamModel
                                        .GetCurrentEntity, this.dsr = EffectSystem_1.EffectSystem.SpawnEffect(
                                            GlobalData_1.GlobalData.World, MathUtils_1.MathUtils
                                            .DefaultTransformDouble, t.终点特效.ToAssetPathName(),
                                            "[PilotThrowController] FinalDestinationEffectHandle",
                                            new EffectContext_1.EffectContext(o.Entity.Id))) : this.dsr &&
                                    EffectSystem_1.EffectSystem.IsValid(this.dsr) && (EffectSystem_1.EffectSystem
                                        .StopEffectById(this.dsr, "[PortalController] ClearProjectilePoints", !0),
                                        this.dsr = void 0)
                            } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31,
                                "[PilotThrowController] UpdateProjectileSpline hookPointConfig is null")
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31,
                            "[PilotThrowController] UpdateProjectileSpline actorComp is null")
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31,
                        "[PilotThrowController] UpdateProjectileSpline curEntity is null")
                } else Log_1.Log.CheckError() && Log_1.Log.Error("PilotThrow", 31,
                    "[PilotThrowController] UpdateProjectileSpline setting is null")
            }
        }
        static OnTick(t) {
            this.psr()
        }
        static OnInit() {
            return this.PauseTick(), !0
        }
        static wFf(t, e, o, r, i) {
            var l, a, n = Vector_1.Vector.Create(),
                e = (n.DeepCopy(e), n.SubtractionEqual(t), Math.sqrt(n.X * n.X + n.Y * n.Y)),
                t = n.Z;
            return e < .001 ? 0 < t && r * r >= 2 * Math.abs(o) * t ? Vector_1.Vector.Create(0, 0, 1) : void 0 : (
                e = e, t = t, l = (a = r * r) * a - (o = Math.abs(o)) * (o * e * e + 2 * a * t), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("PilotThrow", 31,
                    `[PilotThrowController] CalculateLaunchAngle Debug - v0=${r}, g=${o}, d=${e}, h=` + t, [
                        "v0Sq", a
                    ], ["g*d²", o * e * e], ["2*v0²*h", 2 * a * t], ["discriminant", l]), l < 0 ? void(Log_1.Log
                    .CheckError() && Log_1.Log.Error("PilotThrow", 31,
                        "[PilotThrowController] CalculateLaunchAngle 初速度不足或参数设置错误", ["距离", e], ["高度差", t], [
                            "初速度", r
                        ], ["重力", o])) : (r = (a + (t = Math.sqrt(l))) / (o * e), l = (a - t) / (o * e), a = (
                        i === IComponent_1.EPilotThrowAutoThrowType.HighAngle ? Math.max : Math.min)(Math.abs(
                        r), Math.abs(l)) === Math.abs(r) ? r : l, t = Math.atan(a), o = Math.atan2(n.Y, n.X),
                    e = Rotator_1.Rotator.Create(t, o, 0), i = Vector_1.Vector.Create(), e.Vector(i), (r =
                        Vector_1.Vector.Create())
                    .X = Math.cos(t) * Math.cos(o), r.Y = Math.cos(t) * Math.sin(o), r.Z = Math.sin(t), r
                    .Normalize(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PilotThrow", 31,
                        "[PilotThrowController] CalculateLaunchAngle Debug", ["direction", r], ["dir", i]), r))
        }
        static RequestChangePilotState(t) {
            var e = Protocol_1.Aki.Protocol.cif.create();
            e.nKn = t ? Protocol_1.Aki.Protocol.mif.Proto_PTOThrow : Protocol_1.Aki.Protocol.mif.Proto_PTOCancel,
                Net_1.Net.Call(28549, e, () => {})
        }
    }(exports.PilotThrowController = PilotThrowController)
    .NeedKeepCameraAndUi = !0, PilotThrowController.hsr = void 0, PilotThrowController.usr = void 0,
    PilotThrowController.csr = void 0, PilotThrowController.msr = void 0, PilotThrowController.dsr = void 0,
    PilotThrowController.UKm = void 0, PilotThrowController.xKm = void 0, PilotThrowController.BKm = void 0,
    PilotThrowController.PKm = Vector_1.Vector.Create(), PilotThrowController.AKm = Rotator_1.Rotator.Create(),
    PilotThrowController.DKm = void 0;
//# sourceMappingURL=PilotThrowController.js.map
