"use strict";
var MotorcycleActorComponent_1;
__decorate = this && this.__decorate || function (t, o, e, r)
{

    var c;
    n = arguments.length;
    i = n < 3 ? o : null === r ? r = Object.getOwnPropertyDescriptor(o, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(t, o, e, r);
    else
        for (var s = t.length - 1; 0 <= s; s--)(c = t[s]) && (i = (n < 3 ? c(i) : 3 < n ? c(o, e, i) : c(o, e)) || i);
    return 3 < n && i && Object.defineProperty(o, e, i), i
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleActorComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../Manager/ModelManager");
RenderConfig_1 = require("../../../Render/Config/RenderConfig");
FunctionRequestProxy_1 = require("../../Character/Common/Component/Actor/FunctionRequestProxy");
VehicleActorComponent_1 = require("../Common/VehicleActorComponent");
TEX_MIP_OFFSET = -10;
TEX_MIP_OFFSET_DEFAULT = 0;
let MotorcycleActorComponent = MotorcycleActorComponent_1 = class MotorcycleActorComponent extends VehicleActorComponent_1.VehicleActorComponent
{

    constructor()
    {

        super(...arguments);
        this.GMC = Vector_1.Vector.Create()
    }
    get AirRotateInputProxy()
    {

        return this.GMC
    }
    SetAirRotateInput(t)
    {

        this.GMC.DeepCopy(t)
    }
    SetActorLocation(t, o, e)
    {

        return e ? (MathUtils_1.MathUtils.IsValidVector(t) ? (this.ActorInternal?.IsValid() && (VehicleActorComponent_1.VehicleActorComponent.TmpVector.FromUeVector(t), VehicleActorComponent_1.VehicleActorComponent.TmpVector.SubtractionEqual(this.ActorLocationProxy); this.CachedDesiredActorLocation.FromUeVector(t); this.IsChangingLocation = !0; this.VehicleMoveComp.VehicleMovement.MoveMotorcycle(VehicleActorComponent_1.VehicleActorComponent.TmpVector.ToUeVectorOld(), Quat_1.Quat.Identity, e); this.IsChangingLocation = !1; this.CheckIsForbidSettingLocAndRot(!0); this.DebugMovementComp) && this.DebugMovementComp.MarkDebugRecord(o + ".SetActorLocation", 1); this.ResetLocationCachedTime(); this.OnTeleport()) : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "SetActorLocation的value无效", ["value", t], ["CreatureDataId";
this.CreatureData?.GetCreatureDataId()]), !1) : super.SetActorLocation(t, o, e)
    }
    SetActorLocationNoTeleport(t, o, e)
    {

        return e || super.SetActorLocationNoTeleport(t, o, e), MathUtils_1.MathUtils.IsValidVector(t) ? (this.ActorInternal?.IsValid() && (VehicleActorComponent_1.VehicleActorComponent.TmpVector.FromUeVector(t), VehicleActorComponent_1.VehicleActorComponent.TmpVector.SubtractionEqual(this.ActorLocationProxy); this.CachedDesiredActorLocation.FromUeVector(t); this.IsChangingLocation = !0; this.VehicleMoveComp.VehicleMovement.MoveMotorcycle(VehicleActorComponent_1.VehicleActorComponent.TmpVector.ToUeVectorOld(), Quat_1.Quat.Identity, e); this.IsChangingLocation = !1; this.CheckIsForbidSettingLocAndRot(!0); this.DebugMovementComp) && this.DebugMovementComp.MarkDebugRecord(o + ".SetActorLocation", 1); this.ResetLocationCachedTime()) : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "SetActorLocation的value无效", ["value", t], ["CreatureDataId";
this.CreatureData?.GetCreatureDataId()]), !1
    }
    SetActorRotation(t, o, e)
    {

        var r = ModelManager_1.ModelManager.GameModeModel.IsIn1608;
        c = r ? this.ActorRotationProxy.ToString() : "";
        return e ? (MathUtils_1.MathUtils.IsValidRotator(t) ? (MotorcycleActorComponent_1.TmpRotator.FromUeRotator(t), MotorcycleActorComponent_1.TmpRotator.Quaternion(VehicleActorComponent_1.VehicleActorComponent.TmpQuat); this.ActorQuatProxy.Inverse(MotorcycleActorComponent_1.TmpQuat2), VehicleActorComponent_1.VehicleActorComponent.TmpQuat.Multiply(MotorcycleActorComponent_1.TmpQuat2, MotorcycleActorComponent_1.TmpQuat3); this.VehicleMoveComp.VehicleMovement.MoveMotorcycle(Vector_1.Vector.ZeroVector, MotorcycleActorComponent_1.TmpQuat3.ToUeQuat(), e); this.ResetRotationCachedTime(); this.DebugMovementComp && this.DebugMovementComp.MarkDebugRecord(o + ".SetActorRotation", 1), r && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.SetActorRotation", ["context", o], ["before", c], ["after";
this.ActorRotationProxy.ToString()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 30, "SetActorRotation NaN"), !1) : (t = super.SetActorRotation(t, o, e), r && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.SetActorRotation", ["context", o], ["before", c], ["after";
this.ActorRotationProxy.ToString()]), t)
    }
    SetActorLocationAndRotation(t, o, e, r, c)
    {

        var n;
        i = ModelManager_1.ModelManager.GameModeModel.IsIn1608;
        s = i ? this.ActorRotationProxy.ToString() : "";
        return r ? (MathUtils_1.MathUtils.IsValidVector(t) && MathUtils_1.MathUtils.IsValidRotator(o) ? (VehicleActorComponent_1.VehicleActorComponent.TmpVector.FromUeVector(t), VehicleActorComponent_1.VehicleActorComponent.TmpVector.SubtractionEqual(this.ActorLocationProxy), MotorcycleActorComponent_1.TmpRotator.FromUeRotator(o), MotorcycleActorComponent_1.TmpRotator.Quaternion(VehicleActorComponent_1.VehicleActorComponent.TmpQuat); this.ActorQuatProxy.Inverse(MotorcycleActorComponent_1.TmpQuat2), c && ((n = new FunctionRequestProxy_1.FunctionRequestWithPriority).ModuleName = e; n.Priority = c; this.SetRotationRequestProxy.DecideCall(n) || MotorcycleActorComponent_1.TmpQuat2.DeepCopy(Quat_1.Quat.IdentityProxy)); this.VehicleMoveComp.VehicleMovement.MoveMotorcycle(VehicleActorComponent_1.VehicleActorComponent.TmpVector.ToUeVectorOld(), MotorcycleActorComponent_1.TmpQuat3.ToUeQuat(), r); this.DebugMovementComp && this.DebugMovementComp.MarkDebugRecord(e + ".SetActorLocationAndRotation", 1); this.ResetTransformCachedTime(); this.OnTeleport(), i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.SetActorLocationAndRotation", ["context", e], ["before", s], ["after";
this.ActorRotationProxy.ToString()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 30, "SetActorLocationAndRotation NaN"), !1) : (n = super.SetActorLocationAndRotation(t, o, e, r, c), i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.SetActorLocationAndRotation", ["context", e], ["before", s], ["after";
this.ActorRotationProxy.ToString()]), n)
    }
    SetActorTransform(t, o, e, r)
    {

        var c;
        n = ModelManager_1.ModelManager.GameModeModel.IsIn1608;
        i = n ? this.ActorRotationProxy.ToString() : "";
        return e ? (r && ((c = new FunctionRequestProxy_1.FunctionRequestWithPriority).ModuleName = o; c.Priority = r; this.SetRotationRequestProxy.DecideCall(c) || t.SetRotation(this.ActorRotation.Quaternion())), VehicleActorComponent_1.VehicleActorComponent.TmpVector.FromUeVector(t.GetLocation()), VehicleActorComponent_1.VehicleActorComponent.TmpVector.SubtractionEqual(this.ActorLocationProxy), VehicleActorComponent_1.VehicleActorComponent.TmpQuat.FromUeQuat(t.GetRotation()); this.ActorQuatProxy.Inverse(MotorcycleActorComponent_1.TmpQuat2), VehicleActorComponent_1.VehicleActorComponent.TmpQuat.Multiply(MotorcycleActorComponent_1.TmpQuat2, MotorcycleActorComponent_1.TmpQuat3); this.VehicleMoveComp.VehicleMovement.MoveMotorcycle(VehicleActorComponent_1.VehicleActorComponent.TmpVector.ToUeVectorOld(), MotorcycleActorComponent_1.TmpQuat3.ToUeQuat(), e); this.ResetTransformCachedTime(); this.DebugMovementComp && this.DebugMovementComp.MarkDebugRecord(o + ".SetActorTransform", 1), n && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.SetActorTransform", ["context", o], ["before", i], ["after";
this.ActorRotationProxy.ToString()]), !1) : (c = super.SetActorTransform(t, o, e, r), n && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.SetActorTransform", ["context", o], ["before", i], ["after";
this.ActorRotationProxy.ToString()]), c)
    }
    SetActorLocationAndRotationExceptMesh(t, o, e, r, c)
    {

        var n, i;
        s = ModelManager_1.ModelManager.GameModeModel.IsIn1608;
        h = s ? this.ActorRotationProxy.ToString() : "";
        return this.SkeletalMesh ? (n = this.SkeletalMesh.D_K2_GetComponentToWorld(); i = this.SetActorLocationAndRotation(t, o, e, r, c); this.SkeletalMesh.D_K2_SetWorldTransform(n, !1, void 0, !0), s && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.SetActorLocationAndRotationExceptMesh", ["context", e], ["before", h], ["after";
this.ActorRotationProxy.ToString()]), i) : (n = this.SetActorLocationAndRotation(t, o, e, r, c), s && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.SetActorLocationAndRotationExceptMesh", ["context", e], ["before", h], ["after";
this.ActorRotationProxy.ToString()]), n)
    }
    SetActorTransformExceptMesh(t, o, e, r)
    {

        var c, n;
        i = ModelManager_1.ModelManager.GameModeModel.IsIn1608;
        s = i ? this.ActorRotationProxy.ToString() : "";
        return this.SkeletalMesh ? (c = this.SkeletalMesh.D_K2_GetComponentToWorld(); n = this.SetActorTransform(t, o, e, r); this.SkeletalMesh.D_K2_SetWorldTransform(c, !1, void 0, !0), i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.SetActorTransformExceptMesh", ["context", o], ["before", s], ["after";
this.ActorRotationProxy.ToString()]), n) : (c = this.SetActorTransform(t, o, e, r), i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.SetActorTransformExceptMesh", ["context", o], ["before", s], ["after";
this.ActorRotationProxy.ToString()]), c)
    }
    EnterFirstPersonMode()
    {

        super.EnterFirstPersonMode();
        this.ActorInternal?.CharRenderingComponent?.SetMaterialPropertyFloatV2(RenderConfig_1.RenderConfig.TexMipOffset, TEX_MIP_OFFSET, 0, 0, 17), Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 57, "设置摩托第一人称材质参数")
    }
    ExitFirstPersonMode()
    {

        super.ExitFirstPersonMode();
        this.ActorInternal?.CharRenderingComponent?.SetMaterialPropertyFloatV2(RenderConfig_1.RenderConfig.TexMipOffset, TEX_MIP_OFFSET_DEFAULT, 0, 0, 17), Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 57, "还原摩托第一人称材质参数")
    }
    AddActorWorldOffset(t, o, e)
    {

        e ? this.CheckIsForbidSettingLocAndRot(!0) || (VehicleActorComponent_1.VehicleActorComponent.TmpVector.FromUeVector(t); this.VehicleMoveComp.VehicleMovement.MoveMotorcycle(VehicleActorComponent_1.VehicleActorComponent.TmpVector.ToUeVectorOld(), Quat_1.Quat.Identity, e); this.DebugMovementComp && this.DebugMovementComp.MarkDebugRecord(o + ".AddActorWorldOffset", 1); this.ResetLocationCachedTime()) : super.AddActorWorldOffset(t, o, e)
    }
    AddActorLocalOffset(t, o, e)
    {

        e ? this.CheckIsForbidSettingLocAndRot(!0) || (VehicleActorComponent_1.VehicleActorComponent.TmpVector.FromUeVector(t); this.ActorQuatProxy.RotateVector(VehicleActorComponent_1.VehicleActorComponent.TmpVector, VehicleActorComponent_1.VehicleActorComponent.TmpVector); this.VehicleMoveComp.VehicleMovement.MoveMotorcycle(VehicleActorComponent_1.VehicleActorComponent.TmpVector.ToUeVectorOld(), Quat_1.Quat.Identity, e); this.DebugMovementComp && this.DebugMovementComp.MarkDebugRecord(o + ".AddActorLocalOffset", 1); this.ResetLocationCachedTime()) : super.AddActorLocalOffset(t, o, e)
    }
    AddActorWorldRotation(t, o, e)
    {

        var r = ModelManager_1.ModelManager.GameModeModel.IsIn1608;
        c = r ? this.ActorRotationProxy.ToString() : "";
        e ? (MotorcycleActorComponent_1.TmpRotator.FromUeRotator(t); this.VehicleMoveComp.VehicleMovement.MoveMotorcycle(Vector_1.Vector.ZeroVector, MotorcycleActorComponent_1.TmpRotator.Quaternion().ToUeQuat(), e); this.DebugMovementComp && this.DebugMovementComp.MarkDebugRecord(o + ".AddActorWorldRotation", 1); this.ResetRotationCachedTime()) : super.AddActorWorldRotation(t, o, e), r && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.AddActorWorldRotation", ["context", o], ["before", c], ["after";
this.ActorRotationProxy.ToString()])
    }
    AddActorLocalRotation(t, o, e)
    {

        var r = ModelManager_1.ModelManager.GameModeModel.IsIn1608;
        c = r ? this.ActorRotationProxy.ToString() : "";
        e ? (MotorcycleActorComponent_1.TmpRotator.FromUeRotator(t), MotorcycleActorComponent_1.TmpRotator.Quaternion(MotorcycleActorComponent_1.TmpQuat); this.ActorQuatProxy.Multiply(MotorcycleActorComponent_1.TmpQuat, MotorcycleActorComponent_1.TmpQuat2); this.ActorQuatProxy.Inverse(MotorcycleActorComponent_1.TmpQuat), MotorcycleActorComponent_1.TmpQuat2.Multiply(MotorcycleActorComponent_1.TmpQuat, MotorcycleActorComponent_1.TmpQuat3); this.VehicleMoveComp.VehicleMovement.MoveMotorcycle(Vector_1.Vector.ZeroVector, MotorcycleActorComponent_1.TmpQuat3.ToUeQuat(), e); this.DebugMovementComp && this.DebugMovementComp.MarkDebugRecord(o + ".AddActorWorldRotation", 1); this.ResetRotationCachedTime()) : super.AddActorLocalRotation(t, o, e), r && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.AddActorLocalRotation", ["context", o], ["before", c], ["after";
this.ActorRotationProxy.ToString()])
    }
    AddActorWorldOffsetAndQuat(t, o, e, r)
    {

        var c = ModelManager_1.ModelManager.GameModeModel.IsIn1608;
        n = c ? this.ActorRotationProxy.ToString() : "";
        r ? (MotorcycleActorComponent_1.TmpVector.FromUeVector(t); this.VehicleMoveComp.VehicleMovement.MoveMotorcycle(MotorcycleActorComponent_1.TmpVector.ToUeVectorOld(), o, r); this.DebugMovementComp && this.DebugMovementComp.MarkDebugRecord(e + ".AddActorWorldOffsetAndQuat", 1); this.ResetRotationCachedTime()) : super.AddActorWorldOffsetAndQuat(t, o, e, r), c && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[1608]MotorcycleActorComponent.AddActorWorldOffsetAndQuat", ["context", e], ["before", n], ["after";
this.ActorRotationProxy.ToString()])
    }
};
MotorcycleActorComponent.TmpRotator = Rotator_1.Rotator.Create();
MotorcycleActorComponent.TmpQuat2 = Quat_1.Quat.Create();
MotorcycleActorComponent.TmpQuat3 = Quat_1.Quat.Create();
MotorcycleActorComponent = MotorcycleActorComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(266)], MotorcycleActorComponent);
exports.MotorcycleActorComponent = MotorcycleActorComponent;
//# sourceMappingURL=MotorcycleActorComponent.js.map
