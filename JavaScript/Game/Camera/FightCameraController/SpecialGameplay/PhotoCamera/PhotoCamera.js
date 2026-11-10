"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCamera = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../GlobalData");
ModelManager_1 = require("../../../../Manager/ModelManager");
CameraNearClipController_1 = require("../../../CameraNearClipController");
PhotoCameraBlendComponent_1 = require("./Component/PhotoCameraBlendComponent");
PhotoCameraCharacterComponent_1 = require("./Component/PhotoCameraCharacterComponent");
PhotoCameraCollisionComponent_1 = require("./Component/PhotoCameraCollisionComponent");
PhotoCameraDebugComponent_1 = require("./Component/PhotoCameraDebugComponent");
PhotoCameraDisplayComponent_1 = require("./Component/PhotoCameraDisplayComponent");
PhotoCameraEffectComponent_1 = require("./Component/PhotoCameraEffectComponent");
PhotoCameraInputComponent_1 = require("./Component/PhotoCameraInputComponent");
PhotoCameraLogicComponent_1 = require("./Component/PhotoCameraLogicComponent");
PhotoCameraSelfieComponent_1 = require("./Component/PhotoCameraSelfieComponent");
PhotoCameraDefine_1 = require("./PhotoCameraDefine");
PhotoCameraUtil_1 = require("./PhotoCameraUtil");
VirtualPhotoCamera_1 = require("./VirtualPhotoCamera");
class PhotoCamera
{
    constructor()
    {
        this.uPr = void 0;
        this.Huy = void 0;
        this.F6r = void 0;
        this.juy = void 0;
        this.n5S = void 0;
        this.s5S = void 0;
        this.a5S = void 0;
        this.h5S = Vector_1.Vector.Create();
        this.l5S = !1;
        this._5S = Vector_1.Vector.Create();
        this.u5S = Quat_1.Quat.Create();
        this.$uy = void 0;
        this.oOM = 0;
        this.xQh = void 0;
        this.Wuy = void 0;
        this.Kuy = !1;
        this.wBi = !1;
        this.Quy = void 0;
        this.OnTiltRollChanged = new Set;
        this.OnTemplateDepthOfFieldChanged = new Set;
        this.IsDebugEnable = !1;
        this.VirtualCamera = new VirtualPhotoCamera_1.VirtualPhotoCamera;
        this.Nbp = new Map;
        this.Xuy = [1, 0, 7, 2, 3, 4, 6];
        this.Yuy = [5, 2, 4, 6];
        this.zuy = !1;
        this.FVM = 0;
        this.UoS = 0
    }
    get CameraActor()
    {
        return this.uPr
    }
    get CameraModel()
    {
        return this.Huy
    }
    get Character()
    {
        return this.F6r
    }
    get DefaultMode()
    {
        return this.juy
    }
    get CurrentMode()
    {
        return this.$uy
    }
    get CurrentConfig()
    {
        return this.Wuy
    }
    get PendingLens()
    {
        return this.n5S
    }
    get InheritedEntryPose()
    {
        return this.s5S
    }
    get IsInheritMode()
    {
        return this.Wuy?.CommonConfig?.IsInheritPrevModeCamera ?? !1
    }
    get InheritedFromMode()
    {
        return this.a5S
    }
    get PendingInheritWorldLocation()
    {
        return this.l5S ? this.h5S : void 0
    }
    SetInheritedEntryPose(t)
    {
        this.s5S = t;
        this.l5S = !1
    }
    SetCharacter(t)
    {
        this.F6r = t
    }
    ChangeCharacter(t)
    {
        this.wBi || this.F6r === t || (this.Zuy(!1); this.hcy(!1); this._cy(!1); this.F6r = t; this.Zuy(!0), void 0 !== this.$uy && this.xcy(this.$uy); this.c5S(t); this.nOM())
    }
    c5S(t)
    {
        for (const i of this.Xuy) this.Nbp.get(i)?.CharacterChanged(t)
    }
    SetDefaultMode(t)
    {
        this.juy = t
    }
    SetPendingLens(t)
    {
        this.n5S = t
    }
    GetComponent(t)
    {
        return this.Nbp.get(t)
    }
    ToggleDebug()
    {
        return this.IsDebugEnable = !this.IsDebugEnable;
        this.IsDebugEnable
    }
    OnInit(t, i)
    {
        this.uPr = t;
        this.Huy = i;
        this.Juy(new PhotoCameraLogicComponent_1.PhotoCameraLogicComponent);
        this.Juy(new PhotoCameraInputComponent_1.PhotoCameraInputComponent);
        this.Juy(new PhotoCameraCollisionComponent_1.PhotoCameraCollisionComponent);
        this.Juy(new PhotoCameraCharacterComponent_1.PhotoCameraCharacterComponent);
        this.Juy(new PhotoCameraDisplayComponent_1.PhotoCameraDisplayComponent);
        this.Juy(new PhotoCameraBlendComponent_1.PhotoCameraBlendComponent);
        this.Juy(new PhotoCameraDebugComponent_1.PhotoCameraDebugComponent);
        this.Juy(new PhotoCameraSelfieComponent_1.PhotoCameraSelfieComponent);
        this.Juy(new PhotoCameraEffectComponent_1.PhotoCameraEffectComponent);
        this.Nbp.forEach(t =>
        {
            t.Activate()
        });
        this.Zuy(!0);
        this.S4M(), void 0 !== this.juy && this.SwitchMode(this.juy)
    }
    Update(t)
    {
        for (const i of this.zuy ? this.Yuy : this.Xuy) this.Nbp.get(i)?.Tick(t);
        this.Nbp.get(8)?.Tick(t)
    }
    OnDestroy()
    {
        this.wBi = !0;
        this.zuy = !1;
        this.M4M();
        this.Zuy(!1);
        this.hcy(!1);
        this._cy(!1);
        for (let t = this.Xuy.length - 1; 0 <= t; t--) this.Nbp.get(this.Xuy[t])?.Destroy();
        this.Nbp.get(5)?.Destroy();
        this.Nbp.get(8)?.Destroy();
        this.Nbp.clear();
        this.uPr = void 0;
        this.Huy = void 0;
        this.F6r = void 0;
        this.juy = void 0;
        this.n5S = void 0;
        this.s5S = void 0;
        this.l5S = !1;
        this.$uy = void 0;
        this.oOM = 0;
        this.xQh = void 0;
        this.Wuy = void 0;
        this.Kuy = !1;
        this.Quy = void 0;
        this.FVM = 0;
        this.OnTiltRollChanged.clear();
        this.OnTemplateDepthOfFieldChanged.clear();
        this.IsDebugEnable = !1
    }
    Juy(t)
    {
        var i = t.constructor.Id;
        this.Nbp.set(i, t), t.Init(this)
    }
    S4M()
    {
        this.M4M();
        this.UoS = CameraNearClipController_1.CameraNearClipController.EnableAbsoluteNearClip(250, CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoCameraNearClipPlane") ?? 2)
    }
    M4M()
    {
        this.UoS <= 0 || (CameraNearClipController_1.CameraNearClipController.DisableCameraNearClip(this.UoS); this.UoS = 0)
    }
    Zuy(t)
    {
        this.F6r?.GetEntityNoBlueprint()?.GetComponent(71)?.SetUseActorRelativeMoveInput(t)
    }
    hcy(t)
    {
        this.F6r?.GetEntityNoBlueprint()?.GetComponent(71)?.SetInvertMoveForward(t)
    }
    _cy(t)
    {
        this.F6r?.GetEntityNoBlueprint()?.GetComponent(71)?.SetInvertMoveRight(t)
    }
    async lUr(t)
    {
        var i = PhotoCameraDefine_1.photoModeConfigPathMap.get(t);
        if (i) return this.d5S(i);
        Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 59, "Invalid PhotoCamera mode", ["mode", t.toString()])
    }
    async d5S(i)
    {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_PhotoCameraConfig_C", () =>
        {
            ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.BP_PhotoCameraConfig_C; t =>
            {
                t || Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 59, "Load PhotoCamera DA failed", ["path", i]);
                e.SetResult(t)
            })
        }), e.Promise
    }
    static m5S(t)
    {
        var i = UE.NewObject(UE.BP_PhotoCameraConfig_C.StaticClass(), GlobalData_1.GlobalData.World);
        return i.Type = t.Type;
        i.CommonConfig = t.CommonConfig;
        i.MoveConfig = t.MoveConfig;
        i.SelfieIkConfig = t.SelfieIkConfig;
        i.CompositionConfig = t.CompositionConfig;
        i.IsTemplate = t.IsTemplate;
        i.IsOpenDebugChangeConfigPreview = t.IsOpenDebugChangeConfigPreview;
        i.CharacterMoveSpeed = t.CharacterMoveSpeed;
        i.Tags = t.Tags;
        i.NeedLeaveSitDownBeforeEnter = t.NeedLeaveSitDownBeforeEnter, i
    }
    TAM()
    {
        return this.F6r?.GetEntityNoBlueprint()?.GetComponent(323)?.GetMorphType() ?? 0
    }
    sOM()
    {
        var t = (this.F6r?.GetEntityNoBlueprint())?.GetComponent(0);
        return t ? PhotoCameraUtil_1.PhotoCameraUtil.GetBodyType(t.GetRoleId(); this.TAM()) : 0
    }
    aOM(t, i)
    {
        var e;
        t && i && (e = this.sOM(), 0 !== (this.oOM = e)) && (i = i.BodyTypeDeltaConfig.Get(e)) && (PhotoCamera.wAM(t.CommonConfig, i, e), PhotoCamera.LAM(t.MoveConfig, i))
    }
    E4M(t)
    {
        return !(0 === t || !this.xQh || !this.xQh.BodyTypeDeltaConfig.Get(t))
    }
    nOM()
    {
        var t = this.sOM();
        this.xQh && t !== this.oOM && (this.E4M(this.oOM) || this.E4M(t) ? (this.Wuy = PhotoCamera.m5S(this.xQh); this.aOM(this.Wuy; this.xQh); this.GetComponent(0)?.RefreshFromCurrentConfig(); this.Quy?.()) : this.oOM = t)
    }
    static wAM(t, i, e)
    {
        i.CenterLocationSocketNameOverride && (t.CenterLocationSocketName = i.CenterLocationSocketNameOverride);
        t.InitCenterOffset = t.InitCenterOffset.op_Addition(i.InitCenterOffsetDelta);
        t.InitPosition = t.InitPosition.op_Addition(i.InitPositionDelta), t.InitFocusDistance += i.InitFocusDistanceDelta, t.InitAperture += i.InitApertureDelta;
        i = t.InitRotation.op_Addition(i.InitRotationDelta);
        t.InitRotation = new UE.Vector(PhotoCamera.PAM(i.X, t.PitchRange, "Pitch", e), PhotoCamera.bAM(i.Y, t.YawRange, e), PhotoCamera.PAM(i.Z, t.RollRange, "Roll", e))
    }
    static LAM(t, i)
    {
        t.ForwardAndBackDistanceRange = t.ForwardAndBackDistanceRange.op_Addition(i.ForwardAndBackDistanceRangeDelta);
        t.LeftAndRightDistanceRange = t.LeftAndRightDistanceRange.op_Addition(i.LeftAndRightDistanceRangeDelta);
        t.UpAndDownDistanceRange = t.UpAndDownDistanceRange.op_Addition(i.UpAndDownDistanceRangeDelta)
    }
    static PAM(t, i, e, o)
    {
        var h = MathUtils_1.MathUtils.Clamp(t, i.X, i.Y);
        return MathUtils_1.MathUtils.IsNearlyEqual(h, t) || Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照体型增量:初始角度超出可旋转范围,已钳制", ["BodyType", o], ["Axis", e], ["Value", t], ["Min", i.X], ["Max", i.Y]), h
    }
    static bAM(t, i, e)
    {
        return MathUtils_1.MathUtils.IsNearlyEqual(i.Y - i.X, 360) ? t : PhotoCamera.PAM(t, i, "Yaw", e)
    }
    ResetToModeDefault()
    {
        !this.wBi && this.xQh && (this.FVM++; this.Wuy = PhotoCamera.m5S(this.xQh); this.aOM(this.Wuy; this.xQh); this.GetComponent(0)?.RefreshFromCurrentConfig(); this.Quy?.())
    }
    async ApplyTemplate(t)
    {
        if (this.wBi || this.Kuy || this.zuy || !t || !this.Wuy) return !1;
        var i = ++this.FVM;
        t = await this.k2M(t, i);
        if (!t) return !1;
        this.GetComponent(0)?.RefreshFromTemplate();
        var e = t.CommonConfig;
        for (const o of this.OnTemplateDepthOfFieldChanged) o(e.InitFocusDistance, e.InitAperture);
        return this.Quy?.(), !0
    }
    async k2M(t, i)
    {
        var e;
        t = await this.d5S(t);
        if ((void 0 === i || i === this.FVM) && (!this.wBi && t && this.Wuy)) return i = this.Wuy.CommonConfig;
        e = t.CommonConfig;
        i.CenterLocationSocketName = e.CenterLocationSocketName;
        i.InitCenterOffset = e.InitCenterOffset;
        i.InitPosition = e.InitPosition;
        i.InitRotation = e.InitRotation;
        i.InitFov = e.InitFov;
        i.InitFocusDistance = e.InitFocusDistance;
        i.InitAperture = e.InitAperture;
        this.aOM(this.Wuy, t), t
    }
    ApplyDefaultTemplate(t)
    {
        !this.wBi && this.xQh && (this.FVM++; this.Wuy = PhotoCamera.m5S(this.xQh); this.aOM(this.Wuy; this.xQh); this.n5S = t; this.GetComponent(0)?.RefreshFromCurrentConfig(); this.n5S = void 0; this.Quy?.())
    }
    ApplyDepthOfField(t, i)
    {
        var e = this.uPr?.CameraComponent?.PostProcessSettings;
        e && (void 0 !== t && (e.bOverride_DepthOfFieldFstop = !0; e.DepthOfFieldFstop = t), void 0 !== i) && (e.bOverride_DepthOfFieldFocalDistance = !0; e.DepthOfFieldFocalDistance = i)
    }
    ClearDepthOfField()
    {
        var t = this.uPr?.CameraComponent?.PostProcessSettings;
        t && (t.bOverride_DepthOfFieldFstop = !1; t.bOverride_DepthOfFieldFocalDistance = !1)
    }
    SetTiltRoll(t)
    {
        this.GetComponent(0)?.SetTiltRoll(t)
    }
    ResetTiltRoll()
    {
        this.GetComponent(0)?.ResetTiltRoll()
    }
    g5S(t, i)
    {
        this.s5S = void 0;
        this.a5S = void 0;
        this.l5S = !1;
        t = t.CommonConfig;
        t.IsInheritPrevModeCamera && (this.a5S = i; this._5S.FromUeVector(t.InheritCameraLocalOffset); this.VirtualCamera.WorldRotation.Quaternion(this.u5S); this.u5S.RotateVector(this._5S; this.h5S); this.h5S.AdditionEqual(this.VirtualCamera.WorldLocation); this.l5S = !0)
    }
    async SwitchMode(t, i)
    {
        if (this.wBi || this.Kuy || this.zuy) return this.n5S = void 0, !1;
        if (this.$uy === t && this.Wuy) return !(this.n5S = void 0);
        this.Kuy = !0;
        this.FVM++;
        var e = await this.lUr(t);
        if (this.wBi || !e) return this.Kuy = !1;
        this.n5S = void 0, !1;
        var o = this.$uy;
        if (this.$uy = t; this.xQh = e; this.Wuy = PhotoCamera.m5S(e); this.aOM(this.Wuy, e), i && (await this.k2M(i); this.wBi || !this.Wuy)) return this.Kuy = !1;
        this.n5S = void 0, !1;
        if (this.Wuy.NeedLeaveSitDownBeforeEnter && (await this.YbM(); this.wBi)) return this.n5S = void 0, !1;
        if (this.Kuy = !1; this.g5S(this.Wuy, o); this.ccy(o, t); this.n5S = void 0; this.Ccy(o, t))
        {
            e = this.Nbp.get(5);
            if (this.zuy = !0, await e.Blend(); this.zuy = !1; this.wBi) return !0
        }
        return this.wcy(o, t);
        this.xcy(t);
        this.Quy?.(), !0
    }
    async YbM()
    {
        var t = this.F6r?.GetEntityNoBlueprint();
        i = t?.GetComponent(31);
        if (i && i.IsSitDown)
        {
            i.PreLeaveSitDownAction("PhotoCamera.WaitLeaveSitDown");
            i = t?.GetComponent(227);
            if (i)
            {
                const o = new CustomPromise_1.CustomPromise;
                let e = void 0;
                (e = i.ListenForTagAddOrRemove(-2104691392, (t, i) =>
                {
                    i || (e?.EndTask(); o.SetResult(void 0))
                })) && await o.Promise
            }
        }
    }
    SetModeChangedCallback(t)
    {
        this.Quy = t
    }
    NotifyTiltRollChanged(t)
    {
        for (const i of this.OnTiltRollChanged) i(t)
    }
    Ccy(t, i)
    {
        return 0 === t && 3 === i
    }
    ccy(t, i)
    {
        this.Nbp.get(5)?.CaptureStart();
        for (const e of this.Xuy) this.Nbp.get(e)?.ModeChangeStart(t, i)
    }
    wcy(t, i)
    {
        for (const e of this.Xuy) this.Nbp.get(e)?.ModeChangeFinish(t, i)
    }
    xcy(t)
    {
        this.hcy(1 === t);
        this._cy(1 === t), ModelManager_1.ModelManager.InputDistributeModel?.RefreshInputDistributeTag()
    }
}
exports.PhotoCamera = PhotoCamera;
//# sourceMappingURL=PhotoCamera.js.map
