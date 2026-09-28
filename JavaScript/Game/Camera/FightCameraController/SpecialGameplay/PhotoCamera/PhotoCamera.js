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
        this.H1y = void 0;
        this.F6r = void 0;
        this.j1y = void 0;
        this.AwS = void 0;
        this.UwS = void 0;
        this.BwS = void 0;
        this.xwS = Vector_1.Vector.Create();
        this.kwS = !1;
        this.GwS = Vector_1.Vector.Create();
        this.OwS = Quat_1.Quat.Create();
        this.$1y = void 0;
        this.ivM = 0;
        this.xQh = void 0;
        this.W1y = void 0;
        this.K1y = !1;
        this.wBi = !1;
        this.Q1y = void 0;
        this.OnTiltRollChanged = new Set;
        this.OnTemplateDepthOfFieldChanged = new Set;
        this.IsDebugEnable = !1;
        this.VirtualCamera = new VirtualPhotoCamera_1.VirtualPhotoCamera;
        this.Nbp = new Map;
        this.X1y = [1, 0, 7, 2, 3, 4, 6];
        this.Y1y = [5, 2, 4, 6];
        this.z1y = !1;
        this.kIM = 0;
        this.nQy = 0
    }
    get CameraActor()
    {
        return this.uPr
    }
    get CameraModel()
    {
        return this.H1y
    }
    get Character()
    {
        return this.F6r
    }
    get DefaultMode()
    {
        return this.j1y
    }
    get CurrentMode()
    {
        return this.$1y
    }
    get CurrentConfig()
    {
        return this.W1y
    }
    get PendingLens()
    {
        return this.AwS
    }
    get InheritedEntryPose()
    {
        return this.UwS
    }
    get IsInheritMode()
    {
        return this.W1y?.CommonConfig?.IsInheritPrevModeCamera ?? !1
    }
    get InheritedFromMode()
    {
        return this.BwS
    }
    get PendingInheritWorldLocation()
    {
        return this.kwS ? this.xwS : void 0
    }
    SetInheritedEntryPose(t)
    {
        this.UwS = t;
        this.kwS = !1
    }
    SetCharacter(t)
    {
        this.F6r = t
    }
    ChangeCharacter(t)
    {
        this.wBi || this.F6r === t || (this.Z1y(!1); this.e_y(!1); this.t_y(!1); this.F6r = t; this.Z1y(!0), void 0 !== this.$1y && this.n_y(this.$1y); this.qwS(t); this.rvM())
    }
    qwS(t)
    {
        for (const i of this.X1y) this.Nbp.get(i)?.CharacterChanged(t)
    }
    SetDefaultMode(t)
    {
        this.j1y = t
    }
    SetPendingLens(t)
    {
        this.AwS = t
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
        this.H1y = i;
        this.J1y(new PhotoCameraLogicComponent_1.PhotoCameraLogicComponent);
        this.J1y(new PhotoCameraInputComponent_1.PhotoCameraInputComponent);
        this.J1y(new PhotoCameraCollisionComponent_1.PhotoCameraCollisionComponent);
        this.J1y(new PhotoCameraCharacterComponent_1.PhotoCameraCharacterComponent);
        this.J1y(new PhotoCameraDisplayComponent_1.PhotoCameraDisplayComponent);
        this.J1y(new PhotoCameraBlendComponent_1.PhotoCameraBlendComponent);
        this.J1y(new PhotoCameraDebugComponent_1.PhotoCameraDebugComponent);
        this.J1y(new PhotoCameraSelfieComponent_1.PhotoCameraSelfieComponent);
        this.J1y(new PhotoCameraEffectComponent_1.PhotoCameraEffectComponent);
        this.Nbp.forEach(t =>
        {
            t.Activate()
        });
        this.Z1y(!0);
        this.mEM(), void 0 !== this.j1y && this.SwitchMode(this.j1y)
    }
    Update(t)
    {
        for (const i of this.z1y ? this.Y1y : this.X1y) this.Nbp.get(i)?.Tick(t);
        this.Nbp.get(8)?.Tick(t)
    }
    OnDestroy()
    {
        this.wBi = !0;
        this.z1y = !1;
        this.gEM();
        this.Z1y(!1);
        this.e_y(!1);
        this.t_y(!1);
        for (let t = this.X1y.length - 1; 0 <= t; t--) this.Nbp.get(this.X1y[t])?.Destroy();
        this.Nbp.get(5)?.Destroy();
        this.Nbp.get(8)?.Destroy();
        this.Nbp.clear();
        this.uPr = void 0;
        this.H1y = void 0;
        this.F6r = void 0;
        this.j1y = void 0;
        this.AwS = void 0;
        this.UwS = void 0;
        this.kwS = !1;
        this.$1y = void 0;
        this.ivM = 0;
        this.xQh = void 0;
        this.W1y = void 0;
        this.K1y = !1;
        this.Q1y = void 0;
        this.kIM = 0;
        this.OnTiltRollChanged.clear();
        this.OnTemplateDepthOfFieldChanged.clear();
        this.IsDebugEnable = !1
    }
    J1y(t)
    {
        var i = t.constructor.Id;
        this.Nbp.set(i, t), t.Init(this)
    }
    mEM()
    {
        this.gEM();
        this.nQy = CameraNearClipController_1.CameraNearClipController.EnableAbsoluteNearClip(250, CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoCameraNearClipPlane") ?? 2)
    }
    gEM()
    {
        this.nQy <= 0 || (CameraNearClipController_1.CameraNearClipController.DisableCameraNearClip(this.nQy); this.nQy = 0)
    }
    Z1y(t)
    {
        this.F6r?.GetEntityNoBlueprint()?.GetComponent(70)?.SetUseActorRelativeMoveInput(t)
    }
    e_y(t)
    {
        this.F6r?.GetEntityNoBlueprint()?.GetComponent(70)?.SetInvertMoveForward(t)
    }
    t_y(t)
    {
        this.F6r?.GetEntityNoBlueprint()?.GetComponent(70)?.SetInvertMoveRight(t)
    }
    async lUr(t)
    {
        var i = PhotoCameraDefine_1.photoModeConfigPathMap.get(t);
        if (i) return this.FwS(i);
        Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 59, "Invalid PhotoCamera mode", ["mode", t.toString()])
    }
    async FwS(i)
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
    static NwS(t)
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
    AdM()
    {
        return this.F6r?.GetEntityNoBlueprint()?.GetComponent(321)?.GetMorphType() ?? 0
    }
    ovM()
    {
        var t = (this.F6r?.GetEntityNoBlueprint())?.GetComponent(0);
        return t ? PhotoCameraUtil_1.PhotoCameraUtil.GetBodyType(t.GetRoleId(); this.AdM()) : 0
    }
    nvM(t, i)
    {
        var e;
        t && i && (e = this.ovM(), 0 !== (this.ivM = e)) && (i = i.BodyTypeDeltaConfig.Get(e)) && (PhotoCamera.BdM(t.CommonConfig, i, e), PhotoCamera.xdM(t.MoveConfig, i))
    }
    fEM(t)
    {
        return !(0 === t || !this.xQh || !this.xQh.BodyTypeDeltaConfig.Get(t))
    }
    rvM()
    {
        var t = this.ovM();
        this.xQh && t !== this.ivM && (this.fEM(this.ivM) || this.fEM(t) ? (this.W1y = PhotoCamera.NwS(this.xQh); this.nvM(this.W1y; this.xQh); this.GetComponent(0)?.RefreshFromCurrentConfig(); this.Q1y?.()) : this.ivM = t)
    }
    static BdM(t, i, e)
    {
        i.CenterLocationSocketNameOverride && (t.CenterLocationSocketName = i.CenterLocationSocketNameOverride);
        t.InitCenterOffset = t.InitCenterOffset.op_Addition(i.InitCenterOffsetDelta);
        t.InitPosition = t.InitPosition.op_Addition(i.InitPositionDelta), t.InitFocusDistance += i.InitFocusDistanceDelta, t.InitAperture += i.InitApertureDelta;
        i = t.InitRotation.op_Addition(i.InitRotationDelta);
        t.InitRotation = new UE.Vector(PhotoCamera.kdM(i.X, t.PitchRange, "Pitch", e), PhotoCamera.GdM(i.Y, t.YawRange, e), PhotoCamera.kdM(i.Z, t.RollRange, "Roll", e))
    }
    static xdM(t, i)
    {
        t.ForwardAndBackDistanceRange = t.ForwardAndBackDistanceRange.op_Addition(i.ForwardAndBackDistanceRangeDelta);
        t.LeftAndRightDistanceRange = t.LeftAndRightDistanceRange.op_Addition(i.LeftAndRightDistanceRangeDelta);
        t.UpAndDownDistanceRange = t.UpAndDownDistanceRange.op_Addition(i.UpAndDownDistanceRangeDelta)
    }
    static kdM(t, i, e, o)
    {
        var h = MathUtils_1.MathUtils.Clamp(t, i.X, i.Y);
        return MathUtils_1.MathUtils.IsNearlyEqual(h, t) || Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照体型增量:初始角度超出可旋转范围,已钳制", ["BodyType", o], ["Axis", e], ["Value", t], ["Min", i.X], ["Max", i.Y]), h
    }
    static GdM(t, i, e)
    {
        return MathUtils_1.MathUtils.IsNearlyEqual(i.Y - i.X, 360) ? t : PhotoCamera.kdM(t, i, "Yaw", e)
    }
    ResetToModeDefault()
    {
        !this.wBi && this.xQh && (this.kIM++; this.W1y = PhotoCamera.NwS(this.xQh); this.nvM(this.W1y; this.xQh); this.GetComponent(0)?.RefreshFromCurrentConfig(); this.Q1y?.())
    }
    async ApplyTemplate(t)
    {
        if (this.wBi || this.K1y || this.z1y || !t || !this.W1y) return !1;
        var i = ++this.kIM;
        t = await this.PCM(t, i);
        if (!t) return !1;
        this.GetComponent(0)?.RefreshFromTemplate();
        var e = t.CommonConfig;
        for (const o of this.OnTemplateDepthOfFieldChanged) o(e.InitFocusDistance, e.InitAperture);
        return this.Q1y?.(), !0
    }
    async PCM(t, i)
    {
        var e;
        t = await this.FwS(t);
        if ((void 0 === i || i === this.kIM) && (!this.wBi && t && this.W1y)) return i = this.W1y.CommonConfig;
        e = t.CommonConfig;
        i.CenterLocationSocketName = e.CenterLocationSocketName;
        i.InitCenterOffset = e.InitCenterOffset;
        i.InitPosition = e.InitPosition;
        i.InitRotation = e.InitRotation;
        i.InitFov = e.InitFov;
        i.InitFocusDistance = e.InitFocusDistance;
        i.InitAperture = e.InitAperture;
        this.nvM(this.W1y, t), t
    }
    ApplyDefaultTemplate(t)
    {
        !this.wBi && this.xQh && (this.kIM++; this.W1y = PhotoCamera.NwS(this.xQh); this.nvM(this.W1y; this.xQh); this.AwS = t; this.GetComponent(0)?.RefreshFromCurrentConfig(); this.AwS = void 0; this.Q1y?.())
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
    VwS(t, i)
    {
        this.UwS = void 0;
        this.BwS = void 0;
        this.kwS = !1;
        t = t.CommonConfig;
        t.IsInheritPrevModeCamera && (this.BwS = i; this.GwS.FromUeVector(t.InheritCameraLocalOffset); this.VirtualCamera.WorldRotation.Quaternion(this.OwS); this.OwS.RotateVector(this.GwS; this.xwS); this.xwS.AdditionEqual(this.VirtualCamera.WorldLocation); this.kwS = !0)
    }
    async SwitchMode(t, i)
    {
        if (this.wBi || this.K1y || this.z1y) return this.AwS = void 0, !1;
        if (this.$1y === t && this.W1y) return !(this.AwS = void 0);
        this.K1y = !0;
        this.kIM++;
        var e = await this.lUr(t);
        if (this.wBi || !e) return this.K1y = !1;
        this.AwS = void 0, !1;
        var o = this.$1y;
        if (this.$1y = t; this.xQh = e; this.W1y = PhotoCamera.NwS(e); this.nvM(this.W1y, e), i && (await this.PCM(i); this.wBi || !this.W1y)) return this.K1y = !1;
        this.AwS = void 0, !1;
        if (this.W1y.NeedLeaveSitDownBeforeEnter && (await this.CcM(); this.wBi)) return this.AwS = void 0, !1;
        if (this.K1y = !1; this.VwS(this.W1y, o); this.i_y(o, t); this.AwS = void 0; this.r_y(o, t))
        {
            e = this.Nbp.get(5);
            if (this.z1y = !0, await e.Blend(); this.z1y = !1; this.wBi) return !0
        }
        return this.o_y(o, t);
        this.n_y(t);
        this.Q1y?.(), !0
    }
    async CcM()
    {
        var t = this.F6r?.GetEntityNoBlueprint();
        i = t?.GetComponent(31);
        if (i && i.IsSitDown)
        {
            i.PreLeaveSitDownAction("PhotoCamera.WaitLeaveSitDown");
            i = t?.GetComponent(225);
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
        this.Q1y = t
    }
    NotifyTiltRollChanged(t)
    {
        for (const i of this.OnTiltRollChanged) i(t)
    }
    r_y(t, i)
    {
        return 0 === t && 3 === i
    }
    i_y(t, i)
    {
        this.Nbp.get(5)?.CaptureStart();
        for (const e of this.X1y) this.Nbp.get(e)?.ModeChangeStart(t, i)
    }
    o_y(t, i)
    {
        for (const e of this.X1y) this.Nbp.get(e)?.ModeChangeFinish(t, i)
    }
    n_y(t)
    {
        this.e_y(1 === t);
        this.t_y(1 === t), ModelManager_1.ModelManager.InputDistributeModel?.RefreshInputDistributeTag()
    }
}
exports.PhotoCamera = PhotoCamera;
//# sourceMappingURL=PhotoCamera.js.map
