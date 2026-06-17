"use strict";
var SequenceCameraPlayerComponent_1, __decorate = this && this.__decorate || function (t, i, e, s) {
    var h, r = arguments.length,
        a = r < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, i, e, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(h = t[o]) && (a = (r < 3 ? h(a) : 3 < r ? h(i, e, a) : h(i, e)) ||
            a);
    return 3 < r && a && Object.defineProperty(i, e, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SequenceCameraPlayerComponent = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../Core/Actor/ActorSystem"),
    Log_1 = require("../../Core/Common/Log"),
    Stats_1 = require("../../Core/Common/Stats"),
    QueryTypeDefine_1 = require("../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../Core/Entity/EntityComponent"),
    EntitySystem_1 = require("../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../Core/Entity/RegisterComponent"),
    Macro_1 = require("../../Core/Preprocessor/Macro"),
    TimerSystem_1 = require("../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    Quat_1 = require("../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    GameSettingsDefine_1 = require("../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../GameSettings/GameSettingsManager"),
    GlobalData_1 = require("../GlobalData"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    SequenceUtils_1 = require("../Module/Plot/Sequence/SequenceUtils"),
    CharacterNameDefines_1 = require("../NewWorld/Character/Common/CharacterNameDefines"),
    UiLayerType_1 = require("../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../Ui/UiLayer"),
    ColorUtils_1 = require("../Utils/ColorUtils"),
    CameraModel_1 = require("./CameraModel"),
    CameraUtility_1 = require("./CameraUtility"),
    PROFILE_KEY1 = "SequenceCameraPlayerComponent_CheckCameraLocation",
    PROFILE_KEY2 = "SequenceCameraPlayerComponent_ProcessHideShelterCharacter",
    SEQUENCE_CAMERA = new UE.FName("SequenceCamera"),
    ROLE_TAG = new UE.FName("Role"),
    RELATIVE_LENGTH = 1e4,
    MINI_FRAME_ABSTRACT_DELTA = .05;
let SequenceCameraPlayerComponent = SequenceCameraPlayerComponent_1 =
    class SequenceCameraPlayerComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.xL0 = void 0, this.ZPr = void 0, this._sr = UE.NewArray(UE.Actor), this.nZo =
                void 0, this.exr = void 0, this.vxr = -0, this.uAo = -0, this.Mxr = 1, this.Exr = 1, this.Sxr = 1,
                this.yxr = -0, this.Ixr = void 0, this.rRe = void 0, this.Txr = void 0, this.gWg = void 0, this
                .Lxr = void 0, this.Dxr = !1, this.Rxr = !1, this.Uxr = 0, this.GPe = UE.NewArray(UE.Actor), this
                .Axr = UE.NewArray(UE.Actor), this.wxr = void 0, this.Bxr = !1, this.Mth = void 0, this.Sth = !1,
                this.sor = void 0, this.Tae = void 0, this.bxr = void 0, this.qxr = void 0, this.Gxr = void 0, this
                .g1t = FNameUtil_1.FNameUtil.EMPTY, this.Nxr = FNameUtil_1.FNameUtil.EMPTY, this.Oxr = void 0, this
                .kxr = Vector_1.Vector.Create(RELATIVE_LENGTH, RELATIVE_LENGTH, RELATIVE_LENGTH), this.Fxr = !1,
                this.Vxr = 0, this.hQa = !0, this.qKd = !1, this.Hxr = !0, this.CWg = !1, this.pWg = 0, this.vWg =
                0, this.yWg = void 0, this.SWg = void 0, this.MWg = !1, this.EWg = !1, this.xIm = new Set, this
                .Pr0 = void 0, this.Ar0 = void 0, this.$Tp = Rotator_1.Rotator.Create(0, -90, 0), this.Lz = Vector_1
                .Vector.Create(), this.WTp = new UE.TransformDouble, this.Gue = Rotator_1.Rotator.Create(), this
                .az = Quat_1.Quat.Create(), this.Ur0 = (t, i) => {
                    this.Pr0 && this.Pr0.Id === t && this.Ar0 === i && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Camera", 104, "绑定的技能被打断，停止Sequence相机"), this.StopSequence())
                }, this.Fse = void 0, this.jxr = void 0, this.Wxr = !1, this.Wse = Vector_1.Vector.Create(), this
                .Kxr = Vector_1.Vector.Create(), this.ZHa = Rotator_1.Rotator.Create(), this.BIm = Rotator_1.Rotator
                .Create(), this.Qxr = void 0, this.Xxr = Vector_1.Vector.Create(), this.$xr = Vector_1.Vector
                .Create(), this.Yxr = Vector_1.Vector.Create(), this.I7 = Vector_1.Vector.Create()
        }
        get IsDitherEffectEnabled() {
            return 0 < this.xIm.size
        }
        get CameraModel() {
            return this.xL0
        }
        SetPlayCameraSequenceEnabled(t) {
            this.Hxr = t
        }
        SetPawn(t) {
            t instanceof TsBaseCharacter_1.default && this.SetCharacter(t)
        }
        SetCharacter(t) {
            this.bxr?.IsValid() ? this.bxr = t : this.Tae = t
        }
        OnCreate(t) {
            return this.xL0 = t, !0
        }
        PlayCameraSequence(t, i, e, s, h, r, a, o, n, _ = !1, l = !0, m = !0, E = !1, C = !1, c = void 0, v = void 0,
            u = void 0) {
            if (!this.Hxr) return !1;
            if (this.Dxr) {
                if (!this.Jxr(this.Tae, s)) return !1;
                this.StopSequence()
            }
            this.ZPr.CineCamera.GetAttachParentActor() && this.ZPr.CineCamera.K2_DetachFromActor(), this.Fxr = n,
                a ? this.kxr.FromUeVector(a) : this.kxr.Set(RELATIVE_LENGTH, RELATIVE_LENGTH, RELATIVE_LENGTH), this
                .Vxr = o, this.bxr = this.Tae, this.Tae = s, this.Nxr = r, this.g1t = h, this.CWg = t.FrameAbstract
                .EnableFrameAbstract && t.FrameAbstract.EnableFrameAbstractDelta > MINI_FRAME_ABSTRACT_DELTA, this
                .pWg = t.FrameAbstract.EnableFrameAbstractDelta, this.vWg = -1, this.yWg = this.CWg ?
                SequenceUtils_1.SequenceUtils.GetLevelSequenceTransformTrack(t.CameraSequence, SEQUENCE_CAMERA) :
                void 0, this.EWg = this.CWg, this.EWg || FNameUtil_1.FNameUtil.IsEmpty(this.g1t) || (this.Oxr
                    ?.IsValid() || (this.Oxr = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1
                        .MathUtils.DefaultTransformDouble), this.Oxr.K2_GetRootComponent()) || this.Oxr
                    .D_AddComponentByClass(UE.SceneComponent.StaticClass(), !1, this.Oxr.D_GetTransform(), !1), this
                    .Oxr.K2_AttachToComponent(this.Tae.Mesh, this.g1t, 2, 2, 2, !1)), this.zxr(t, l, m, c);
            n = this.S9e(C, _);
            return this.Bxr = i, this.wxr = e, n && (this.Dr0(t.IsFinishBySkillInterrupt, v, u), this.GQe(t),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSequenceCameraStatus, !0),
                ControllerHolder_1.ControllerHolder.CameraNearClipController
                .EnableSequenceCameraPlayerComponentNearClip(1), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Camera", 57, "进入Sequence相机，最小近裁面"), E) && UE.KismetSystemLibrary.ExecuteConsoleCommand(
                GlobalData_1.GlobalData.World, "r.MotionBlur.Amount 0"), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.PlayCameraLevelSequence, t.CameraSequence, s, this.exr, CameraUtility_1
                .CameraUtility.GetRootTransform(s), n, t.IsStopModify), n
        }
        Dr0(t, i, e) {
            this.xr0(), void 0 !== i && void 0 !== e && (t = t && EntitySystem_1.EntitySystem.Get(i)) && (this.Pr0 =
                t, this.Ar0 = e, EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
                    .CharInterruptSkill, this.Ur0))
        }
        xr0() {
            this.Pr0 && EventSystem_1.EventSystem.HasWithTarget(this.Pr0, EventDefine_1.EEventName
                .CharInterruptSkill, this.Ur0) && EventSystem_1.EventSystem.RemoveWithTarget(this.Pr0,
                EventDefine_1.EEventName.CharInterruptSkill, this.Ur0), this.Pr0 = void 0, this.Ar0 = void 0
        }
        StopSequence() {
            this.Zxr()
        }
        SetBlendTime(t, i) {
            this.Exr = t, this.Sxr = i
        }
        GetCurrentLevelSequenceActor() {
            return this.exr
        }
        GetIsInCinematic() {
            return this.Dxr
        }
        GetCharacter() {
            return this.Tae
        }
        ResetCameraRatioSetting() {
            var t, i = this.ZPr?.CineCamera?.GetCineCameraComponent();
            i && ((t = i.GetDefaultFilmbackPresetName()) && i.SetFilmbackPresetByName(t), i
                .bConstrainAspectRatio = !1)
        }
        OnStart() {
            return this.ewr(), this.ZPr = this.Entity.GetComponent(9), this.ZPr.Valid
        }
        ewr() {
            this.qxr = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.qxr.bIsSingle = !0, this.qxr
                .bIgnoreSelf = !0, this.qxr.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Camera), this
                .Gxr = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.Gxr.bIsSingle = !1, this.Gxr
                .bIgnoreSelf = !0, this.Gxr.ActorsToIgnore = this._sr, this.Gxr.AddObjectTypeQuery(QueryTypeDefine_1
                    .KuroObjectTypeQuery.Pawn), this.Gxr.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery
                    .PawnPlayer), this.Gxr.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster),
                this.Fse = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.Fse.bIsSingle = !0, this.Fse
                .bIgnoreSelf = !0, this.Fse.bTraceComplex = !0, this.Fse.SetTraceTypeQuery(QueryTypeDefine_1
                    .KuroTraceTypeQuery.Camera), this.jxr = UE.NewObject(UE.TraceSphereElement.StaticClass()), this
                .jxr.bIsSingle = !0, this.jxr.bIgnoreSelf = !0, this.jxr.bTraceComplex = !0, this.Fxr && (this.jxr
                    .DrawTime = 5, this.jxr.SetDrawDebugTrace(2)), this.jxr.SetTraceTypeQuery(QueryTypeDefine_1
                    .KuroTraceTypeQuery.Camera)
        }
        OnEnd() {
            if (this.xr0(), this.ZPr = void 0, this.GPe.Empty(), this.exr) {
                this.exr.SequencePlayer?.OnStop.Clear();
                const t = this.exr;
                TimerSystem_1.TimerSystem.Next(() => {
                    ActorSystem_1.ActorSystem.Put("SequenceCameraPlayerComponent.OnEnd", t)
                }), this.exr = void 0
            }
            return this.nZo = void 0, this.Ixr = void 0, this.rRe = void 0, this.Txr = void 0, this.Lxr = void 0,
                this.Exr = 1, this.Sxr = 1, this.qKd = !1, this.Dxr = !1, this.Rxr && (ModelManager_1.ModelManager
                    .BattleUiModel.ChildViewData.ShowBattleView(2), UiLayer_1.UiLayer.SetLayerRenderable(
                        UiLayerType_1.ELayerType.Float, !0, "SeqCamera"), UiLayer_1.UiLayer.SetLayerRenderable(
                        UiLayerType_1.ELayerType.Pop, !0, "SeqCamera"), UiLayer_1.UiLayer.SetLayerRenderable(
                        UiLayerType_1.ELayerType.Guide, !0, "SeqCamera"), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnCameraSequenceSetUiVisible, !0)), !0
        }
        OnAfterTick(t) {
            if (this.exr) {
                if (!this.Tae?.IsValid() || !this.nwr()
                    ?.IsValid()) return void this.StopSequence();
                var i = this.Tae.GetEntityIdNoBlueprint();
                if (!i || !EntitySystem_1.EntitySystem.Get(i)) return void this.StopSequence()
            }
            i = t * MathUtils_1.MathUtils.MillisecondToSecond;
            this.Ixr && this.rRe && this.Txr ? (this.twr(), this.iwr(), this.vxr += i * this.Mxr, this.exr
                .SequencePlayer.PlayToSeconds(this.vxr), this.kIm(), this.owr(), this.IWg(), this
                .CheckCollision(!1), this.qIm(), this.vxr >= this.uAo ? this.Zxr() : this.Rxr && 0 < this.Uxr &&
                this.vxr >= this.Uxr && (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(
                    2), UiLayer_1.UiLayer.SetLayerRenderable(UiLayerType_1.ELayerType.Float, !0,
                    "SeqCamera"), UiLayer_1.UiLayer.SetLayerRenderable(UiLayerType_1.ELayerType.Pop, !0,
                    "SeqCamera"), UiLayer_1.UiLayer.SetLayerRenderable(UiLayerType_1.ELayerType.Guide, !0,
                    "SeqCamera"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnCameraSequenceSetUiVisible, !0), this.Rxr = !1)) : this.yxr && (this.yxr = Math.max(0,
                this.yxr - i), this.kIm(), this.CheckCollision(!0))
        }
        iwr() {
            this.Mxr = this.Tae?.GetEntityNoBlueprint()
                ?.GetComponent(136)
                ?.CurrentTimeScale ?? 1
        }
        nwr() {
            return this.sor ?? ControllerHolder_1.ControllerHolder.CameraController.GetCharacter()
        }
        zxr(t, i = !0, e = !0, s = void 0) {
            var h;
            this.hQa = !0, this.Exr = t.BlendInTime, this.Sxr = t.BlendOutTime, this.qKd = t.NeedWaitInPlot, this
                .nZo = t.CameraSequence, this.nZo && (this.ResetCameraRatioSetting(), this.ZPr?.CineCamera
                    ?.ResetSeqCineCamSetting(), (h = new UE.MovieSceneSequencePlaybackSettings)
                    .bDisableMovementInput = i, h.bDisableLookAtInput = e, this.exr = ActorSystem_1.ActorSystem.Get(
                        UE.LevelSequenceActor.StaticClass(), new UE.TransformDouble, void 0, !1), this.exr
                    .PlaybackSettings = h, this.exr.SetSequence(this.nZo), i = this.exr.SequencePlayer
                    .GetStartTime(), this.vxr = (i.Time.FrameNumber.Value + i.Time.SubFrame) * i.Rate.Denominator /
                    i.Rate.Numerator, e = this.exr.SequencePlayer.GetEndTime(), this.uAo = (e.Time.FrameNumber
                        .Value + e.Time.SubFrame) * e.Rate.Denominator / e.Rate.Numerator, t
                    .EnableSpecificSequenceTime && (this.uAo = Math.min(this.uAo, t.SpecificSequenceTime)), this
                    .Sth = !1, s && (this.uAo = Math.min(this.uAo, s.OverrideSequenceTime), this.Sxr = s
                        .OverrideBlendOutTime, s.IsRecoverRotation) && (this.Sth = !0, this.Mth || (this.Mth =
                            new UE.Rotator), h = this.CameraModel.CameraRotator, this.Mth.Pitch = h.Pitch, this.Mth
                        .Yaw = h.Yaw, this.Mth.Roll = h.Roll), this.qxr.WorldContextObject = GlobalData_1.GlobalData
                    .World, this.Gxr.WorldContextObject = GlobalData_1.GlobalData.World, this.swr())
        }
        GQe(t) {
            if (this.Rxr = t.IsHideHud, this.Rxr) {
                this.Uxr = t.HideHudTime;
                var i = t.VisibleChild,
                    e = i.Num();
                if (e <= 0) ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(2);
                else {
                    var s = [];
                    for (let t = 0; t < e; t++) s.push(i.Get(t));
                    ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(2, s)
                }
                UiLayer_1.UiLayer.SetLayerRenderable(UiLayerType_1.ELayerType.Float, !1, "SeqCamera"), UiLayer_1
                    .UiLayer.SetLayerRenderable(UiLayerType_1.ELayerType.Pop, !1, "SeqCamera"), UiLayer_1.UiLayer
                    .SetLayerRenderable(UiLayerType_1.ELayerType.Guide, !1, "SeqCamera"), EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.OnCameraSequenceSetUiVisible, !1)
            }
        }
        swr() {
            this.exr && (this.GPe.Add(this.ZPr.CineCamera), this.exr.SetBindingByTag(SEQUENCE_CAMERA, this.GPe, !1),
                this.GPe.Empty(), this.Tae) && (this.Axr.Add(this.Tae), this.exr.SetBindingByTag(ROLE_TAG, this
                .Axr, !1), this.Axr.Empty())
        }
        S9e(t, i) {
            let e = !1;
            return (t || !this.awr(i) && !this.CheckSphereCollision()) && this.hwr() ? (this.lwr(), e = !0) : this
                .Zxr(), e
        }
        awr(t) {
            var i = UE.KuroStaticLibrary.GetSequenceTracksForObjectBindingID(this.exr, SEQUENCE_CAMERA),
                i = UE.KuroStaticLibrary.GetTrackByClass(i, UE.MovieScene3DTransformTrack.StaticClass());
            if (!i) return !1;
            var i = UE.KuroStaticLibrary.D_GetFirstLocationFromSeqTrack(i),
                e = this.nwr(),
                i = CameraUtility_1.CameraUtility.GetRootTransform(e)
                .TransformPosition(i),
                t = (this.qxr.Radius = this.CameraModel.FightCamera.LogicComponent.CollisionProbeSize, this.qxr
                    .ActorsToIgnore.Empty(), t && this.qxr.ActorsToIgnore.Add(ControllerHolder_1.ControllerHolder
                        .CameraController.GetCharacter()), TraceElementCommon_1.TraceElementCommon.SetStartLocation(
                        this.qxr, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.qxr, i),
                    TraceElementCommon_1.TraceElementCommon.SphereTrace(this.qxr, PROFILE_KEY1));
            if (t && this.qxr.HitResult?.Actors?.Get(0) === e) return Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "Camera", 57, "Seq相机初始位置与角色碰撞，请检查Seq的相机初始位置"), !1;
            return t
        }
        hwr() {
            if (!this.nZo) return !1;
            var t = this.nwr();
            if (!t) return !1;
            if (!this.exr) return !1;
            var i = t.CharacterActorComponent.Entity.GetComponent(191),
                e = (i.Valid && i.StopModelBuffer(), this.exr.bOverrideInstanceData = !0, this.exr
                    .DefaultInstanceData);
            if (!e) return !1;
            this.Ixr = e, this.Txr = CameraUtility_1.CameraUtility.GetRootTransform(t), this.Lxr = t
                ?.CharacterActorComponent?.Entity?.GetComponent(50), i.Valid ? (e = i.MainAnimInstance, UE
                    .KuroStaticLibrary.IsObjectClassByName(e, CharacterNameDefines_1.CharacterNameDefines
                        .ANIM_INSTANCE_ROLE) && (this.rRe = e)) : this.rRe = void 0, this.gWg = i.Actor.Mesh
                .D_GetRelativeTransform(), this.owr();
            t = this.exr.SequencePlayer;
            return t.Play(), t.SetPlayRate(0), t.Pause(), t.JumpToSeconds(this.vxr), !0
        }
        Zxr() {
            this.xr0(), this.CWg && this.gWg && (t = this.Tae?.CharacterActorComponent?.Entity.GetComponent(191))
                ?.Valid && t.Actor.Mesh?.D_K2_SetRelativeTransform(this.gWg, !1, void 0, !0), this.Bxr ? (this
                    .CameraModel.FightCamera.LogicComponent.ResetArmLengthAndRotation(this.wxr), this.Sth && (this
                        .CameraModel.FightCamera.LogicComponent.SetRotation(this.Mth), this.Sth = !1)) : this
                .CameraModel.FightCamera.LogicComponent.SetRotation(this.CameraModel.SequenceCamera.DisplayComponent
                    .CineCamera.K2_GetActorRotation()), this.CameraModel.FightCamera?.LogicComponent
                ?.CameraCollision && this.CameraModel.FightCamera.LogicComponent.UnlockCameraNpcDither(0);
            var t = ModelManager_1.ModelManager.PlotModel.SeamlessLockState;
            if (this.Fxr = !1, this.Dxr = !1, this.Rxr && (ModelManager_1.ModelManager.BattleUiModel.ChildViewData
                    .ShowBattleView(2), UiLayer_1.UiLayer.SetLayerRenderable(UiLayerType_1.ELayerType.Float, !0,
                        "SeqCamera"), UiLayer_1.UiLayer.SetLayerRenderable(UiLayerType_1.ELayerType.Pop, !0,
                        "SeqCamera"), UiLayer_1.UiLayer.SetLayerRenderable(UiLayerType_1.ELayerType.Guide, !0,
                        "SeqCamera"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnCameraSequenceSetUiVisible, !0), this.Rxr = !1), this.Sxr = this.Wxr ? 0 : this.Sxr, t ?
                (ControllerHolder_1.ControllerHolder.CameraController.GetPlayerCameraManager()
                    ?.ResetViewTarget(void 0, ControllerHolder_1.ControllerHolder.CameraController
                        .GetDefaultViewTargetTransitionParams()), ControllerHolder_1.ControllerHolder
                    .CameraController.ResetViewTarget(0, 0, 0, this.CameraModel.CameraName)) : ControllerHolder_1
                .ControllerHolder.CameraController.ExitCameraMode(1, this.Sxr, 0, 0, () => {}, this.CameraModel
                    .CameraName), this.CameraModel.FightCamera.LogicComponent.ForceTickOutSide(), this.yxr = this
                .Sxr, this.exr) {
                this.exr.SequencePlayer.Stop(), this.exr.PlaybackSettings.bDisableMovementInput = !1, this.exr
                    .PlaybackSettings.bDisableLookAtInput = !1;
                const i = this.exr;
                TimerSystem_1.TimerSystem.Next(() => {
                    ActorSystem_1.ActorSystem.Put("SequenceCameraPlayerComponent.SequenceStopInternal", i)
                }), this.exr = void 0
            }
            this.nZo = void 0, this.Tae?.IsValid() && this.Tae.CharRenderingComponent?.OnFinalizedLevelSequence(),
                this.qKd = !1, this.Ixr = void 0, this.rRe = void 0, this.Txr = void 0, this.gWg = void 0, this
                .sor = void 0, FNameUtil_1.FNameUtil.IsEmpty(this.g1t) || this.Oxr?.IsValid() && this.Oxr
                .K2_DetachFromActor(1, 1, 1), this.g1t = FNameUtil_1.FNameUtil.EMPTY, EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.OnSequenceCameraStatus, !1), ControllerHolder_1.ControllerHolder
                .CameraNearClipController.ClearSequenceCameraPlayerComponentNearClip(), GameSettingsManager_1
                .GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.MOTIONBLUR), Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("Camera", 57, "退出Sequence相机，正常近裁面，碰撞信息：", ["isHit", this.Wxr], ["Actor", this.Wxr &&
                    0 < (this.Fse?.HitResult?.Actors.Num() ?? 0) ? this.Fse?.HitResult?.Actors?.Get(0)
                    .GetName() ?? "NoActor" : "NoHitActor"
                ], ["HitLocation", this.Wse])
        }
        twr() {
            this.Lxr.HasDeltaBaseMovementData && (this.Txr.AddToTranslation(this.Lxr.DeltaBaseMovementOffset), this
                .Txr.ConcatenateRotation(this.Lxr.DeltaBaseMovementQuat.ToUeQuat()))
        }
        owr() {
            var t;
            this.EWg ? (t = this.Tae.CharacterActorComponent.ActorTransform, this.WTp.SetLocation(t
                    .GetTranslation()), this.WTp.SetRotation(t.GetRotation()), this.WTp.SetScale3D(t.GetScale3D()),
                    CameraUtility_1.CameraUtility.GetRotatorInGravity(this.$Tp, this.Gue), this.Gue.Quaternion(this
                        .az), this.WTp.ConcatenateRotation(this.az.ToUeQuat()), t = UE.KismetMathLibrary
                    .Conv_TransformDoubleToTransform(this.WTp), this.Ixr.TransformOrigin = t) : FNameUtil_1
                .FNameUtil.IsEmpty(this.g1t) ? (t = this._wr(this.Txr), t = UE.KismetMathLibrary
                    .Conv_TransformDoubleToTransform(t), this.Ixr.TransformOrigin = t) : this.Oxr?.IsValid() && (
                    this.Ixr.TransformOriginActor = this.Oxr, this.ZPr?.CineCamera) && (t = this.ZPr.CineCamera
                    .D_K2_GetActorLocation(), this.ZPr.CineCamera.D_K2_SetActorLocation(t, !1, void 0, !1))
        }
        IWg() {
            if (this.CWg && this.yWg && this.Tae && !(this.pWg < MINI_FRAME_ABSTRACT_DELTA)) {
                var t, i = Math.floor(this.vxr / this.pWg);
                if (i !== this.vWg) {
                    var i = (this.vWg = i) * this.pWg,
                        i = (SequenceCameraPlayerComponent_1.TWg.Start(), SequenceUtils_1.SequenceUtils
                            .GetLevelSequenceTransform(this.nZo, this.yWg, i));
                    if (SequenceCameraPlayerComponent_1.TWg.Stop(), !i) return;
                    this.SWg = i.Inverse()
                }
                this.SWg && (i = this.Tae.GetEntityNoBlueprint()
                        .GetComponent(191))
                    ?.Valid && (t = this.SWg.op_Multiply(this.ZPr.CineCamera.D_GetTransform()), i.Actor?.Mesh
                        ?.D_K2_SetWorldTransform(t, !1, void 0, !0), Macro_1.NOT_SHIPPING_ENVIRONMENT) && this
                    .MWg && (UE.KismetSystemLibrary.PrintString(GlobalData_1.GlobalData.World.GetWorld(), UE
                            .KismetSystemLibrary.GetFrameCount()
                            .toString(), !0, !0, new UE.LinearColor(1, 0, 0, 1.1), 20), UE.KismetSystemLibrary
                        .D_DrawDebugPoint(GlobalData_1.GlobalData.World, t.GetLocation(), 20, ColorUtils_1
                            .ColorUtils.LinearGreen, 0), UE.KismetSystemLibrary.D_DrawDebugCoordinateSystem(
                            GlobalData_1.GlobalData.World, t.GetLocation(), t.Rotator(), 64, 0, 4))
            }
        }
        qIm() {
            if (this.IsDitherEffectEnabled && this.Tae?.IsValid() && this.Qxr?.IsValid()) {
                var e = this.CameraModel.FightCamera?.LogicComponent;
                if (e) {
                    this.Lz.DeepCopy(this.Qxr.GetLocation()), this.Kxr.DeepCopy(this.ZPr.CineCamera
                            .D_K2_GetActorLocation()), this.ZHa.DeepCopy(this.ZPr.CineCamera.K2_GetActorRotation()),
                        CameraUtility_1.CameraUtility.GetRotatorInGravity(this.ZHa, this.BIm);
                    var s = Vector_1.Vector.DistSquared(this.Lz, this.Kxr);
                    let t = 1;
                    s < e.StartHideDistanceSquared && (t = MathUtils_1.MathUtils.RangeClamp(Math.sqrt(s), e
                        .StartHideDistance, e.CompleteHideDistance, e.StartDitherValue, .01));
                    s = this.BIm.Pitch;
                    let i = 1;
                    s > e.StartHidePitch && (i = MathUtils_1.MathUtils.RangeClamp(s, e.StartHidePitch, e
                        .CompleteHidePitch, e.StartDitherValue, .01));
                    s = Math.min(t, i);
                    this.Tae.SetDitherEffect(s, 1)
                }
            }
        }
        Jxr(t, i) {
            return !(!i?.IsValid() || t?.IsValid() && t !== i && (t = t.GetEntityNoBlueprint()
                ?.GetComponent(0), i = i.GetEntityNoBlueprint()
                ?.GetComponent(0), !t?.IsRole() || !i?.IsMonster()))
        }
        lwr() {
            this._sr.Empty(), this._sr.Add(ControllerHolder_1.ControllerHolder.CameraController.GetCharacter()),
                this.sor && this._sr.Add(this.sor), ControllerHolder_1.ControllerHolder.CameraController
                .EnterCameraMode(1, this.Exr, 0, 0, () => {}, !1, this.CameraModel.CameraName), this.CameraModel
                .FightCamera?.LogicComponent?.CameraCollision && this.CameraModel.FightCamera.LogicComponent
                .LockCameraNpcDither(0), this.Dxr = !0
        }
        _wr(t) {
            return new UE.TransformDouble(t.GetRotation(), t.GetTranslation(), t.GetScale3D())
        }
        OnChangeTimeDilation(t) {}
        kIm() {
            var t;
            this.Tae?.IsValid() && (FNameUtil_1.FNameUtil.IsEmpty(this.Nxr) ? (t = this.Tae.GetEntityNoBlueprint()
                .GetComponent(191), this.Qxr = t.GetCameraTransform()) : this.Qxr = this.GetBoneTransform(
                this.Nxr))
        }
        CheckCollision(t) {
            this.Qxr?.IsValid() ? (this.Fse.WorldContextObject = GlobalData_1.GlobalData.World, this._sr.Empty(),
                this._sr.Add(ControllerHolder_1.ControllerHolder.CameraController.GetCharacter()), this.Fse
                .ActorsToIgnore = this._sr, TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Fse,
                    this.Qxr.GetLocation()), this.Kxr.DeepCopy(this.ZPr.CineCamera.D_K2_GetActorLocation()),
                TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.Fse, this.Kxr), this.Fse.Radius =
                10, this.Wxr = TraceElementCommon_1.TraceElementCommon.SphereTrace(this.Fse, PROFILE_KEY2), this
                .Wxr && (t || this.hQa) && (TraceElementCommon_1.TraceElementCommon.GetHitLocation(this.Fse
                    .HitResult, 0, this.Wse), this.ZPr.CineCamera.D_K2_SetActorLocation(this.Wse
                .ToUeVector(), !1, void 0, !1))) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 22,
                "CheckCollision  SocketTransform 不存在")
        }
        CheckSphereCollision() {
            return 0 !== this.Vxr && (this.jxr.WorldContextObject = GlobalData_1.GlobalData.World, this.Tae
                .GetEntityNoBlueprint()
                .GetComponent(191)
                .GetCameraPosition(this.Xxr), this.$xr.DeepCopy(this.Tae.CharacterActorComponent
                    .ActorForwardProxy), this.$xr.Multiply(this.kxr.X, this.$xr), this.Yxr.DeepCopy(Vector_1
                    .Vector.OneVectorProxy), this.Yxr.Multiply(this.kxr.Y, this.Yxr), this.I7.DeepCopy(Vector_1
                    .Vector.UpVectorProxy), this.I7.Multiply(this.kxr.Z, this.I7), this.Xxr.Addition(this.$xr,
                    this.Xxr), this.Xxr.Addition(this.Yxr, this.Xxr), this.Xxr.Addition(this.I7, this.Xxr), this
                ._sr.Empty(), this._sr.Add(ControllerHolder_1.ControllerHolder.CameraController.GetCharacter()),
                this.jxr.ActorsToIgnore = this._sr, TraceElementCommon_1.TraceElementCommon.SetStartLocation(
                    this.jxr, this.Xxr), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.jxr, this
                    .Xxr), this.jxr.Radius = this.Vxr, TraceElementCommon_1.TraceElementCommon.SphereTrace(this
                    .jxr, PROFILE_KEY2))
        }
        GetBoneTransform(t) {
            return this.Tae.Mesh.D_GetSocketTransform(t, 0)
        }
        SetDitherEffectEnable(t) {
            this.xIm.add(t)
        }
        SetDitherEffectDisable(t) {
            this.xIm.delete(t)
        }
        SetCameraCollisionState(t) {
            this.hQa = t
        }
        DrawCube(t, i, e) {
            var s, h, r;
            t && (e = new UE.LinearColor(e, e, e, e), r = t.GetLocation(), s = new UE.Vector(10, 10, 10), s = new UE
                .VectorDouble(.5 * s.X, .5 * s.Y, .5 * s.Z), h = t.Rotator(), UE.KismetSystemLibrary
                .D_DrawDebugBox(GlobalData_1.GlobalData.World, r, s, e, h, i, 30), r = UE.KismetMathLibrary
                .D_TransformLocation(t, new UE.VectorDouble(.5, .5, .5)), s = UE.KismetMathLibrary
                .D_TransformLocation(t, new UE.VectorDouble(-.5, -.5, -.5)), UE.KismetSystemLibrary
                .D_DrawDebugLine(GlobalData_1.GlobalData.World, r, s, e, i, 15), h = UE.KismetMathLibrary
                .D_TransformLocation(t, new UE.VectorDouble(.5, -.5, .5)), r = UE.KismetMathLibrary
                .D_TransformLocation(t, new UE.VectorDouble(-.5, .5, .5)), UE.KismetSystemLibrary
                .D_DrawDebugLine(GlobalData_1.GlobalData.World, h, r, e, i, 15))
        }
        SaveSeqCamera() {
            var t = new CameraModel_1.SeqCameraThings;
            return t.CameraLocation = this.ZPr.CineCamera.D_K2_GetActorLocation(), t.CameraRotation = this.ZPr
                .CineCamera.K2_GetActorRotation(), t.OriginRootTransform = this.Txr, t.ConstrainAspectRatio = this
                .ZPr.CineCamera["Constrain Aspect Ratio"], t.CurrentAperture = this.ZPr.CineCamera[
                    "Current Aperture"], t.CurrentFocalLength = this.ZPr.CineCamera["Current Focal Length"], t
                .FocusSettings = this.ZPr.CineCamera["Focus Settings"], t.LensSettings = this.ZPr.CineCamera[
                    "Lens Settings"], t.FieldOfView = this.ZPr.CineCamera.GetCineCameraComponent()
                .FieldOfView, t
        }
        GetIfNeedWaitInPlot() {
            return this.qKd
        }
        OnClear() {
            return !(this.xL0 = void 0)
        }
    };
SequenceCameraPlayerComponent.TWg = Stats_1.Stat.Create("SequenceTransformStat"), SequenceCameraPlayerComponent =
    SequenceCameraPlayerComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(10)],
        SequenceCameraPlayerComponent), exports.SequenceCameraPlayerComponent = SequenceCameraPlayerComponent;
//# sourceMappingURL=SequenceCameraPlayerComponent.js.map
