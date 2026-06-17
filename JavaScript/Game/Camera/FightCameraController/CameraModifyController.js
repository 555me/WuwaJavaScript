"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CameraModifyController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CurveBase_1 = require("../../../Core/Utils/Curve/CurveBase"),
    CurveUtils_1 = require("../../../Core/Utils/Curve/CurveUtils"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    UniqueLockingHandler_1 = require("../../../Core/Utils/LockingHandler/UniqueLockingHandler"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    TsBaseCharacter_1 = require("../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TsBaseVehicle_1 = require("../../NewWorld/Vehicle/TsBaseVehicle"),
    GravityUtils_1 = require("../../Utils/GravityUtils"),
    CameraUtility_1 = require("../CameraUtility"),
    FightCameraLogicComponent_1 = require("../FightCameraLogicComponent"),
    CameraControllerBase_1 = require("./CameraControllerBase"),
    MODIFY_SMALL_LENGTH = 1,
    INVALID_MODIFY_INSTANCE = -1;
class ConstEvaluator {
    constructor(t) {
        this.Xe = t
    }
    GetValue(t) {
        return this.Xe
    }
}
class CurveFloatEvaluator {
    constructor(t, i) {
        this.kJo = t, this.$3p = i
    }
    GetValue(t) {
        t = this.kJo.GetVectorValue(t);
        return "X" === this.$3p ? t.X : "Y" === this.$3p ? t.Y : t.Z
    }
}
class ConstVectorEvaluator {
    constructor(t) {
        this.W3p = t
    }
    GetValue(t) {
        return this.W3p
    }
}
class CurveVectorEvaluator {
    constructor(t) {
        this.kJo = t
    }
    GetValue(t) {
        return this.kJo.GetVectorValue(t)
    }
}
class CameraFadeOutData {
    constructor() {
        this.ModifyArmLength = !1, this.StartArmLength = 0, this.ArmLength = 0, this.ModifyArmOffset = !1, this
            .StartArmOffset = Vector_1.Vector.Create(), this.ArmOffset = Vector_1.Vector.Create(), this
            .ModifyCameraOffset = !1, this.StartCameraOffset = Vector_1.Vector.Create(), this.CameraOffset =
            Vector_1.Vector.Create(), this.ModifyZoomModifier = !1, this.StartFinalArmLength = 0, this
            .FinalArmLength = 0, this.ModifyFov = !1, this.StartFov = 0, this.Fov = 0, this
            .ModifyArmRotationPitch = !1, this.ModifyArmRotationYaw = !1, this.ModifyArmRotationRoll = !1, this
            .StartArmRotationPitch = 0, this.StartArmRotationYaw = 0, this.StartArmRotationRoll = 0, this
            .ArmRotationPitch = 0, this.ArmRotationYaw = 0, this.ArmRotationRoll = 0, this.ModifyPlayerLocation = !
            1, this.StartPlayerLocation = Vector_1.Vector.Create(), this.PlayerLocation = Vector_1.Vector.Create(),
            this.ElapsedTime = 0, this.FadeOutTotalTime = 0, this.UseFadeOutTimeLerp = !1, this.BlendOutCurve =
            void 0
    }
}
class CameraBlendOutData {
    constructor() {
        this.IsInitializedArmRotationPitch = !1, this.ArmRotationPitch = 0, this.IsInitializedArmRotationYaw = !1,
            this.ArmRotationYaw = 0, this.IsInitializedArmRotationRoll = !1, this.ArmRotationRoll = 0, this
            .IsInitializedCameraOffset = !1, this.CameraOffset = Vector_1.Vector.Create()
    }
    Reset() {
        this.IsInitializedArmRotationPitch = !1, this.IsInitializedArmRotationYaw = !1, this
            .IsInitializedArmRotationRoll = !1, this.IsInitializedCameraOffset = !1
    }
    SetBlendOutArmRotationPitch(t) {
        this.IsInitializedArmRotationPitch || (this.ArmRotationPitch = t, this.IsInitializedArmRotationPitch = !0)
    }
    SetBlendOutArmRotationYaw(t) {
        this.IsInitializedArmRotationYaw || (this.ArmRotationYaw = t, this.IsInitializedArmRotationYaw = !0)
    }
    SetBlendOutArmRotationRoll(t) {
        this.IsInitializedArmRotationRoll || (this.ArmRotationRoll = t, this.IsInitializedArmRotationRoll = !0)
    }
    SetBlendOutCameraOffset(t) {
        this.IsInitializedCameraOffset || (this.CameraOffset.DeepCopy(t), this.IsInitializedCameraOffset = !0)
    }
}
class ResetFinalArmLengthToDynamicValueData {
    constructor(t) {
        this.ArmLengthDynamicValueType = 0, this.SkillId = 0, this.ArmLength = 0, this.ArmLengthDynamicValueType = t
            .ArmLengthDynamicValueType, this.SkillId = t.SkillId, this.ArmLength = t.ArmLength
    }
}
class ModifyEndContext {
    constructor() {
        this.ArmLengthDynamicValueType = 0, this.SkillId = 0
    }
    Clear() {
        this.SkillId = 0
    }
}
class CameraModify {
    constructor(i) {
        this.Name = StringUtils_1.EMPTY_STRING, this.ArmLength = 0, this.ArmLengthAdditional = 0, this.ArmRotation =
            Rotator_1.Rotator.Create(), this.ArmRotationAdditional = Rotator_1.Rotator.Create(), this.CameraFov = 0,
            this.CameraOffset = Vector_1.Vector.Create(), this.CameraOffsetAdditional = Vector_1.Vector.Create(),
            this.IsLockInput = !1, this.IsModifiedArmLength = !1, this.IsModifiedArmRotation = !1, this
            .IsModifiedArmRotationPitch = !1, this.IsModifiedArmRotationRoll = !1, this.IsModifiedArmRotationYaw = !
            1, this.IsModifiedCameraFov = !1, this.IsModifiedCameraOffset = !1, this.IsModifiedCameraOffsetX = !1,
            this.IsModifiedCameraOffsetY = !1, this.IsModifiedCameraOffsetZ = !1, this.IsModifiedCameraLens = !1,
            this.OverrideCameraInput = !1, this.ResetFinalArmLength = !1, this
            .IsResetFinalArmLengthToSpecificValue = !1, this.ResetFinalArmLengthToSpecificValue = 0, this
            .IsResetFinalArmLengthToDynamicValue = !1, this.ResetFinalArmLengthToDynamicValueList = [], this
            .ResetFinalArmRotation = !1, this.IsResetFinalArmRotationToSpecificPitch = !1, this
            .ResetFinalArmRotationToSpecificPitch = 0, this.IsResetFinalArmRotationToSpecificYaw = !1, this
            .ResetFinalArmRotationToSpecificYaw = 0, this.StopModifyOnMontageEnd = !1, this
            .StopModifyOnZoomInput = !1, this.IsLerpArmLocation = !1, this.IsSwitchModifier = !1, this
            .IsUseArmLengthFloatCurve = !1, this.ArmLengthFloatCurve = void 0, this.IsUseArmRotationFloatCurve = !1,
            this.ArmRotationFloatCurve = void 0, this.IsUseFovFloatCurve = !1, this.FovFloatCurve = void 0, this
            .IsUseLensFloatCurve = !1, this.LensFloatCurve = void 0, this.CameraLens = void 0, this
            .IsForcePlayModify = !1, this.IsUseCameraOffsetFloatCurve = !1, this.CameraOffsetFloatCurve = void 0,
            this.IsModifiedArmOffset = !1, this.ArmOffset = Vector_1.Vector.Create(), this
            .IsUseArmOffsetFloatCurve = !1, this.ArmOffsetFloatCurve = void 0, this.ArmRotationPitchEval = void 0,
            this.ArmRotationYawEval = void 0, this.ArmRotationRollEval = void 0, this
            .ArmRotationAdditionalPitchEval = void 0, this.ArmRotationAdditionalYawEval = void 0, this
            .ArmRotationAdditionalRollEval = void 0, this.CameraOffsetEval = void 0, this
            .CameraOffsetAdditionalEval = void 0, this.Name = i.ModifySettingsAdditional.Name, this.ArmLength = i
            .ArmLength, this.ArmLengthAdditional = i.ArmLengthAdditional, this.ArmRotation = Rotator_1.Rotator
            .Create(i.ArmRotation), this.ArmRotationAdditional = Rotator_1.Rotator.Create(i.ArmRotationAdditional),
            this.CameraFov = i.CameraFov, this.CameraOffset = Vector_1.Vector.Create(i.CameraOffset), this
            .CameraOffsetAdditional = Vector_1.Vector.Create(i.CameraOffsetAdditional), this.IsLockInput = i
            .IsLockInput, this.IsModifiedArmLength = i.IsModifiedArmLength, this.IsModifiedArmRotation = i
            .IsModifiedArmRotation, this.IsModifiedArmRotationPitch = i.IsModifiedArmRotationPitch, this
            .IsModifiedArmRotationRoll = i.IsModifiedArmRotationRoll, this.IsModifiedArmRotationYaw = i
            .IsModifiedArmRotationYaw, this.IsModifiedCameraFov = i.IsModifiedCameraFov, this
            .IsModifiedCameraOffset = i.IsModifiedCameraOffset, this.IsModifiedCameraOffsetX = i
            .IsModifiedCameraOffsetX, this.IsModifiedCameraOffsetY = i.IsModifiedCameraOffsetY, this
            .IsModifiedCameraOffsetZ = i.IsModifiedCameraOffsetZ, this.IsModifiedCameraLens = i
            .ModifySettingsAdditional.IsModifiedCameraLens, this.OverrideCameraInput = i.OverrideCameraInput, this
            .ResetFinalArmLength = i.ResetFinalArmLength, this.IsResetFinalArmLengthToSpecificValue = i
            .IsResetFinalArmLengthToSpecificValue, this.ResetFinalArmLengthToSpecificValue = i
            .ResetFinalArmLengthToSpecificValue, this.IsResetFinalArmLengthToDynamicValue = i
            .IsResetFinalArmLengthToDynamicValue;
        for (let t = this.ResetFinalArmLengthToDynamicValueList.length = 0; t < i.ResetFinalArmLengthToDynamicValue
            .Num(); t++) this.ResetFinalArmLengthToDynamicValueList.push(new ResetFinalArmLengthToDynamicValueData(i
            .ResetFinalArmLengthToDynamicValue.Get(t)));
        this.ResetFinalArmRotation = i.ResetFinalArmRotation, this.IsResetFinalArmRotationToSpecificPitch = i
            .IsResetFinalArmRotationToSpecificPitch, this.ResetFinalArmRotationToSpecificPitch = i
            .ResetFinalArmRotationToSpecificPitch, this.IsResetFinalArmRotationToSpecificYaw = i
            .IsResetFinalArmRotationToSpecificYaw, this.ResetFinalArmRotationToSpecificYaw = i
            .ResetFinalArmRotationToSpecificYaw, this.StopModifyOnMontageEnd = i.StopModifyOnMontageEnd, this
            .StopModifyOnZoomInput = i.StopModifyOnZoomInput, this.IsLerpArmLocation = i.IsLerpArmLocation, this
            .IsSwitchModifier = i.IsSwitchModifier, this.IsUseArmLengthFloatCurve = i.ModifySettingsAdditional
            .IsUseArmLengthFloatCurve, this.IsUseArmLengthFloatCurve && (this.ArmLengthFloatCurve = CurveUtils_1
                .CurveUtils.CreateCurveByStruct(i.ModifySettingsAdditional.ArmLengthFloatCurve)), this
            .IsUseArmRotationFloatCurve = i.ModifySettingsAdditional.IsUseArmRotationFloatCurve, this
            .IsUseArmRotationFloatCurve && (this.ArmRotationFloatCurve = CurveUtils_1.CurveUtils
                .CreateCurveByStruct(i.ModifySettingsAdditional.ArmRotationFloatCurve)), this.IsUseFovFloatCurve = i
            .ModifySettingsAdditional.IsUseFovFloatCurve, this.IsUseFovFloatCurve && (this.FovFloatCurve =
                CurveUtils_1.CurveUtils.CreateCurveByStruct(i.ModifySettingsAdditional.FovFloatCurve)), this
            .IsUseLensFloatCurve = i.ModifySettingsAdditional.IsUseLensFloatCurve, this.IsUseLensFloatCurve && (this
                .LensFloatCurve = CurveUtils_1.CurveUtils.CreateCurveByStruct(i.ModifySettingsAdditional
                    .LensFloatCurve)), this.CameraLens = i.ModifySettingsAdditional.CameraLens, this
            .IsForcePlayModify = i.IsForcePlayModify, this.IsUseCameraOffsetFloatCurve = i.ModifySettingsAdditional
            .IsUseCameraOffsetFloatCurve, this.IsUseCameraOffsetFloatCurve && (this.CameraOffsetFloatCurve =
                CurveUtils_1.CurveUtils.CreateCurveByStruct(i.ModifySettingsAdditional.CameraOffsetFloatCurve)),
            this.IsModifiedArmOffset = i.ModifySettingsAdditional.IsModifiedArmOffset, this.ArmOffset.DeepCopy(i
                .ModifySettingsAdditional.ArmOffset), this.IsUseArmOffsetFloatCurve = i.ModifySettingsAdditional
            .IsUseArmOffsetFloatCurve, this.IsUseArmOffsetFloatCurve && (this.ArmOffsetFloatCurve = CurveUtils_1
                .CurveUtils.CreateCurveByStruct(i.ModifySettingsAdditional.ArmOffsetFloatCurve)), 1 === i
            .ArmRotationType && i.ArmRotationCurve ? (this.ArmRotationPitchEval = new CurveFloatEvaluator(i
                .ArmRotationCurve, "Y"), this.ArmRotationYawEval = new CurveFloatEvaluator(i.ArmRotationCurve,
                "Z"), this.ArmRotationRollEval = new CurveFloatEvaluator(i.ArmRotationCurve, "X")) : (this
                .ArmRotationPitchEval = new ConstEvaluator(i.ArmRotation.Pitch), this.ArmRotationYawEval =
                new ConstEvaluator(i.ArmRotation.Yaw), this.ArmRotationRollEval = new ConstEvaluator(i.ArmRotation
                    .Roll)), 1 === i.ArmRotationAdditionalType && i.ArmRotationAdditionalCurve ? (this
                .ArmRotationAdditionalPitchEval = new CurveFloatEvaluator(i.ArmRotationAdditionalCurve, "Y"), this
                .ArmRotationAdditionalYawEval = new CurveFloatEvaluator(i.ArmRotationAdditionalCurve, "Z"), this
                .ArmRotationAdditionalRollEval = new CurveFloatEvaluator(i.ArmRotationAdditionalCurve, "X")) : (this
                .ArmRotationAdditionalPitchEval = new ConstEvaluator(i.ArmRotationAdditional.Pitch), this
                .ArmRotationAdditionalYawEval = new ConstEvaluator(i.ArmRotationAdditional.Yaw), this
                .ArmRotationAdditionalRollEval = new ConstEvaluator(i.ArmRotationAdditional.Roll)), 1 === i
            .CameraOffsetType && i.CameraOffsetCurve ? this.CameraOffsetEval = new CurveVectorEvaluator(i
                .CameraOffsetCurve) : this.CameraOffsetEval = new ConstVectorEvaluator(i.CameraOffset), 1 === i
            .CameraOffsetAdditionalType && i.CameraOffsetAdditionalCurve ? this.CameraOffsetAdditionalEval =
            new CurveVectorEvaluator(i.CameraOffsetAdditionalCurve) : this.CameraOffsetAdditionalEval =
            new ConstVectorEvaluator(i.CameraOffsetAdditional)
    }
}
class CameraModifyController extends CameraControllerBase_1.CameraControllerBase {
    constructor(t) {
        super(t), this.ModifyArmLengthLagSpeed = 0, this.ModifyArmOffsetLagSpeed = 0, this
            .ModifyCameraOffsetLagSpeed = 0, this.ModifyArmRotationLagSpeed = 0, this.ModifyFovLagSpeed = 0,
            this.ModifyInstance = 0, this._ue = -0, this.uue = void 0, this.cue = -0, this.mue = -0, this
            .due = -0, this.Cue = -0, this.gue = !1, this.fue = void 0, this.pue = void 0, this.vue = !1, this
            .IsModifyFadeOut = !1, this.CurrentBlendState = 0, this.ModifyFadeOutData = new CameraFadeOutData,
            this.ModifySettings = void 0, this.j1_ = void 0, this.ModifyMontage = void 0, this.Eue = void 0,
            this.ModifyArmLength = !1, this.ModifyArmOffset = !1, this.Sue = !1, this.cpa = !1, this.mpa = !1,
            this.dpa = !1, this.Iue = !1, this.$EC = void 0, this.Tue = void 0, this.QdC = void 0, this.Lue =
            "", this.Due = Vector_1.Vector.Create(), this.Rue = Vector_1.Vector.Create(), this.Uue = !1, this
            .Aue = !1, this.Pue = !1, this.Cpa = !0, this.gpa = !0, this.fpa = !0, this.K3p =
            new CameraBlendOutData, this.wue = Quat_1.Quat.Create(), this.ppa = 0, this.vpa = 0, this.Mpa = 0,
            this.WEC = new ModifyEndContext, this.bue = Rotator_1.Rotator.Create(), this.que = Rotator_1.Rotator
            .Create(), this.wdc = Rotator_1.Rotator.Create(), this.Fra = Vector_1.Vector.Create(), this.Nue =
            Rotator_1.Rotator.Create(), this.Rdc = Rotator_1.Rotator.Create(), this.Vue =
            new FightCameraLogicComponent_1.VirtualCamera, this.Hue = new FightCameraLogicComponent_1
            .VirtualCamera, this.jue = 0, this.Wue = Vector_1.Vector.Create(), this.Gue = Rotator_1.Rotator
            .Create(), this.EPn = Rotator_1.Rotator.Create(), this.Adc = Rotator_1.Rotator.Create(), this.Pdc =
            Rotator_1.Rotator.Create(), this.az = Quat_1.Quat.Create(), this.KJ = Quat_1.Quat.Create(), this
            .Lz = Vector_1.Vector.Create(), this.Qqm = !0, this.Kqm = !0, this.IsDebugCurveEval = !1, this.Gjs =
            () => {
                this.ModifyMontage && this.ModifyMontage !== this.Eue?.GetCurrentActiveMontage() && this
                    .EndModify(!0, !0)
            }, this.Kue = (t, i) => {
                this.ModifyMontage && this.ModifyMontage !== this.Eue?.GetCurrentActiveMontage() && this
                    .EndModify(!0, !0)
            }, this.Xue = t => {
                this.ModifyMontage && this.ModifyMontage !== t && this.EndModify(!0, !0)
            }, this.$ue = t => {
                t === this.Tue?.EntityId && this.EndModify(!0, !1)
            }, this.CMl = (t, i) => {
                i?.Valid && i.Entity === this.QdC && this.EndModify(!0, !0)
            }, this.KEC = (t, i, s, h, e, r) => {
                e && r && (this.IsModified && this.$EC?.IsValid() && CameraUtility_1.CameraUtility
                    .CheckFormationControlState(ModelManager_1.ModelManager.CharacterModel.GetHandle(this
                        .$EC.EntityId), !0, !1) && this.EndModify(!0, !0), this.EndModifyFadeOut(!0))
            }, this.QEC = (t, i, s) => {
                if (s && this.IsModified)
                    for (const h of this.ModifySettings.ResetFinalArmLengthToDynamicValueList)
                        if (1 === h.ArmLengthDynamicValueType && h.SkillId === i) return this.WEC.Clear(), this
                            .WEC.ArmLengthDynamicValueType = 1, this.WEC.SkillId = i, void this.EndModify(!
                                0, !0, this.WEC)
            }, this.Yue = !1, this.qo0 = new UniqueLockingHandler_1.UniqueLockingHandler, this.OnChangeRole = (
                t, i) => {
                this.ModifySettings?.IsSwitchModifier || this.EndModify(!0, !0)
            }, this.Jue = 0
    }
    get yue() {
        return this.cpa || this.mpa || this.dpa
    }
    get IsAiming() {
        return this.Yue
    }
    set IsAiming(t) {
        this.Yue !== t && (this.Yue = t, this.Yue ? this.Lock(this) : this.Unlock(this))
    }
    Name() {
        return "ModifyController"
    }
    OnInit() {
        this.SetConfigMap(1, "ModifyArmLengthLagSpeed"), this.SetConfigMap(2, "ModifyCameraOffsetLagSpeed"),
            this.SetConfigMap(3, "ModifyArmRotationLagSpeed"), this.SetConfigMap(4, "ModifyFovLagSpeed"), this
            .SetConfigMap(5, "ModifyArmOffsetLagSpeed")
    }
    OnDisable() {
        this.IsModified && this.EndModify(!0, !1), this.IsModifyFadeOut && this.EndModifyFadeOut()
    }
    UpdateInternal(t) {
        this.IsAiming = this.Camera.ContainsTag(428837378), this.IsAiming || (this.zue(t), this.Zue(t))
    }
    UpdateDeactivateInternal(t) {
        this.IsAiming = this.Camera.ContainsTag(428837378), this.IsAiming || this.zue(t)
    }
    get IsActivate() {
        return super.IsActivate || !!this.ModifySettings?.IsForcePlayModify
    }
    get IsModified() {
        return !!this.ModifySettings
    }
    ApplyCameraModify(t, i, s, h, e, r, a, o, _, n, l, v) {
        if (!super.IsActivate && !r.IsForcePlayModify) return INVALID_MODIFY_INSTANCE;
        if (this.IsCameraModifyLocked()) return INVALID_MODIFY_INSTANCE;
        if (t && "None" !== t.TagName && !this.Camera.ContainsTag(t.TagId)) return INVALID_MODIFY_INSTANCE;
        if (r.Priority < this.Jue) return INVALID_MODIFY_INSTANCE;
        ++this.ModifyInstance, Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "ApplyCameraModify", [
            "tag", t?.TagName
        ], ["montage", a?.GetName()], ["ArmLengthAddition", r.CameraOffsetAdditional], [
            "ModifyInstance", this.ModifyInstance
        ]);
        var d = this.IsModified || this.IsModifyFadeOut,
            u = (this.IsDebugCurveEval && d && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 104,
                "[CurveEval][Interrupt] 新 Modify 打断旧 Modify", ["prevModifyName", this.ModifySettings
                    ?.Name ?? "FadeOut"
                ], ["newModifyName", r.ModifySettingsAdditional.Name], ["isModified", this.IsModified], [
                    "isModifyFadeOut", this.IsModifyFadeOut
                ]), this.IsModified && (this.ModifyArmLength || !!this.ModifySettings?.IsModifiedArmLength)),
            c = this.IsModified && (this.ModifyArmOffset || !!this.ModifySettings?.IsModifiedArmOffset),
            M = d && this.Iue,
            U = this.IsModified && (this.Uue || !!this.ModifySettings?.IsModifiedCameraFov),
            L = this.IsModified && (this.Sue || !!this.ModifySettings?.IsModifiedCameraOffset);
        return this.EndModify(!d, !1), this.gue = M, this.Jue = r.Priority, t && "None" !== t.TagName && (this
                .uue = t), this.Camera.CameraAdjustController.Lock(this), this.Camera.CameraGuideController
            .Lock(this), this.Camera.CopyVirtualCamera(this.Hue, this.Camera.CurrentCamera), d || this.Camera
            .CopyVirtualCamera(this.Vue, this.Hue), this.cue = i, this.mue = s, this.due = h, this.Cue = e, this
            .fue = o instanceof CurveBase_1.CurveBase ? o : CurveUtils_1.CurveUtils.CreateCurveByStruct(o), this
            .pue = _ instanceof CurveBase_1.CurveBase ? _ : CurveUtils_1.CurveUtils.CreateCurveByStruct(_), this
            ._ue = 0, this.ModifySettings = new CameraModify(r), this.j1_ = a, this.$EC = v, this.ModifySettings
            .StopModifyOnMontageEnd && a instanceof UE.AnimMontage && (this.ModifyMontage = a, this.Eue = this
                .Gqn(n, v), this.Eue?.OnMontageStarted.Add(this.Xue), this.Eue?.OnMontageEnded.Add(this.Kue),
                this.Eue?.OnAllMontageInstancesEnded.Add(this.Gjs)), this.ModifyArmLength = u || !MathUtils_1
            .MathUtils.IsNearlyEqual(this.ModifySettings.ArmLengthAdditional, 0), this.ModifyArmOffset = c, this
            .Sue = L || !this.ModifySettings.CameraOffsetAdditional.IsNearlyZero(MathUtils_1.MathUtils
                .KindaSmallNumber), this.cpa = !MathUtils_1.MathUtils.IsNearlyZero(this.ModifySettings
                .ArmRotationAdditional.Pitch, MathUtils_1.MathUtils.KindaSmallNumber), this.mpa = !MathUtils_1
            .MathUtils.IsNearlyZero(this.ModifySettings.ArmRotationAdditional.Yaw, MathUtils_1.MathUtils
                .KindaSmallNumber), this.dpa = !MathUtils_1.MathUtils.IsNearlyZero(this.ModifySettings
                .ArmRotationAdditional.Roll, MathUtils_1.MathUtils.KindaSmallNumber), this.Iue = !!n, this.Tue =
            n, this.QdC = n?.GetEntityNoBlueprint(), this.Lue = l, this.Iue && EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CharOnRoleDead, this.$ue), this.QdC?.Valid && this.XdC() &&
            EventSystem_1.EventSystem.AddWithTarget(this.QdC, EventDefine_1.EEventName.VisionMorphEnd, this
            .CMl), this.jue = this.Camera.CameraAutoController.CurrentAutoCameraArmLengthAddition, this.Wue
            .DeepCopy(this.Camera.CameraAutoController.CurrentAutoCameraArmOffset), this.Uue = U || this
            .ModifySettings.IsModifiedCameraFov, this.Aue = this.ModifySettings.IsModifiedCameraLens, this
            .ModifySettings.OverrideCameraInput && ((this.cpa || this.ModifySettings.IsModifiedArmRotation &&
                    this.ModifySettings.IsModifiedArmRotationPitch) && this.Camera.CameraInputController
                .LockArmRotationPitch(this), (this.mpa || this.ModifySettings.IsModifiedArmRotation && this
                    .ModifySettings.IsModifiedArmRotationYaw) && this.Camera.CameraInputController
                .LockArmRotationYaw(this), this.ModifyArmLength || this.ModifySettings.IsModifiedArmLength) &&
            this.Camera.CameraInputController.LockArmLength(this), this.ModifySettings.IsLockInput && this
            .Camera.CameraInputController.Lock(this), (this.yue || this.ModifySettings.IsModifiedArmRotation) &&
            this.Camera.CameraInputController.ResetCameraInput(), this.wue.Reset(), this.Cpa = !0, this.gpa = !
            0, this.fpa = !0, this.K3p.Reset(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .PlayCameraLevelSequence, this.KEC) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .PlayCameraLevelSequence, this.KEC), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .CharBeforeSkill, this.QEC) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CharBeforeSkill, this.QEC), this.ModifyInstance
    }
    Zue(e) {
        if (this.IsModified) {
            if (this._ue += e, this.uue && !this.vue)
                if (this.Camera.ContainsTag(this.uue.TagId)) this._ue > this.mue && (this._ue = this.mue);
                else if (this._ue < this.mue + this.cue) return void this.EndModify(!0, !0);
            let t = void 0,
                i = 0,
                s = 0,
                h = 0;
            var r;
            this._ue < this.mue ? (t = 1, h = this._ue / this.mue, i = 0 < this.mue ? this.fue.GetCurrentValue(
                    this._ue / this.mue) : 1, s = 0 < this.mue ? this.fue.GetOffsetRate((this._ue - e) /
                    this.mue, e / this.mue) : 1) : this._ue < this.mue + this.cue ? (t = 2, i = 1, s = 1) : (t =
                    3, r = this._ue - this.mue - this.cue, i = 0 < this.due ? this.pue.GetCurrentValue(r / this
                        .due) : 1, s = 0 < this.due ? this.pue.GetOffsetRate((r - e) / this.due, e / this.due) :
                    1, this.Jue = 0), this.CurrentBlendState = t, this.ece(), this.tce(t, i, s), this.ice(t, i,
                    s), this.oce(t, i, h), this.Vra(t, i, h), this.rce(t, i, h), this.nce(t, i, h), this.sce(t,
                    i, h), this.ace(t, i, h), this._ue > this.mue + this.cue + this.due ? this.EndModify(!0, !
                1) : this.ModifySettings.StopModifyOnZoomInput && (this.ModifyArmLength || this.ModifySettings
                    .IsModifiedArmLength) && this._q1() && this.EndModify(!0, !0)
        }
    }
    tce(t, i, s) {
        if (this.Iue)
            if (this.Tue?.Mesh?.IsValid()) switch (this.Due.FromUeVector(this.Tue.Mesh.D_GetSocketLocation(
                    FNameUtil_1.FNameUtil.GetDynamicFName(this.Lue))), t) {
                case 1:
                    this.Lz.DeepCopy(this.gue ? this.Rue : this.Camera.PlayerLocation), Vector_1.Vector
                        .Lerp(this.Lz, this.Due, i, this.Camera.PlayerLocation), this.Rue.DeepCopy(this
                            .Camera.PlayerLocation), this.Iue = !0;
                    break;
                case 2:
                    this.Camera.PlayerLocation.DeepCopy(this.Due), this.Rue.DeepCopy(this.Camera
                        .PlayerLocation), this.Iue = !0;
                    break;
                case 3:
                    Vector_1.Vector.Lerp(this.Rue, this.Camera.PlayerLocation, i, this.Camera
                        .PlayerLocation), this.Rue.DeepCopy(this.Camera.PlayerLocation), this.Iue = !0;
                    break;
                default:
                    this.Iue = !1
            } else this.EndModify(!0, !1)
    }
    ice(t, i, s) {
        if (this.ModifySettings.IsLerpArmLocation) {
            switch (t) {
                case 1:
                    Vector_1.Vector.Lerp(this.Camera.CurrentCamera.ArmLocation, this.Camera.PlayerLocation, s,
                        this.Camera.DesiredCamera.ArmLocation), Vector_1.Vector.Lerp(this.Wue, Vector_1
                        .Vector.Create(0, 0, 0), s, this.Camera.CameraAutoController
                        .CurrentAutoCameraArmOffset);
                    break;
                case 3:
                    Vector_1.Vector.Lerp(this.Camera.CurrentCamera.ArmLocation, this.Camera.TmpArmLocation, s,
                        this.Camera.DesiredCamera.ArmLocation), Vector_1.Vector.Lerp(Vector_1.Vector.Create(
                            0, 0, 0), this.Wue, s, this.Camera.CameraAutoController
                        .CurrentAutoCameraArmOffset);
                    break;
                default:
                    this.Camera.DesiredCamera.ArmLocation.DeepCopy(this.Camera.PlayerLocation), this.Camera
                        .CameraAutoController.CurrentAutoCameraArmOffset.Set(0, 0, 0)
            }
            this.Camera.IsModifiedArmLocation = !0
        }
    }
    oce(s, h, e) {
        if (this.ModifySettings.IsModifiedArmLength || this.ModifyArmLength) {
            let t = h,
                i = 0;
            var r = this.Camera.GetArmLengthWithSetting(this.Camera.CurrentCamera);
            switch (i = this.ModifySettings.IsModifiedArmLength ? this.ModifySettings.ArmLength / r : this
                .Camera.GetArmLengthWithSettingAndZoom(this.Vue) / r, this.ModifyArmLength && (i += this
                    .ModifySettings.ArmLengthAdditional / r, i = Math.max(i, this.Camera.CurrentCamera
                        .MinArmLength / r)), s) {
                case 1:
                    this.ModifySettings.IsUseArmLengthFloatCurve && (t = this.ModifySettings.ArmLengthFloatCurve
                            .GetCurrentValue(e)), this.Camera.DesiredCamera.ZoomModifier = MathUtils_1.MathUtils
                        .Lerp(this.Hue.ZoomModifier, i, t), this.ModifySettings.IsModifiedArmLength && (this
                            .Camera.CameraAutoController.CurrentAutoCameraArmLengthAddition = MathUtils_1
                            .MathUtils.Lerp(this.jue, 0, t));
                    break;
                case 2:
                    this.Camera.DesiredCamera.ZoomModifier = i, this.ModifySettings.IsModifiedArmLength && (this
                        .Camera.CameraAutoController.CurrentAutoCameraArmLengthAddition = 0);
                    break;
                case 3:
                    this.Camera.DesiredCamera.ZoomModifier = MathUtils_1.MathUtils.Lerp(i, MathUtils_1.MathUtils
                        .Clamp(this.Fl1(), this.Camera.CurrentCamera.MinArmLength, this.Camera.CurrentCamera
                            .MaxArmLength) / this.Camera.GetArmLengthWithSetting(this.Camera.CurrentCamera),
                        h), this.ModifySettings.IsModifiedArmLength && (this.Camera.CameraAutoController
                        .CurrentAutoCameraArmLengthAddition = MathUtils_1.MathUtils.Lerp(0, this.jue, h))
            }
            this.Camera.IsModifiedArmLength = !0, this.Camera.IsModifiedZoomModifier = !0, this.Camera
                .DesiredCamera.ZoomModifier <= MathUtils_1.MathUtils.SmallNumber && this.Qqm && (this.Qqm = !1,
                    Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 57,
                    "[DebugZoomModifier UpdateArmLengthModifier]", ["state", s], ["DesiredCamera.ZoomModifier",
                        this.Camera.DesiredCamera.ZoomModifier
                    ], ["this.StartVirtualCamera.ZoomModifier", this.Hue.ZoomModifier], ["targetZoomModifier",
                        i], ["ratio", t], ["Anim", this.j1_?.GetName() ?? "None"], ["CameraConfigTags", this
                        .Camera.CameraConfigController.GetCameraConfigTagsContent()
                    ])
        }
    }
    Vra(i, s, h) {
        if (this.ModifySettings.IsModifiedArmOffset || this.ModifyArmOffset) {
            this.Fra.DeepCopy(this.ModifySettings.ArmOffset);
            let t = s;
            switch (i) {
                case 1:
                    this.ModifySettings.IsUseArmOffsetFloatCurve && (t = this.ModifySettings.ArmOffsetFloatCurve
                        .GetCurrentValue(h)), Vector_1.Vector.Lerp(this.Hue.ArmOffset, this.Fra, t, this
                        .Camera.DesiredCamera.ArmOffset);
                    break;
                case 2:
                    this.Camera.DesiredCamera.ArmOffset.DeepCopy(this.Fra);
                    break;
                case 3:
                    var e = Vector_1.Vector.Create(this.Camera.ArmOffsetX, this.Camera.ArmOffsetY, this.Camera
                        .ArmOffsetZ);
                    Vector_1.Vector.Lerp(this.Fra, e, t, this.Camera.DesiredCamera.ArmOffset)
            }
            this.Camera.IsModifiedCameraOffset = !0
        }
    }
    rce(i, s, h) {
        if (this.ModifySettings.IsModifiedCameraOffset || this.Sue) {
            var e, r, a, o = Vector_1.Vector.Create();
            this.ModifySettings.IsModifiedCameraOffset ? (e = this.ModifySettings.CameraOffsetEval.GetValue(this
                        ._ue), r = this.ModifySettings.IsModifiedCameraOffsetX ? e.X : this.Camera
                    .CameraOffsetX, a = this.ModifySettings.IsModifiedCameraOffsetY ? e.Y : this.Camera
                    .CameraOffsetY, e = this.ModifySettings.IsModifiedCameraOffsetZ ? e.Z : this.Camera
                    .CameraOffsetZ, o.Set(r, a, e)) : (o.X = this.Camera.CameraOffsetX, o.Y = this.Camera
                    .CameraOffsetY, o.Z = this.Camera.CameraOffsetZ), this.Sue && (r = this.ModifySettings
                    .CameraOffsetAdditionalEval.GetValue(this._ue), o.X += r.X, o.Y += r.Y, o.Z += r.Z), this
                .IsDebugCurveEval && (a = this.Camera.DesiredCamera.CameraOffset, Log_1.Log.CheckInfo()) &&
                Log_1.Log.Info("Camera", 104, "[CurveEval][CameraOffset]", ["state", i], ["t", this._ue], [
                    "alpha", s
                ], ["targetX", o.X], ["targetY", o.Y], ["targetZ", o.Z], ["desiredX", a.X], ["desiredY", a
                    .Y], ["desiredZ", a.Z]);
            let t = s;
            switch (i) {
                case 1:
                    this.ModifySettings.IsUseCameraOffsetFloatCurve && (t = this.ModifySettings
                        .CameraOffsetFloatCurve.GetCurrentValue(h)), Vector_1.Vector.Lerp(this.Hue
                        .CameraOffset, o, t, this.Camera.DesiredCamera.CameraOffset);
                    break;
                case 2:
                    this.Camera.DesiredCamera.CameraOffset.DeepCopy(o);
                    break;
                case 3:
                    this.K3p.SetBlendOutCameraOffset(o);
                    var _ = Vector_1.Vector.Create(this.Camera.CameraOffsetX, this.Camera.CameraOffsetY, this
                        .Camera.CameraOffsetZ);
                    Vector_1.Vector.Lerp(this.K3p.CameraOffset, _, t, this.Camera.DesiredCamera.CameraOffset)
            }
            this.Camera.IsModifiedCameraOffset = !0
        }
    }
    nce(t, i, s) {
        this.bue.FromUeRotator(this.Camera.PlayerRotator), this.Iue && (this.Tue instanceof TsBaseCharacter_1
                .default && this.Tue.CharacterActorComponent?.Valid ? this.bue.FromUeRotator(this.Tue
                    .CharacterActorComponent.ActorRotationProxy) : this.Tue instanceof TsBaseVehicle_1
                .default && this.Tue.VehicleActorComponent?.Valid && this.bue.FromUeRotator(this.Tue
                    .VehicleActorComponent.ActorRotationProxy)), this.Camera.IsInNormalGravityMode() ? this.Nue
            .DeepCopy(this.lce()) : this.Nue.DeepCopy(this.xdc()), this.bue.Quaternion(this.az), this.Camera
            .GravityInverseQuat.Multiply(this.az, this.KJ), this.KJ.Rotator(this.Gue), this.bue.DeepCopy(this
                .Gue), GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Nue, this.Camera.GravityInverseQuat,
                this.Rdc), this.Spa(t, i, s, this.bue.Pitch, this.Rdc.Pitch), this.Epa(t, i, s, this.bue.Yaw,
                this.Rdc.Yaw), this.ypa(t, i, s, this.bue.Roll, this.Rdc.Roll)
    }
    Spa(i, s, h, e, r) {
        if (!this.Camera.IsModifiedArmRotationPitch && (this.ModifySettings.IsModifiedArmRotation && this
                .ModifySettings.IsModifiedArmRotationPitch || this.cpa) && (this.ModifySettings.IsLockInput || !
                this.Pue)) {
            this.Camera.IsInNormalGravityMode() ? this.ppa = this.Hue.ArmRotation.Pitch : this.ppa =
                GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Hue.ArmRotation, this.Camera
                    .GravityInverseQuat, this.Gue)
                .Pitch, this.Q3p(e), this.cpa && (this.ppa += this.GetTargetRotatorAdditional(0)), this.Camera
                .IsModifiedArmRotationPitch = this.ModifySettings.IsModifiedArmRotationPitch || this.cpa;
            let t = s;
            switch (this.Gue.DeepCopy(this.Camera.DesiredCamera.ArmRotation), this.Gue.Quaternion(this.az), i) {
                case 1:
                    var a;
                    this.ModifySettings.IsUseArmRotationFloatCurve && (t = this.ModifySettings
                            .ArmRotationFloatCurve.GetCurrentValue(h)), this.Camera.IsInNormalGravityMode() ?
                        this.Camera.DesiredCamera.ArmRotation.Pitch = Rotator_1.Rotator.AxisLerp(this.Hue
                            .ArmRotation.Pitch, this.ppa, t) : (a = GravityUtils_1.GravityUtils
                            .GetRotatorInGravity(this.Hue.ArmRotation, this.Camera.GravityInverseQuat, this.Gue)
                            .Pitch, GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera
                                .ArmRotation, this.Camera.GravityInverseQuat, this.EPn), this.EPn.Pitch =
                            Rotator_1.Rotator.AxisLerp(a, this.ppa, t), GravityUtils_1.GravityUtils
                            .GetRotatorInNormal(this.EPn, this.Camera.GravityQuat, this.Camera.DesiredCamera
                                .ArmRotation));
                    break;
                case 2:
                    this.Camera.IsInNormalGravityMode() ? this.Camera.DesiredCamera.ArmRotation.Pitch = this
                        .ppa : (GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera
                                .ArmRotation, this.Camera.GravityInverseQuat, this.EPn), this.EPn.Pitch = this
                            .ppa, GravityUtils_1.GravityUtils.GetRotatorInNormal(this.EPn, this.Camera
                                .GravityQuat, this.Camera.DesiredCamera.ArmRotation));
                    break;
                case 3:
                    this.K3p.SetBlendOutArmRotationPitch(this.ppa), this.Camera.IsInNormalGravityMode() ? this
                        .Camera.DesiredCamera.ArmRotation.Pitch = Rotator_1.Rotator.AxisLerp(this.K3p
                            .ArmRotationPitch, r, t) : (GravityUtils_1.GravityUtils.GetRotatorInGravity(this
                                .Camera.DesiredCamera.ArmRotation, this.Camera.GravityInverseQuat, this.EPn),
                            this.EPn.Pitch = Rotator_1.Rotator.AxisLerp(this.K3p.ArmRotationPitch, r, t),
                            GravityUtils_1.GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat,
                                this.Camera.DesiredCamera.ArmRotation))
            }
        }
    }
    Epa(i, s, h, e, r) {
        if (!this.Camera.IsModifiedArmRotationYaw && (this.ModifySettings.IsModifiedArmRotation && this
                .ModifySettings.IsModifiedArmRotationYaw || this.mpa) && (this.ModifySettings.IsLockInput || !
                this.Pue)) {
            this.Camera.IsInNormalGravityMode() ? this.vpa = this.Hue.ArmRotation.Yaw : this.vpa =
                GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Hue.ArmRotation, this.Camera
                    .GravityInverseQuat, this.Gue)
                .Yaw, this.X3p(e), this.mpa && (this.vpa += this.GetTargetRotatorAdditional(1)), this.Camera
                .IsModifiedArmRotationYaw = this.ModifySettings.IsModifiedArmRotationYaw || this.mpa;
            let t = s;
            switch (i) {
                case 1:
                    var a;
                    this.ModifySettings.IsUseArmRotationFloatCurve && (t = this.ModifySettings
                            .ArmRotationFloatCurve.GetCurrentValue(h)), this.Camera.IsInNormalGravityMode() ?
                        this.Camera.DesiredCamera.ArmRotation.Yaw = Rotator_1.Rotator.AxisLerp(this.Hue
                            .ArmRotation.Yaw, this.vpa, t) : (a = GravityUtils_1.GravityUtils
                            .GetRotatorInGravity(this.Hue.ArmRotation, this.Camera.GravityInverseQuat, this.Gue)
                            .Yaw, GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera
                                .ArmRotation, this.Camera.GravityInverseQuat, this.EPn), this.EPn.Yaw =
                            Rotator_1.Rotator.AxisLerp(a, this.vpa, t), GravityUtils_1.GravityUtils
                            .GetRotatorInNormal(this.EPn, this.Camera.GravityQuat, this.Camera.DesiredCamera
                                .ArmRotation));
                    break;
                case 2:
                    this.Camera.IsInNormalGravityMode() ? this.Camera.DesiredCamera.ArmRotation.Yaw = this.vpa :
                        (GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation,
                                this.Camera.GravityInverseQuat, this.EPn), this.EPn.Yaw = this.vpa,
                            GravityUtils_1.GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat,
                                this.Camera.DesiredCamera.ArmRotation));
                    break;
                case 3:
                    this.K3p.SetBlendOutArmRotationYaw(this.vpa), this.Camera.IsInNormalGravityMode() ? this
                        .Camera.DesiredCamera.ArmRotation.Yaw = Rotator_1.Rotator.AxisLerp(this.K3p
                            .ArmRotationYaw, r, t) : (GravityUtils_1.GravityUtils.GetRotatorInGravity(this
                                .Camera.DesiredCamera.ArmRotation, this.Camera.GravityInverseQuat, this.EPn),
                            this.EPn.Yaw = Rotator_1.Rotator.AxisLerp(this.K3p.ArmRotationYaw, r, t),
                            GravityUtils_1.GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat,
                                this.Camera.DesiredCamera.ArmRotation))
            }
        }
    }
    ypa(i, s, h, e, r) {
        if (!this.Camera.IsModifiedArmRotationRoll && (this.ModifySettings.IsModifiedArmRotation && this
                .ModifySettings.IsModifiedArmRotationRoll || this.dpa)) {
            this.Camera.IsInNormalGravityMode() ? this.Mpa = this.Hue.ArmRotation.Roll : this.Mpa =
                GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Hue.ArmRotation, this.Camera
                    .GravityInverseQuat, this.Gue)
                .Roll, this.Y3p(e), this.dpa && (this.Mpa += this.GetTargetRotatorAdditional(2)), this.Camera
                .IsModifiedArmRotationRoll = this.ModifySettings.IsModifiedArmRotationRoll || this.dpa;
            let t = s;
            switch (i) {
                case 1:
                    var a;
                    this.ModifySettings.IsUseArmRotationFloatCurve && (t = this.ModifySettings
                            .ArmRotationFloatCurve.GetCurrentValue(h)), this.Camera.IsInNormalGravityMode() ?
                        this.Camera.DesiredCamera.ArmRotation.Roll = Rotator_1.Rotator.AxisLerp(this.Hue
                            .ArmRotation.Roll, this.Mpa, t) : (a = GravityUtils_1.GravityUtils
                            .GetRotatorInGravity(this.Hue.ArmRotation, this.Camera.GravityInverseQuat, this.Gue)
                            .Roll, GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera
                                .ArmRotation, this.Camera.GravityInverseQuat, this.EPn), this.EPn.Roll =
                            Rotator_1.Rotator.AxisLerp(a, this.Mpa, t), GravityUtils_1.GravityUtils
                            .GetRotatorInNormal(this.EPn, this.Camera.GravityQuat, this.Camera.DesiredCamera
                                .ArmRotation));
                    break;
                case 2:
                    this.Camera.IsInNormalGravityMode() ? this.Camera.DesiredCamera.ArmRotation.Roll = this
                        .Mpa : (GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera
                                .ArmRotation, this.Camera.GravityInverseQuat, this.EPn), this.EPn.Roll = this
                            .Mpa, GravityUtils_1.GravityUtils.GetRotatorInNormal(this.EPn, this.Camera
                                .GravityQuat, this.Camera.DesiredCamera.ArmRotation));
                    break;
                case 3:
                    this.K3p.SetBlendOutArmRotationRoll(this.Mpa), this.Camera.IsInNormalGravityMode() ? this
                        .Camera.DesiredCamera.ArmRotation.Roll = Rotator_1.Rotator.AxisLerp(this.K3p
                            .ArmRotationRoll, r, t) : (GravityUtils_1.GravityUtils.GetRotatorInGravity(this
                                .Camera.DesiredCamera.ArmRotation, this.Camera.GravityInverseQuat, this.EPn),
                            this.EPn.Roll = Rotator_1.Rotator.AxisLerp(this.K3p.ArmRotationRoll, r, t),
                            GravityUtils_1.GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat,
                                this.Camera.DesiredCamera.ArmRotation))
            }
        }
    }
    ece() {
        var t, i;
        this.Camera.CharacterInputComponent?.Valid && ([t, i] = this.Camera.CharacterInputComponent
            .GetCameraInput(), Math.abs(t) > MathUtils_1.MathUtils.KindaSmallNumber || Math.abs(i) >
            MathUtils_1.MathUtils.KindaSmallNumber) && (this.Pue = !0)
    }
    _q1() {
        return !!this.Camera.CharacterInputComponent?.Valid && !MathUtils_1.MathUtils.IsNearlyZero(this.Camera
            .CharacterInputComponent.GetZoomInput(), MathUtils_1.MathUtils.KindaSmallNumber)
    }
    lce() {
        return this.ModifySettings.ResetFinalArmRotation ? (this.ModifySettings
            .IsResetFinalArmRotationToSpecificPitch ? this.Nue.Pitch = this.ModifySettings
            .ResetFinalArmRotationToSpecificPitch : this.Nue.Pitch = this.Camera.DesiredCamera.ArmRotation
            .Pitch, this.ModifySettings.IsResetFinalArmRotationToSpecificYaw ? (CameraUtility_1
                .CameraUtility.GetCameraCharacterRotation(this.Gue), this.Nue.Yaw = this.Gue.Yaw + this
                .ModifySettings.ResetFinalArmRotationToSpecificYaw) : this.Nue.Yaw = this.Camera
            .DesiredCamera.ArmRotation.Yaw, this.Nue.Roll = 0, this.Nue) : this.Vue.ArmRotation
    }
    xdc() {
        return this.Nue.Reset(), this.Gue.Reset(), this.ModifySettings.ResetFinalArmRotation ? (this
                .ModifySettings.IsResetFinalArmRotationToSpecificPitch || (this.Nue.Pitch = this.Camera
                    .DesiredCamera.ArmRotation.Pitch), this.ModifySettings
                .IsResetFinalArmRotationToSpecificYaw || (this.Nue.Yaw = this.Camera.DesiredCamera.ArmRotation
                    .Yaw), this.Nue.Roll = 0, GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Nue, this
                    .Camera.GravityInverseQuat, this.EPn), this.ModifySettings
                .IsResetFinalArmRotationToSpecificPitch && (this.EPn.Pitch = this.ModifySettings
                    .ResetFinalArmRotationToSpecificPitch), this.ModifySettings
                .IsResetFinalArmRotationToSpecificYaw && (CameraUtility_1.CameraUtility
                    .GetCameraCharacterRotation(this.Adc), GravityUtils_1.GravityUtils.GetRotatorInGravity(this
                        .Adc, this.Camera.GravityInverseQuat, this.Pdc), this.EPn.Yaw = this.Pdc.Yaw + this
                    .ModifySettings.ResetFinalArmRotationToSpecificYaw), this.EPn.Roll = 0, GravityUtils_1
                .GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat, this.Nue), this.Nue) : this
            .Vue.ArmRotation
    }
    hce() {
        return (this.ModifySettings.ResetFinalArmLength ? this.Camera.DesiredCamera : this.Vue)
            .ArmLength
    }
    Fl1(t = void 0) {
        if (t)
            for (const s of this.ModifySettings.ResetFinalArmLengthToDynamicValueList)
                if (1 === t.ArmLengthDynamicValueType)
                    if (s.ArmLengthDynamicValueType === t.ArmLengthDynamicValueType && s.SkillId === t.SkillId)
                        return s.ArmLength;
        if (this.ModifySettings.ResetFinalArmLength && this.ModifySettings.IsModifiedArmLength) {
            const i = MathUtils_1.MathUtils.Clamp(this.ModifySettings.IsResetFinalArmLengthToSpecificValue ?
                this.ModifySettings.ResetFinalArmLengthToSpecificValue : this.ModifySettings.ArmLength + (
                    this.ModifyArmLength ? this.ModifySettings.ArmLengthAdditional : 0), this.Camera
                .CurrentCamera.MinArmLength, this.Camera.CurrentCamera.MaxArmLength);
            return i
        }
        const i = MathUtils_1.MathUtils.Clamp(this.Vue.ZoomModifier * this.Camera.GetArmLengthWithSetting(this
            .Vue), this.Camera.CurrentCamera.MinArmLength, this.Camera.CurrentCamera.MaxArmLength);
        return i
    }
    sce(i, s, h) {
        if (this.Uue) {
            let t = s;
            var e = this.ModifySettings.IsModifiedCameraFov ? this.ModifySettings.CameraFov : this.Vue.Fov;
            switch (i) {
                case 1:
                    this.ModifySettings.IsUseFovFloatCurve && (t = this.ModifySettings.FovFloatCurve
                        .GetCurrentValue(h)), this.Camera.DesiredCamera.Fov = MathUtils_1.MathUtils.Lerp(
                        this.Hue.Fov, e, t);
                    break;
                case 2:
                    this.Camera.DesiredCamera.Fov = e;
                    break;
                case 3:
                    this.Camera.DesiredCamera.Fov = MathUtils_1.MathUtils.Lerp(e, this.Camera.Fov, t)
            }
            this.Camera.IsModifiedFov = !0
        }
    }
    ace(h, e, r) {
        if (this.Aue) {
            let t = e,
                i = void 0,
                s = 0;
            var a = this.ModifySettings.CameraLens;
            switch (h) {
                case 1:
                    this.ModifySettings.IsUseLensFloatCurve && (t = this.ModifySettings.LensFloatCurve
                            .GetCurrentValue(r)), i = MathUtils_1.MathUtils.Lerp(a.StartFStop, a.EndFStop, t),
                        s = MathUtils_1.MathUtils.Lerp(a.RadialBlurStartIntensity, a.RadialBlurEndIntensity, t);
                    break;
                case 2:
                    i = a.EndFStop, s = a.RadialBlurEndIntensity;
                    break;
                case 3:
                    i = MathUtils_1.MathUtils.Lerp(a.EndFStop, a.StartFStop, t), s = MathUtils_1.MathUtils.Lerp(
                        a.RadialBlurEndIntensity, a.RadialBlurStartIntensity, t)
            }
            this.Camera.ApplyDepthOfField(i, void 0, void 0, void 0), this.Camera.ApplyRadialBlur(s, a
                .RadialBlurCenter, a.RadialBlurRadius, a.RadialBlurHardness, a.RadialBlurPassNumber, a
                .RadialBlurSampleNumber)
        }
    }
    EndModify(t, i, s = void 0) {
        this.IsModified && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 6, "EndModify", ["withFadeOut",
                t]), this.Jue = 0, this.Camera.CameraAdjustController.Unlock(this), this.Camera
            .CameraGuideController.Unlock(this), this.ModifySettings.OverrideCameraInput && ((this.cpa ||
                    this.ModifySettings.IsModifiedArmRotation && this.ModifySettings
                    .IsModifiedArmRotationPitch) && this.Camera.CameraInputController
                .UnlockArmRotationPitch(this), (this.mpa || this.ModifySettings.IsModifiedArmRotation &&
                    this.ModifySettings.IsModifiedArmRotationYaw) && this.Camera.CameraInputController
                .UnlockArmRotationYaw(this), this.ModifyArmLength || this.ModifySettings.IsModifiedArmLength
                ) && this.Camera.CameraInputController.UnlockArmLength(this), t ? this.uce(i, s) : this
            .EndModifyFadeOut(), this.ModifyMontage = void 0, this.j1_ = void 0, this.$EC = void 0, this.Eue
            ?.IsValid() && (this.Eue.OnMontageStarted.Remove(this.Xue), this.Eue.OnMontageEnded.Remove(this
                .Kue), this.Eue.OnAllMontageInstancesEnded.Remove(this.Gjs), this.Eue = void 0), this
            .ModifyArmLength = !1, this.ModifyArmOffset = !1, (this.ModifySettings.IsModifiedCameraOffset ||
                this.Sue) && (this.Sue = !1), this.yue && (this.cpa = !1, this.mpa = !1, this.dpa = !1),
            this.Uue && (this.Uue = !1), this.uue && (this.uue = void 0, this.vue = !1), this.Aue && (this
                .Aue = !1, this.Camera.ExitDepthOfField(), this.Camera.ExitRadialBlur()), this.Pue = !1,
            this.ModifySettings = void 0, this.Camera.CameraInputController.Unlock(this), this.Tue &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead, this.$ue), this.Tue =
            void 0, this.QdC?.Valid && this.XdC() && EventSystem_1.EventSystem.RemoveWithTarget(this.QdC,
                EventDefine_1.EEventName.VisionMorphEnd, this.CMl), this.QdC = void 0, this.Iue = !1, this
            .gue = !1)
    }
    uce(t = !1, i = void 0) {
        this.ModifyFadeOutData.ModifyArmLength = this.ModifySettings.IsModifiedArmLength || this
            .ModifyArmLength, this.ModifyFadeOutData.ModifyArmLength && (this.ModifyFadeOutData.StartArmLength =
                this.Camera.CurrentCamera.ArmLength, this.ModifyFadeOutData.ArmLength = this.hce()), this
            .ModifyFadeOutData.ModifyZoomModifier = this.ModifyFadeOutData.ModifyArmLength, this
            .ModifyFadeOutData.ModifyZoomModifier && (this.ModifyFadeOutData.StartFinalArmLength = this.Camera
                .GetArmLengthWithSettingAndZoom(this.Camera.CurrentCamera, !1), this.ModifyFadeOutData
                .FinalArmLength = this.Fl1(i)), this.ModifyFadeOutData.ModifyArmOffset = this.ModifySettings
            .IsModifiedArmOffset || this.ModifyArmOffset, this.ModifyFadeOutData.ModifyArmOffset && (this
                .ModifyFadeOutData.StartArmOffset = this.Camera.CurrentCamera.ArmOffset, this.ModifyFadeOutData
                .ArmOffset.DeepCopy(this.Vue.ArmOffset)), GravityUtils_1.GravityUtils.GetRotatorInGravity(this
                .Camera.CurrentCamera.ArmRotation, this.Camera.GravityInverseQuat, this.wdc), this.Camera
            .IsInNormalGravityMode() ? this.Nue.DeepCopy(this.lce()) : this.Nue.DeepCopy(this.xdc()),
            GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Nue, this.Camera.GravityInverseQuat, this.Rdc),
            this.ModifyFadeOutData.ModifyArmRotationPitch = (this.cpa || this.ModifySettings
                .IsModifiedArmRotation && this.ModifySettings.IsModifiedArmRotationPitch) && (this
                .ModifySettings.IsLockInput || !this.Pue), this.ModifyFadeOutData.ModifyArmRotationPitch && (
                this.ModifyFadeOutData.StartArmRotationPitch = this.wdc.Pitch, this.ModifyFadeOutData
                .ArmRotationPitch = this.Rdc.Pitch), this.ModifyFadeOutData.ModifyArmRotationYaw = (this.mpa ||
                this.ModifySettings.IsModifiedArmRotation && this.ModifySettings.IsModifiedArmRotationYaw) && (
                this.ModifySettings.IsLockInput || !this.Pue), this.ModifyFadeOutData.ModifyArmRotationYaw && (
                this.ModifyFadeOutData.StartArmRotationYaw = this.wdc.Yaw, this.ModifyFadeOutData
                .ArmRotationYaw = this.Rdc.Yaw), this.ModifyFadeOutData.ModifyArmRotationRoll = (this.dpa ||
                this.ModifySettings.IsModifiedArmRotation && this.ModifySettings.IsModifiedArmRotationRoll) && !
            MathUtils_1.MathUtils.IsNearlyZero(this.Camera.DesiredCamera.ArmRotation.Roll, MathUtils_1.MathUtils
                .KindaSmallNumber), this.ModifyFadeOutData.ModifyArmRotationRoll && (this.ModifyFadeOutData
                .StartArmRotationRoll = this.wdc.Roll, this.ModifyFadeOutData.ArmRotationRoll = 0), this
            .ModifyFadeOutData.ModifyCameraOffset = this.ModifySettings.IsModifiedCameraOffset || this.Sue, this
            .ModifyFadeOutData.ModifyCameraOffset && this.ModifyFadeOutData.StartCameraOffset.DeepCopy(this
                .Camera.CurrentCamera.CameraOffset), this.ModifyFadeOutData.ModifyFov = this.Uue, this
            .ModifyFadeOutData.ModifyFov && (this.ModifyFadeOutData.StartFov = this.Camera.CurrentCamera.Fov,
                this.ModifyFadeOutData.Fov = this.Camera.Fov), this.ModifyFadeOutData.ModifyPlayerLocation =
            this.Iue, this.ModifyFadeOutData.ModifyPlayerLocation && (this.ModifyFadeOutData.StartPlayerLocation
                .DeepCopy(this.Camera.PlayerLocation), this.ModifyFadeOutData.PlayerLocation.DeepCopy(this.Rue)
                ), this.ModifyFadeOutData.ElapsedTime = 0, this.ModifyFadeOutData.FadeOutTotalTime = this.Cue,
            this.ModifyFadeOutData.UseFadeOutTimeLerp = t, this.ModifyFadeOutData.BlendOutCurve = this.pue, this
            .IsModifyFadeOut = this.ModifyFadeOutData.ModifyArmLength || this.ModifyFadeOutData
            .ModifyArmOffset || this.ModifyFadeOutData.ModifyArmRotationPitch || this.ModifyFadeOutData
            .ModifyArmRotationYaw || this.ModifyFadeOutData.ModifyArmRotationRoll || this.ModifyFadeOutData
            .ModifyCameraOffset || this.ModifyFadeOutData.ModifyFov || this.ModifyFadeOutData
            .ModifyPlayerLocation
    }
    EndModifyFadeOut(t = !1) {
        var i;
        t && (t = this.ModifyFadeOutData, i = this.Camera.DesiredCamera, t.ModifyZoomModifier && (i
                .ZoomModifier = t.FinalArmLength / this.Camera.GetArmLengthWithSetting(this.Camera
                    .CurrentCamera), this.Camera.IsModifiedZoomModifier = !0, this.Camera
                .IsModifiedArmLength = !0), t.ModifyArmOffset && (i.ArmOffset = t.ArmOffset, this.Camera
                .IsModifiedArmOffset = !0), t.ModifyCameraOffset && (i.CameraOffset.X = this.Camera
                .CameraOffsetX, i.CameraOffset.Y = this.Camera.CameraOffsetY, i.CameraOffset.Z = this.Camera
                .CameraOffsetZ, this.Camera.IsModifiedCameraOffset = !0), t.ModifyArmRotationPitch && (this
                .Camera.IsInNormalGravityMode() ? i.ArmRotation.Pitch = t.ArmRotationPitch : (GravityUtils_1
                    .GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation, this.Camera
                        .GravityInverseQuat, this.EPn), this.EPn.Pitch = t.ArmRotationPitch, GravityUtils_1
                    .GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat, this.Camera
                        .DesiredCamera.ArmRotation))), t.ModifyArmRotationYaw && (this.Camera
                .IsInNormalGravityMode() ? i.ArmRotation.Yaw = t.ArmRotationYaw : (GravityUtils_1
                    .GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation, this.Camera
                        .GravityInverseQuat, this.EPn), this.EPn.Yaw = t.ArmRotationYaw, GravityUtils_1
                    .GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat, this.Camera
                        .DesiredCamera.ArmRotation))), t.ModifyArmRotationRoll && (this.Camera
                .IsInNormalGravityMode() ? i.ArmRotation.Roll = t.ArmRotationRoll : (GravityUtils_1
                    .GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation, this.Camera
                        .GravityInverseQuat, this.EPn), this.EPn.Roll = t.ArmRotationRoll, GravityUtils_1
                    .GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat, this.Camera
                        .DesiredCamera.ArmRotation))), t.ModifyFov) && (i.Fov = t.Fov, this.Camera
                .IsModifiedFov = !0), this.IsModifyFadeOut = !1, this.ModifyFadeOutData.ModifyArmLength = !1,
            this.ModifyFadeOutData.ModifyArmOffset = !1, this.ModifyFadeOutData.ModifyArmRotationPitch = !1,
            this.ModifyFadeOutData.ModifyArmRotationYaw = !1, this.ModifyFadeOutData.ModifyArmRotationRoll = !1,
            this.ModifyFadeOutData.ModifyCameraOffset = !1, this.ModifyFadeOutData.ModifyFov = !1, this
            .ModifyFadeOutData.ModifyPlayerLocation = !1, this.ModifyFadeOutData.BlendOutCurve = void 0,
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.PlayCameraLevelSequence, this.KEC) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlayCameraLevelSequence, this.KEC),
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharBeforeSkill, this.QEC) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CharBeforeSkill, this.QEC)
    }
    zue(t) {
        var i, s, h, e, r;
        this.IsModifyFadeOut && (i = this.ModifyFadeOutData, s = this.Camera.CurrentCamera, h = this.Camera
            .DesiredCamera, this.ModifyFadeOutData.ElapsedTime += t, e = i.FadeOutTotalTime <= 0 ? 1 : i
            .BlendOutCurve ? i.BlendOutCurve.GetCurrentValue(i.ElapsedTime / i.FadeOutTotalTime) :
            MathUtils_1.MathUtils.Clamp(i.ElapsedTime / i.FadeOutTotalTime, 0, 1), i.ModifyZoomModifier && (
                this.Camera.IsModifiedZoomModifier ? (i.ModifyZoomModifier = !1, i.ModifyArmLength = !1) : (
                    i.FinalArmLength = MathUtils_1.MathUtils.Clamp(i.FinalArmLength, this.Camera
                        .CurrentCamera.MinArmLength, this.Camera.CurrentCamera.MaxArmLength), r = 0, i
                    .ModifyArmLength = !1, [i.ModifyZoomModifier, r] = i.UseFadeOutTimeLerp ? this
                    .FloatLerp(i.StartFinalArmLength, i.FinalArmLength, e, MathUtils_1.MathUtils
                        .KindaSmallNumber) : this.FloatInterpTo(this.Camera.GetArmLengthWithSettingAndZoom(
                            this.Camera.CurrentCamera, !1), i.FinalArmLength, t, this
                        .ModifyArmLengthLagSpeed, MODIFY_SMALL_LENGTH), h.ZoomModifier = r / this.Camera
                    .GetArmLengthWithSetting(this.Camera.CurrentCamera), this.Camera
                    .IsModifiedZoomModifier = !0, this.Camera.IsModifiedArmLength = !0, this.Camera
                    .DesiredCamera.ZoomModifier <= MathUtils_1.MathUtils.SmallNumber && this.Kqm && (this
                        .Kqm = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 57,
                        "[DebugZoomModifier UpdateModifyFadeOut]", ["DesiredCamera.ZoomModifier", this
                            .Camera.DesiredCamera.ZoomModifier
                        ], ["finalArmLength", r], ["ArmLength", this.Camera.GetArmLengthWithSetting(this
                            .Camera.CurrentCamera)], ["Anim", this.j1_?.GetName() ?? "None"], [
                            "CameraConfigTags", this.Camera.CameraConfigController
                            .GetCameraConfigTagsContent()
                        ]))), i.ModifyArmOffset && (this.Camera.IsModifiedArmOffset ? i.ModifyArmOffset = !
                1 : ([i.ModifyArmOffset, h.ArmOffset] = i.UseFadeOutTimeLerp ? this.VectorLerp(i
                        .StartArmOffset, i.ArmOffset, e, MODIFY_SMALL_LENGTH) : this.VectorInterpTo(s
                        .ArmOffset, i.ArmOffset, t, this.ModifyArmOffsetLagSpeed, MODIFY_SMALL_LENGTH), this
                    .Camera.IsModifiedArmOffset = !0)), i.ModifyCameraOffset && (this.Camera
                .IsModifiedCameraOffset ? i.ModifyCameraOffset = !1 : (i.CameraOffset.X = this.Camera
                    .CameraOffsetX, i.CameraOffset.Y = this.Camera.CameraOffsetY, i.CameraOffset.Z = this
                    .Camera.CameraOffsetZ, [i.ModifyCameraOffset, h.CameraOffset] = i.UseFadeOutTimeLerp ?
                    this.VectorLerp(i.StartCameraOffset, i.CameraOffset, e, MODIFY_SMALL_LENGTH) : this
                    .VectorInterpTo(s.CameraOffset, i.CameraOffset, t, this.ModifyCameraOffsetLagSpeed,
                        MODIFY_SMALL_LENGTH), this.Camera.IsModifiedCameraOffset = !0)), this.ece(),
            GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Camera.CurrentCamera.ArmRotation, this
                .Camera.GravityInverseQuat, this.wdc), i.ModifyArmRotationPitch && (this.Camera
                .IsModifiedArmRotationPitch || this.Pue ? i.ModifyArmRotationPitch = !1 : this.Camera
                .IsInNormalGravityMode() ? [i.ModifyArmRotationPitch, h.ArmRotation.Pitch] = i
                .UseFadeOutTimeLerp ? this.RotationAxisLerp(i.StartArmRotationPitch, i.ArmRotationPitch, e,
                    MODIFY_SMALL_LENGTH) : this.RotationAxisInterpTo(s.ArmRotation.Pitch, i
                    .ArmRotationPitch, t, this.ModifyArmRotationLagSpeed, MODIFY_SMALL_LENGTH) : (r = 0, [i
                        .ModifyArmRotationPitch, r
                    ] = i.UseFadeOutTimeLerp ? this.RotationAxisLerp(i.StartArmRotationPitch, i
                        .ArmRotationPitch, e, MODIFY_SMALL_LENGTH) : this.RotationAxisInterpTo(this.wdc
                        .Pitch, i.ArmRotationPitch, t, this.ModifyArmRotationLagSpeed, MODIFY_SMALL_LENGTH),
                    GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation,
                        this.Camera.GravityInverseQuat, this.EPn), this.EPn.Pitch = r, GravityUtils_1
                    .GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat, this.Camera
                        .DesiredCamera.ArmRotation))), i.ModifyArmRotationYaw && (this.Camera
                .IsModifiedArmRotationYaw || this.Pue ? i.ModifyArmRotationYaw = !1 : this.Camera
                .IsInNormalGravityMode() ? [i.ModifyArmRotationYaw, h.ArmRotation.Yaw] = i
                .UseFadeOutTimeLerp ? this.RotationAxisLerp(i.StartArmRotationYaw, i.ArmRotationYaw, e,
                    MODIFY_SMALL_LENGTH) : this.RotationAxisInterpTo(s.ArmRotation.Yaw, i.ArmRotationYaw, t,
                    this.ModifyArmRotationLagSpeed, MODIFY_SMALL_LENGTH) : (r = 0, [i.ModifyArmRotationYaw,
                        r
                    ] = i.UseFadeOutTimeLerp ? this.RotationAxisLerp(i.StartArmRotationYaw, i
                        .ArmRotationYaw, e, MODIFY_SMALL_LENGTH) : this.RotationAxisInterpTo(this.wdc.Yaw, i
                        .ArmRotationYaw, t, this.ModifyArmRotationLagSpeed, MODIFY_SMALL_LENGTH),
                    GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation,
                        this.Camera.GravityInverseQuat, this.EPn), this.EPn.Yaw = r, GravityUtils_1
                    .GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat, this.Camera
                        .DesiredCamera.ArmRotation))), i.ModifyArmRotationRoll && (this.Camera
                .IsModifiedArmRotationRoll ? i.ModifyArmRotationRoll = !1 : this.Camera
                .IsInNormalGravityMode() ? [i.ModifyArmRotationRoll, h.ArmRotation.Roll] = i
                .UseFadeOutTimeLerp ? this.RotationAxisLerp(i.StartArmRotationRoll, i.ArmRotationRoll, e,
                    MODIFY_SMALL_LENGTH) : this.RotationAxisInterpTo(s.ArmRotation.Roll, i.ArmRotationRoll,
                    t, this.ModifyArmRotationLagSpeed, MODIFY_SMALL_LENGTH) : (r = 0, [i
                        .ModifyArmRotationRoll, r
                    ] = i.UseFadeOutTimeLerp ? this.RotationAxisLerp(i.StartArmRotationRoll, i
                        .ArmRotationRoll, e, MODIFY_SMALL_LENGTH) : this.RotationAxisInterpTo(this.wdc.Roll,
                        i.ArmRotationRoll, t, this.ModifyArmRotationLagSpeed, MODIFY_SMALL_LENGTH),
                    GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation,
                        this.Camera.GravityInverseQuat, this.EPn), this.EPn.Roll = r, GravityUtils_1
                    .GravityUtils.GetRotatorInNormal(this.EPn, this.Camera.GravityQuat, this.Camera
                        .DesiredCamera.ArmRotation))), this.IsDebugCurveEval && Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Camera", 104, "[CurveEval][FadeOut] Modify FadeOut", ["desiredX", h.CameraOffset
                .X
            ], ["desiredY", h.CameraOffset.Y], ["desiredZ", h.CameraOffset.Z], ["desiredPitch", h
                .ArmRotation.Pitch
            ], ["desiredYaw", h.ArmRotation.Yaw], ["desiredRoll", h.ArmRotation.Roll]), i.ModifyFov && (this
                .Camera.IsModifiedFov ? i.ModifyFov = !1 : ([i.ModifyFov, h.Fov] = i.UseFadeOutTimeLerp ?
                    this.FloatLerp(i.StartFov, i.Fov, e, MODIFY_SMALL_LENGTH) : this.FloatInterpTo(s.Fov, i
                        .Fov, t, this.ModifyFovLagSpeed, MODIFY_SMALL_LENGTH), this.Camera.IsModifiedFov = !
                    0)), i.ModifyPlayerLocation && ([i.ModifyPlayerLocation, i.PlayerLocation] = i
                .UseFadeOutTimeLerp ? this.VectorLerp(i.PlayerLocation, this.Camera.PlayerLocation, e,
                    MODIFY_SMALL_LENGTH) : this.VectorInterpTo(i.PlayerLocation, this.Camera.PlayerLocation,
                    t, this.ModifyCameraOffsetLagSpeed, MODIFY_SMALL_LENGTH), this.Camera.PlayerLocation
                .DeepCopy(i.PlayerLocation)), i.UseFadeOutTimeLerp && i.ElapsedTime > i.FadeOutTotalTime ? (
                this.IsModifyFadeOut = !1, this.EndModifyFadeOut()) : this.IsModifyFadeOut = i
            .ModifyArmLength || i.ModifyArmOffset || i.ModifyZoomModifier || i.ModifyCameraOffset || i
            .ModifyArmRotationPitch || i.ModifyArmRotationYaw || i.ModifyArmRotationRoll || i.ModifyFov || i
            .ModifyPlayerLocation)
    }
    Gqn(t, i) {
        let s = void 0;
        return (s = t ? t.GetEntityNoBlueprint() : (t = i?.GetEntityNoBlueprint()
                    ?.GetComponent(0))
                ?.IsVision() || t?.IsMonster() ? i?.GetEntityNoBlueprint() : this.Camera.CharacterEntityHandle
                .Entity)
            ?.GetComponent(191)
            ?.MainAnimInstance
    }
    XdC() {
        var t = this.QdC?.GetComponent(0);
        return !!t?.Valid && t.IsVision()
    }
    FloatInterpTo(t, i, s, h, e) {
        s = MathUtils_1.MathUtils.InterpTo(t, i, s, h);
        return Math.abs(t - i) < e ? [!1, i] : [!0, s]
    }
    VectorInterpTo(t, i, s, h, e) {
        var r = Vector_1.Vector.Create(),
            s = (MathUtils_1.MathUtils.VectorInterpTo(t, i, s, h, r), Vector_1.Vector.Create());
        return t.Subtraction(i, s), s.GetAbsMax() < e ? (r.DeepCopy(i), [!1, r]) : [!0, r]
    }
    RotationInterpTo(t, i, s, h, e) {
        var r = Rotator_1.Rotator.Create();
        return MathUtils_1.MathUtils.RotatorInterpTo(t, i, s, h, r), t.Equals(i, e) ? (r.DeepCopy(i), [!1, r]) :
            [!0, r]
    }
    RotationAxisInterpTo(t, i, s, h, e) {
        s = MathUtils_1.MathUtils.RotatorAxisInterpTo(t, i, s, h);
        return MathUtils_1.MathUtils.IsAngleNearEqual(t, i, e) ? [!1, s] : [!0, s]
    }
    FloatLerp(t, i, s, h) {
        s = MathUtils_1.MathUtils.Lerp(t, i, s);
        return Math.abs(t - i) < h ? [!1, i] : [!0, s]
    }
    VectorLerp(t, i, s, h) {
        var e = Vector_1.Vector.Create();
        return Vector_1.Vector.Lerp(t, i, s, e), t.Equals(i, h) ? (e.DeepCopy(i), [!1, e]) : [!0, e]
    }
    RotationLerp(t, i, s, h) {
        var e = Rotator_1.Rotator.Create();
        return Rotator_1.Rotator.Lerp(t, i, s, e), t.Equals(i, h) ? (e.DeepCopy(i), [!1, e]) : [!0, e]
    }
    RotationAxisLerp(t, i, s, h) {
        s = Rotator_1.Rotator.AxisLerp(t, i, s);
        return MathUtils_1.MathUtils.IsAngleNearEqual(t, i, h) ? [!1, s] : [!0, s]
    }
    StopCameraModify(t, i) {
        this.j1_ === t && this.ModifyInstance === i && this.EndModify(!0, !0)
    }
    GetTargetRotatorAdditional(t) {
        switch (t) {
            case 0:
                return this.cpa ? this.ModifySettings.ArmRotationAdditionalPitchEval.GetValue(this._ue) : 0;
            case 1:
                return this.mpa ? this.ModifySettings.ArmRotationAdditionalYawEval.GetValue(this._ue) : 0;
            case 2:
                return this.dpa ? this.ModifySettings.ArmRotationAdditionalRollEval.GetValue(this._ue) : 0;
            default:
                return 0
        }
    }
    Q3p(t) {
        this.ModifySettings.IsModifiedArmRotationPitch && (this.Cpa && (this.que.Pitch = t, this.Cpa = !1), this
            .ppa = this.que.Pitch + this.ModifySettings.ArmRotationPitchEval.GetValue(this._ue), this
            .IsDebugCurveEval) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 104,
            "[CurveEval][Rotation][Pitch]", ["t", this._ue], ["evalValue", this.ModifySettings
                .ArmRotationPitchEval.GetValue(this._ue)
            ], ["startPitch", this.que.Pitch], ["targetPitch", this.ppa])
    }
    X3p(t) {
        this.ModifySettings.IsModifiedArmRotationYaw && (this.gpa && (this.que.Yaw = t, this.gpa = !1), this
            .vpa = this.que.Yaw + this.ModifySettings.ArmRotationYawEval.GetValue(this._ue), this
            .IsDebugCurveEval) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 104,
            "[CurveEval][Rotation][Yaw]", ["t", this._ue], ["evalValue", this.ModifySettings
                .ArmRotationYawEval.GetValue(this._ue)
            ], ["startYaw", this.que.Yaw], ["targetYaw", this.vpa])
    }
    Y3p(t) {
        this.ModifySettings.IsModifiedArmRotationRoll && (this.fpa && (this.que.Roll = t, this.fpa = !1), this
            .Mpa = this.que.Roll + this.ModifySettings.ArmRotationRollEval.GetValue(this._ue), this
            .IsDebugCurveEval) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 104,
            "[CurveEval][Rotation][Roll]", ["t", this._ue], ["evalValue", this.ModifySettings
                .ArmRotationRollEval.GetValue(this._ue)
            ], ["startRoll", this.que.Roll], ["targetRoll", this.Mpa])
    }
    LockCameraModify(t, i, s) {
        this.qo0.Lock(t), this.IsModified && i && this.EndModify(!0, !0), this.IsModifyFadeOut && s && this
            .EndModifyFadeOut()
    }
    UnlockCameraModify(t) {
        this.qo0.Unlock(t)
    }
    IsCameraModifyLocked() {
        return !this.qo0.IsUnlocked()
    }
}
exports.CameraModifyController = CameraModifyController;
//# sourceMappingURL=CameraModifyController.js.map
