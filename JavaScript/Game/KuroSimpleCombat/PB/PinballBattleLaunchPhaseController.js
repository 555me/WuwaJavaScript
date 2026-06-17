"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleLaunchPhaseController = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager");
class PinballBattleLaunchPhaseController {
    constructor() {
        this.Vnr = void 0, this.Hnr = void 0, this.FPo = void 0, this.qsr = void 0, this.IJC = void 0, this.RJC = 0,
            this.LJC = !0, this.YPm = Rotator_1.Rotator.Create(0, 0, 0)
    }
    IsActive() {
        return void 0 !== this.FPo && !this.FPo.bHidden
    }
    SetupSplineMotion(t, i, e, o) {
        this.FPo = t, this.bJC(i, Transform_1.Transform.Create(this.FPo.GetTransform())), this.qsr = e, this.IJC =
            o, this.wJC(!1)
    }
    StartSplineMotion() {
        this.Vnr && this.FPo && (this.IsActive() || (this.wJC(!0), this.RJC = 0, this.LJC = !0, this.PJC()))
    }
    StopSplineMotion() {
        this.wJC(!1)
    }
    Destroy() {
        this.StopSplineMotion(), this.Hnr?.IsValid() && (ActorSystem_1.ActorSystem.Put(
                "PinballBattleLaunchPhaseController.DestroySplineActor", this.Hnr), this.Hnr = void 0, this
            .Vnr = void 0)
    }
    Tick(t) {
        this.IsActive() && this.AJC(t)
    }
    wJC(t) {
        this.FPo?.IsValid() && this.FPo.SetActorHiddenInGame(!t), this.Hnr?.IsValid() && this.Hnr
            .SetActorHiddenInGame(!t)
    }
    AJC(t) {
        var i;
        this.Vnr && this.FPo && (i = this.qsr?.GetFloatValue(this.RJC) ?? 0, t = t * CommonDefine_1
            .SECOND_PER_MILLIONSECOND * i, this.LJC ? (this.RJC += t, 1 <= this.RJC && (this.RJC = 1, this
                .LJC = !1)) : (this.RJC -= t, this.RJC <= 0 && (this.RJC = 0, this.LJC = !0)), this.PJC())
    }
    PJC() {
        this.UJC(), this.DJC()
    }
    UJC() {
        var t;
        this.Vnr && this.FPo && (t = this.Vnr.GetSplineLength() * this.RJC, t = this.Vnr
            .GetLocationAtDistanceAlongSpline(t, 1), this.FPo.K2_SetActorLocation(t, !1, void 0, !1))
    }
    DJC() {
        var t;
        this.FPo && this.IJC && (t = this.IJC.GetFloatValue(this.RJC), this.YPm.Yaw = t, this.FPo
            .K2_SetActorRotation(this.YPm.ToUeRotator(), !1))
    }
    bJC(t, i) {
        var e, o = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        o ? (o = (0, IComponent_1.getComponent)(o.ComponentsData, "SplineComponent")) && o.Option.Points?.length ? (
                i = i.ToUeTransform(), (e = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), i)) ? (
                    GlobalData_1.GlobalData.IsPlayInEditor && e.SetActorLabel("PinballBattleSplineActor"), e
                    .D_AddComponentByClass(UE.SceneComponent.StaticClass(), !1, i, !1), this.Vnr = e
                    .AddComponentByClass(UE.SplineComponent.StaticClass(), !1, void 0, !1), this.Vnr ? (this.Hnr =
                        e, this.xJC(o.Option.Points)) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle",
                        90, "[PinballBattleLaunchPhaseController.LoadSplineById] 创建样条组件失败")) : Log_1.Log
                .CheckError() && Log_1.Log.Error("PinballBattle", 90,
                    "[PinballBattleLaunchPhaseController.LoadSplineById] 创建样条Actor失败")) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("PinballBattle", 90,
                "[PinballBattleLaunchPhaseController.LoadSplineById] 样条没有启用组件或配置移动点", ["SplineId", t]) : Log_1.Log
            .CheckError() && Log_1.Log.Error("PinballBattle", 90,
                "[PinballBattleLaunchPhaseController.LoadSplineById] 获取不到样条实体数据", ["SplineEntityId", t])
    }
    xJC(t) {
        if (this.Vnr && t.length) {
            this.Vnr.ClearSplinePoints();
            for (const e of t) {
                var i;
                e && e.Position && (i = new UE.Vector(e.Position.X ?? 0, e.Position.Y ?? 0, e.Position.Z ?? 0), this
                    .Vnr.AddSplineLocalPoint(i))
            }
            this.Vnr.UpdateSpline()
        }
    }
    GetCurrentActorPosition() {
        if (this.FPo?.IsValid()) return this.FPo.K2_GetActorLocation()
    }
    GetCurrentAngle() {
        return this.IJC ? this.IJC.GetFloatValue(this.RJC) : 0
    }
}
exports.PinballBattleLaunchPhaseController = PinballBattleLaunchPhaseController;
//# sourceMappingURL=PinballBattleLaunchPhaseController.js.map
