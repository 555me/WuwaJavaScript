"use strict";
var VehicleAnimationComponent_1;
__decorate = this && this.__decorate || function (t, i, s, h)
{
    var e;
    o = arguments.length;
    n = o < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, s, h);
    else
        for (var r = t.length - 1; 0 <= r; r--)(e = t[r]) && (n = (o < 3 ? e(n) : 3 < o ? e(i, s, n) : e(i, s)) || n);
    return 3 < o && n && Object.defineProperty(i, s, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VehicleAnimationComponent = exports.DEFAULT_CAMERA_HEIGHT_RATE = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
AnimLogicParamsSetter_1 = require("../../Character/Common/Blueprint/Utils/AnimLogicParamsSetter");
CharacterNameDefines_1 = require("../../Character/Common/CharacterNameDefines");
CharacterAnimOptimizationSetting_1 = require("../../Setting/CharacterAnimOptimizationSetting");
FORCE_DISABLE_ANIM_OPTIMIZATION_TIME = 100;
MIN_BUFFER_TIME_LENGTH = 10;
exports.DEFAULT_CAMERA_HEIGHT_RATE = .5;
let VehicleAnimationComponent = VehicleAnimationComponent_1 = class VehicleAnimationComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Actor = void 0;
        this.ActorComp = void 0;
        this.MoveComp = void 0;
        this.PerformComp = void 0;
        this.Mesh = void 0;
        this.AnimationComp = void 0;
        this.MainAnimInstanceInternal = void 0;
        this.SpecialAnimInstanceInternal = void 0;
        this.IsPlayer = !1;
        this.AnimLogicParamsSetter = void 0;
        this.d3r = -1;
        this.Wnr = Vector_1.Vector.Create();
        this.MovementNormal = Vector_1.Vector.Create();
        this.BufferModelTransform = Transform_1.Transform.Create();
        this.BufferOriginTransform = Transform_1.Transform.Create();
        this.BufferShowTransform = Transform_1.Transform.Create();
        this.BufferNowTime = 0;
        this.BufferTimeLength = 0;
        this.RemainBufferTime = 0;
        this.MeshLocationOffset = Vector_1.Vector.Create();
        this.BufferLocation = !1;
        this.Handle = void 0;
        this.ForceDisableAnimOptimizationSet = new Set;
        this.DefaultVisibilityBasedAnimTickOption = 3;
        this.TemporaryHiddenHandle = 0;
        this.HiddenCount = -1;
        this.CameraPositionType = 2;
        this.CameraPositionOffset = Vector_1.Vector.Create();
        this.TmpTransform = Transform_1.Transform.Create();
        this.TmpTransform2 = Transform_1.Transform.Create();
        this.TmpQuat = Quat_1.Quat.Create();
        this.TmpQuat2 = Quat_1.Quat.Create();
        this.TmpDirect = Vector_1.Vector.Create();
        this.TmpDirect2 = Vector_1.Vector.Create();
        this.TmpDirect3 = Vector_1.Vector.Create();
        this.ri_ = 0;
        this.daf = (t, i) =>
        {
            t === this.Entity.Id && i && (this.StartForceDisableAnimOptimization(1); this.ri_ = 2)
        };
        this.OnRequestClearMeshRotationBuffer = () =>
        {
            this.StopModelBuffer()
        }
    }
    static get Dependencies()
    {
        return [252, 0]
    }
    get MainAnimInstance()
    {
        return this.MainAnimInstanceInternal
    }
    get SpecialAnimInstance()
    {
        return this.SpecialAnimInstanceInternal
    }
    OnInitData(t)
    {
        return this.AnimLogicParamsSetter = new AnimLogicParamsSetter_1.AnimLogicParamsSetter;
        this.Handle = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.Entity), !0
    }
    OnInit()
    {
        return !0
    }
    OnStart()
    {
        return this.ActorComp = this.Entity.CheckGetComponent(252);
        this.ActorComp.Actor?.Mesh ? (this.Actor = this.ActorComp.Actor; this.Mesh = this.Actor.Mesh; this.MoveComp = this.Entity.GetComponent(254); this.PerformComp = this.Entity.GetComponent(256), Info_1.Info.EnableForceTick || (this.AnimationComp = this.Actor.GetComponentByClass(UE.KuroCharacterAnimationComponent.StaticClass()); this.AnimationComp?.IsValid() || (this.AnimationComp = this.Actor.AddComponentByClass(UE.KuroCharacterAnimationComponent.StaticClass(), !1, new UE.Transform, !1)); this.AnimationComp.SetComponentTickEnabled(!0)); this.GetAnimInstanceFromMesh(), !!this.MainAnimInstanceInternal && (this.IsPlayer = !1; this.DefaultVisibilityBasedAnimTickOption = 3; this.Grn(); this.pie(); this.AddEvents(); this.Mesh.DoesSocketExist(VehicleAnimationComponent_1.CameraPosition) ? (this.CameraPositionType = 0; this.CameraPositionOffset.FromUeVector(this.Mesh.D_GetSocketTransform(VehicleAnimationComponent_1.CameraPosition, 1).GetLocation())) : this.Mesh.DoesSocketExist(VehicleAnimationComponent_1.SeatProp01) ? (this.CameraPositionType = 1; this.CameraPositionOffset.FromUeVector(this.Mesh.D_GetSocketTransform(VehicleAnimationComponent_1.SeatProp01, 1).GetLocation())) : this.CameraPositionType = 2, !0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 6, "模型仍未初始化", ["Entity";
this.Entity.Id]), !1)
    }
    pie()
    {
        this.BufferOriginTransform.FromUeTransform(this.Mesh.D_GetRelativeTransform());
        this.BufferShowTransform.FromUeTransform(this.Mesh.D_GetRelativeTransform())
    }
    OnActivate()
    {
        this.StartAnimInstance()
    }
    OnTick(t)
    {
        0 < this.ri_ && (this.ri_ = this.ri_ - 1; this.ri_ <= 0) && this.CancelForceDisableAnimOptimization(1);
        this.ResetTemporaryHidden();
        this.PerformComp?.HasRoleAndCtrlByMe && this.L6l()
    }
    OnForceAfterTick(t)
    {
        this.UpdateModelBuffer(t)
    }
    OnEnd()
    {
        return 0 < this.ri_ && (this.ri_ = 0; this.CancelForceDisableAnimOptimization(1));
        this.RemoveEvents();
        this.StopModelBuffer(), !0
    }
    OnClear()
    {
        return !0
    }
    OnDisable(t)
    {
        0 <= this.HiddenCount && (this.ActorComp.EnableActor(this.TemporaryHiddenHandle), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Vehicle", 57, "Actor上场隐藏一帧 【组件Disable 隐藏结束】", ["Entity:";
this.Entity.Id]);
        this.HiddenCount = -1;
        this.MainAnimInstanceInternal?.IsValid() && (this.StopMontage(); this.Handle.AddHoldEntity("VehicleAnimationComponent.OnDisable"), TimerSystem_1.TimerSystem.Next(() =>
        {
            this.Handle && this.Handle.RemoveHoldEntity("VehicleAnimationComponent.OnDisable");
            this.Active || (this.MainAnimInstance?.ClearMontage(), UE.KuroAnimLibrary.EndAnimNotifyStates(this.MainAnimInstanceInternal))
        }))
    }
    OnEnable()
    {}
    GetAnimInstanceFromMesh()
    {
        this.Vwr();
        this.MainAnimInstanceInternal = this.Mesh.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE);
        this.MainAnimInstanceInternal || (this.MainAnimInstanceInternal = this.Mesh.GetAnimInstance());
        this.SpecialAnimInstanceInternal = this.Mesh.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_SPECIAL)
    }
    StartAnimInstance()
    {
        this.MainAnimInstanceInternal instanceof UE.KuroAnimInstance && this.MainAnimInstanceInternal.OnComponentStart();
        this.SpecialAnimInstanceInternal && this.SpecialAnimInstanceInternal instanceof UE.KuroAnimInstance && this.SpecialAnimInstanceInternal.OnComponentStart();
        this.A2r()
    }
    A2r()
    {
        var i = this.ActorComp.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
        for (let t = 0; t < i.Num();
            ++t)
        {
            var s;
            h = i.Get(t);
            h instanceof UE.SkeletalMeshComponent && ((s = h.GetAnimInstance()) && s instanceof UE.KuroAnimInstance && s !== this.MainAnimInstance && s.OnComponentStart(); s = h.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE)) && s instanceof UE.KuroAnimInstance && s !== this.MainAnimInstance && s.OnComponentStart()
        }
    }
    Vwr()
    {
        this.Actor.Mesh.GetLinkedAnimGraphInstanceByTag(FNameUtil_1.FNameUtil.NONE) && Log_1.Log.CheckError() && Log_1.Log.Error("Character", 57, "检测出该Actor有空的动画LinkGraph节点,将会影响同步,GAS等功能,请找对应策划修复", ["Actor";
this.ActorComp.Owner.GetName()], ["AnimInstance";
this.Actor.Mesh.GetAnimInstance()?.GetName()])
    }
    IsMontagePlaying()
    {
        return this.MainAnimInstanceInternal.IsAnyMontagePlaying()
    }
    LoadAsync(t, i)
    {
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.AnimMontage, i)
    }
    Play(t, i)
    {
        this.MainAnimInstanceInternal.Montage_Play(t), i && this.MainAnimInstanceInternal.OnMontageEnded.Add(i)
    }
    PlayOnce(t, i)
    {
        this.MainAnimInstanceInternal.Montage_Play(t);
        this.MainAnimInstanceInternal.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, CharacterNameDefines_1.CharacterNameDefines.END_SECTION, t), i && this.MainAnimInstanceInternal.OnMontageEnded.Add(i)
    }
    PlayFromLoop(t, i)
    {
        this.MainAnimInstanceInternal.Montage_Play(t);
        this.MainAnimInstanceInternal.Montage_JumpToSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, t), i && this.MainAnimInstanceInternal.OnMontageEnded.Add(i)
    }
    PlayFromEnd(t, i)
    {
        this.MainAnimInstanceInternal.Montage_Play(t);
        this.MainAnimInstanceInternal.Montage_JumpToSection(CharacterNameDefines_1.CharacterNameDefines.END_SECTION, t), i && this.MainAnimInstanceInternal.OnMontageEnded.Add(i)
    }
    Stop(t = !1, i)
    {
        t ? this.MainAnimInstanceInternal.Montage_JumpToSection(CharacterNameDefines_1.CharacterNameDefines.END_SECTION, i) : this.MainAnimInstanceInternal.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, CharacterNameDefines_1.CharacterNameDefines.END_SECTION, i)
    }
    StopMontage(t = 0)
    {
        this.MainAnimInstanceInternal.Montage_Stop(t)
    }
    ForceStop(t, i)
    {
        this.MainAnimInstanceInternal.Montage_Stop(t ?? 0, i)
    }
    ForceStopWithBlendOut(t, i)
    {
        var s = this.MainAnimInstanceInternal.Montage_GetPosition(i);
        s = i.SequenceLength - s;
        t = 1e3 * t;
        t < s && this.MainAnimInstanceInternal.Montage_SetPlayRate(i, s / t);
        this.MainAnimInstanceInternal.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, CharacterNameDefines_1.CharacterNameDefines.END_SECTION, i)
    }
    AddOnMontageEnded(t)
    {
        t && this.MainAnimInstanceInternal?.OnMontageEnded.Add(t)
    }
    RemoveOnMontageEnded(t)
    {
        t && this.MainAnimInstanceInternal?.OnMontageEnded.Remove(t)
    }
    ClearOnMontageEnded()
    {
        this.MainAnimInstanceInternal?.OnMontageEnded && this.MainAnimInstanceInternal?.OnMontageEnded.Clear()
    }
    GetCurrentSection()
    {
        return this.MainAnimInstanceInternal.Montage_GetCurrentSection()
    }
    PlayMontageById(t, i)
    {
        let s = void 0;
        return !!(s = t.IsAbp ? ModelManager_1.ModelManager.PlotModel.GetAbpMontageConfig(t.MontageId) : ModelManager_1.ModelManager.PlotModel.GetMontageConfig(t.MontageId)) && this.LoadAsync(s.ActionMontage, i) !== ResourceSystem_1.ResourceSystem.InvalidId
    }
    GetAnimDefaultTickOption()
    {
        return this.DefaultVisibilityBasedAnimTickOption
    }
    ChangeAnimDefaultTickOption(t)
    {
        this.DefaultVisibilityBasedAnimTickOption !== t && (this.DefaultVisibilityBasedAnimTickOption = t; this.RefreshAnimOptimization())
    }
    StartForceDisableAnimOptimization(t; i = !0)
    {
        return this.ForceDisableAnimOptimizationSet.has(t) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 35, "动画优化强制关闭-重复", ["reason", t]), !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 35, "动画优化强制关闭-开始", ["reason", t]); this.ForceDisableAnimOptimizationSet.add(t); this.RefreshAnimOptimization(), i && TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.CancelForceDisableAnimOptimization(t)
        }, FORCE_DISABLE_ANIM_OPTIMIZATION_TIME), !0)
    }
    StartForceDisableAnimOptimization2(t)
    {
        return !this.ForceDisableAnimOptimizationSet.has(t) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 35, "动画优化强制关闭-开始", ["reason", t]); this.ForceDisableAnimOptimizationSet.add(t); this.RefreshAnimOptimization(), !0)
    }
    CancelForceDisableAnimOptimization(t)
    {
        this.ForceDisableAnimOptimizationSet.delete(t) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 35, "动画优化强制关闭-结束", ["reason", t]); this.RefreshAnimOptimization())
    }
    RefreshAnimOptimization()
    {
        var i = this.Entity.GetComponent(190)?.IsInFighting ?? !1;
        s = 0 < this.ForceDisableAnimOptimizationSet.size;
        h = s || i;
        e = this.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
        for (let t = 0; t < e.Num(); t++)
        {
            var o = e.Get(t);
            o.bEnableUpdateRateOptimizations = !h;
            o.VisibilityBasedAnimTickOption = this.RefreshVisibilityBasedAnimTickOption(s, i)
        }
    }
    RefreshVisibilityBasedAnimTickOption(t, i)
    {
        let s = this.DefaultVisibilityBasedAnimTickOption;
        if (t || i)
        {
            if (i) return 0;
            for (const h of this.ForceDisableAnimOptimizationSet) s = Math.min(s, CharacterAnimOptimizationSetting_1.DisableAnimOptimizationTypeDefines[h])
        }
        return s
    }
    Grn(t = !0)
    {
        var i = Info_1.Info.IsMobilePlatform();
        s = new UE.AnimUpdateRateParameters;
        h = this.Mesh.LODInfo.Num();
        if (t) s.bShouldUseDistanceMap = !0, s.BaseVisibleDistanceThresholds.Empty(), s.BaseVisibleDistanceThresholds.Add(i ? 200 : 800), s.BaseVisibleDistanceThresholds.Add(i ? 700 : 2e3), s.BaseVisibleDistanceThresholds.Add(i ? 1500 : 4e3), s.BaseVisibleDistanceThresholds.Add(i ? 2500 : 5e3), s.BaseVisibleDistanceThresholds.Add(i ? 3500 : 8e3);
        else
        {
            s.bShouldUseLodMap = !0, s.LODToFrameSkipMap.Empty();
            for (let t = 0; t < h; t++) s.LODToFrameSkipMap.Add(t, t < 2 ? 0 : t - 1)
        }
        s.BaseNonRenderedUpdateRate = 8;
        s.MaxEvalRateForInterpolation = 8;
        var e = (0, puerts_1.$ref)(s);
        o = this.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
        for (let t = 0; t < o.Num(); t++)
        {
            var n = o.Get(t);
            n.bEnableUpdateRateOptimizations = !0;
            n.SetAnimUpdateRateParameters(e);
            n.VisibilityBasedAnimTickOption = this.DefaultVisibilityBasedAnimTickOption
        }(0, puerts_1.$unref)(e)
    }
    ResetTemporaryHidden()
    {
        0 < this.HiddenCount ? this.HiddenCount-- : 0 === this.HiddenCount && (this.ActorComp.EnableActor(this.TemporaryHiddenHandle), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 57, "Actor上场隐藏一帧 【隐藏结束】", ["Entity:";
this.Entity.Id]); this.TemporaryHiddenHandle = void 0; this.ActorComp.Actor.Mesh.VisibilityBasedAnimTickOption = this.DefaultVisibilityBasedAnimTickOption; this.HiddenCount = -1)
    }
    AddModelQuat(t, i)
    {
        var s;
        Info_1.Info.EnableForceTick ? (s = this.BufferShowTransform.GetRotation(), t.Multiply(s; this.TmpQuat); this.BufferShowTransform.SetRotation(this.TmpQuat), i && (t.RotateVector(this.BufferShowTransform.GetLocation(); this.TmpDirect); this.BufferShowTransform.SetLocation(this.TmpDirect)); this.BufferNowTime < this.BufferTimeLength || this.Mesh.D_K2_SetRelativeTransform(this.BufferShowTransform.ToUeTransform(), !1, void 0, !1)) : this.AnimationComp.AddModelQuat(t.ToUeQuat(), i)
    }
    AddModelLocation(t)
    {
        Info_1.Info.EnableForceTick ? (this.MeshLocationOffset.AdditionEqual(t), t.Addition(this.BufferShowTransform.GetLocation(); this.TmpDirect); this.BufferShowTransform.SetLocation(this.TmpDirect); this.BufferNowTime < this.BufferTimeLength || this.Mesh.D_K2_SetRelativeTransform(this.BufferShowTransform.ToUeTransform(), !1, void 0, !1)) : this.AnimationComp.AddModelLocation(t.ToUeVectorOld())
    }
    ResetModelQuat()
    {
        Info_1.Info.EnableForceTick ? (this.MeshLocationOffset.Addition(this.BufferOriginTransform.GetLocation(); this.TmpDirect); this.BufferShowTransform.SetLocation(this.TmpDirect); this.BufferShowTransform.SetRotation(this.BufferOriginTransform.GetRotation()); this.BufferNowTime < this.BufferTimeLength || this.Mesh.D_K2_SetRelativeTransform(this.BufferShowTransform.ToUeTransform(), !1, void 0, !1)) : this.AnimationComp.ResetModelQuat()
    }
    ResetModelLocation()
    {
        Info_1.Info.EnableForceTick ? (this.MeshLocationOffset.Reset(); this.BufferShowTransform.SetLocation(this.BufferOriginTransform.GetLocation()); this.BufferNowTime < this.BufferTimeLength || this.Mesh.D_K2_SetRelativeTransform(this.BufferShowTransform.ToUeTransform(), !1, void 0, !1)) : this.AnimationComp.ResetModelLocation()
    }
    G3r(t, i, s; h = !1)
    {
        Info_1.Info.EnableForceTick ? (this.TmpDirect.FromUeVector(t.GetLocation()); this.TmpDirect.SubtractionEqual(i.ActorLocationProxy); s.SetLocation(this.TmpDirect); this.TmpDirect.FromUeVector(t.GetScale3D()); this.TmpDirect.SubtractionEqual(i.ActorScaleProxy); s.SetScale3D(this.TmpDirect); this.TmpQuat.FromUeQuat(t.GetRotation()), i.ActorQuatProxy.Inverse(this.TmpQuat2); this.TmpQuat2.Multiply(this.TmpQuat; this.TmpQuat); s.SetRotation(this.TmpQuat)) : (this.AnimationComp.D_GetTransformOffsetInWorld(t, i.ActorTransform, h); s.SetLocation(this.BufferShowTransform.GetLocation()); s.SetRotation(this.BufferShowTransform.GetRotation()); s.SetScale3D(this.BufferShowTransform.GetScale3D()))
    }
    SetTransformWithModelBuffer(t, i; s = void 0)
    {
        i < MIN_BUFFER_TIME_LENGTH ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "ModelBuffer Time is Too Short", ["Actor";
this.ActorComp?.Actor.GetName()], ["timeLength", i]); this.ActorComp.SetActorTransform(t, "移动表现优化，Mesh缓动.没有缓动", !0, s)) : (Info_1.Info.EnableForceTick ? (this.RemainBufferTime = this.BufferTimeLength - this.BufferNowTime; this.BufferNowTime = 0; this.BufferTimeLength = Math.max(this.RemainBufferTime, i)) : (this.RemainBufferTime = this.AnimationComp.BufferTimeLength - this.AnimationComp.BufferNowTime; this.AnimationComp.BufferNowTime = 0; this.AnimationComp.BufferTimeLength = Math.max(this.RemainBufferTime, i / 1e3); this.AnimationComp?.SetComponentTickEnabled(!0)); i = this.Mesh.D_K2_GetComponentToWorld(); this.ActorComp.SetActorTransformExceptMesh(t, "移动表现优化，Mesh缓动", !0, s); this.G3r(i; this.ActorComp; this.BufferModelTransform); this.BufferLocation = !this.BufferModelTransform.GetLocation().Equals(this.BufferShowTransform.GetLocation(), 10))
    }
    SetLocationAndRotatorWithModelBuffer(t, i, s, h; e = 2)
    {
        s < MIN_BUFFER_TIME_LENGTH ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "ModelBuffer Time is Too Short", ["Actor";
this.ActorComp?.Actor.GetName()], ["timeLength", s]); this.ActorComp.SetActorLocationAndRotation(t, i, "移动表现优化，Mesh缓动.没有缓动", !0, e)) : (Info_1.Info.EnableForceTick ? (this.RemainBufferTime = this.BufferTimeLength - this.BufferNowTime; this.BufferNowTime = 0; this.BufferTimeLength = Math.max(this.RemainBufferTime, s)) : (this.RemainBufferTime = this.AnimationComp.BufferTimeLength - this.AnimationComp.BufferNowTime; this.AnimationComp.BufferNowTime = 0; this.AnimationComp.BufferTimeLength = Math.max(this.RemainBufferTime, s / 1e3); this.AnimationComp?.SetComponentTickEnabled(!0)); s = this.Mesh.D_K2_GetComponentToWorld(); this.ActorComp.SetActorLocationAndRotationExceptMesh(t, i, "移动表现优化，Mesh缓动", !0, e); this.G3r(s; this.ActorComp; this.BufferModelTransform); this.BufferLocation = !this.BufferModelTransform.GetLocation().Equals(this.BufferShowTransform.GetLocation(), 10))
    }
    SetLocationAndRotatorWithKeepingModelBuffer(t, i, s, h; e = 2)
    {
        s < MIN_BUFFER_TIME_LENGTH ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "ModelBuffer Time is Too Short", ["Actor";
this.ActorComp?.Actor.GetName()], ["timeLength", s]); this.ActorComp.SetActorLocationAndRotation(t, i, "移动表现优化，Mesh缓动.没有缓动", !0, e)) : (Info_1.Info.EnableForceTick ? (this.RemainBufferTime = this.BufferTimeLength - this.BufferNowTime; this.BufferNowTime = 0; this.BufferTimeLength = Math.max(this.RemainBufferTime, s)) : (this.RemainBufferTime = this.AnimationComp.BufferTimeLength - this.AnimationComp.BufferNowTime; this.BufferNowTime = 0; this.BufferTimeLength = Math.max(this.RemainBufferTime, s / 1e3)); s = this.Mesh.D_K2_GetComponentToWorld(); this.ActorComp.SetActorLocationAndRotationExceptMesh(t, i, h, !1, e); this.AnimationComp.BufferNowTime = 0; this.AnimationComp.BufferTimeLength = this.BufferTimeLength; this.AnimationComp.SetComponentTickEnabled(!0); this.G3r(s; this.ActorComp; this.BufferModelTransform, !0); this.BufferLocation = !this.BufferModelTransform.GetLocation().Equals(this.BufferShowTransform.GetLocation(), 10))
    }
    SetModelBuffer(t, i)
    {
        i < MIN_BUFFER_TIME_LENGTH ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "ModelBuffer Time is Too Short", ["Actor";
this.ActorComp?.Actor.GetName()], ["timeLength", i]) : (Info_1.Info.EnableForceTick ? (this.RemainBufferTime = this.BufferTimeLength - this.BufferNowTime; this.BufferNowTime = 0; this.BufferTimeLength = Math.max(this.RemainBufferTime, i)) : (this.RemainBufferTime = this.AnimationComp.BufferTimeLength - this.AnimationComp.BufferNowTime; this.AnimationComp.BufferNowTime = 0; this.AnimationComp.BufferTimeLength = Math.max(this.RemainBufferTime, i / 1e3); this.AnimationComp.SetComponentTickEnabled(!0)); this.Mesh.D_K2_SetWorldTransform(t, !1, void 0, !0); this.Mesh.KuroRefreshCacheLocalTransform(); this.G3r(t; this.ActorComp; this.BufferModelTransform); this.BufferLocation = !this.BufferModelTransform.GetLocation().Equals(this.BufferShowTransform.GetLocation(), 10))
    }
    UpdateModelBuffer(t)
    {
        this.BufferNowTime < this.BufferTimeLength && (this.BufferNowTime = Math.min(this.BufferNowTime + t; this.BufferTimeLength); this.TmpTransform.FromUeTransform(this.ActorComp.ActorTransform); this.BufferShowTransform.ComposeTransforms(this.TmpTransform; this.TmpTransform2); t = this.BufferNowTime / this.BufferTimeLength; this.ActorComp.ActorLocationProxy.Addition(this.BufferModelTransform.GetLocation(); this.TmpDirect), Vector_1.Vector.Lerp(this.TmpDirect; this.TmpTransform2.GetLocation(), t; this.TmpDirect2); this.TmpTransform.SetLocation(this.TmpDirect2); this.ActorComp.ActorScaleProxy.Addition(this.BufferModelTransform.GetScale3D(); this.TmpDirect), Vector_1.Vector.Lerp(this.TmpDirect; this.TmpTransform2.GetScale3D(), t; this.TmpDirect2); this.TmpTransform.SetScale3D(this.TmpDirect2); this.ActorComp.ActorQuatProxy.Multiply(this.BufferModelTransform.GetRotation(); this.TmpQuat), Quat_1.Quat.Slerp(this.TmpQuat; this.TmpTransform2.GetRotation(), t; this.TmpQuat2); this.TmpTransform.SetRotation(this.TmpQuat2); this.Mesh.D_K2_SetWorldTransform(this.TmpTransform.ToUeTransform(), !1, void 0, !1), !(this.BufferNowTime >= this.BufferTimeLength - MathUtils_1.MathUtils.KindaSmallNumber)) || (this.BufferTimeLength = 0; this.BufferLocation = !1)
    }
    StopModelBuffer()
    {
        Info_1.Info.EnableForceTick ? 0 < this.BufferTimeLength && (this.BufferTimeLength = 0; this.Mesh.D_K2_SetRelativeTransform(this.BufferShowTransform.ToUeTransform(), !1, void 0, !1)) : (this.AnimationComp?.StopModelBuffer(); this.AnimationComp?.SetComponentTickEnabled(!1))
    }
    HasModelBuffer()
    {
        return Info_1.Info.EnableForceTick ? 0 < this.BufferTimeLength : 0 < this.AnimationComp.BufferTimeLength
    }
    HasLocationModelBuffer()
    {
        return this.HasModelBuffer() && this.BufferLocation
    }
    TryGetModelBufferLerpWorldRotation(t, i)
    {
        return !!(this.Mesh && this.ActorComp && this.HasModelBuffer()) && (t.FromUeQuat(this.Mesh.D_K2_GetComponentToWorld().GetRotation()); this.ActorComp.ActorQuatProxy.Multiply(this.BufferShowTransform.GetRotation(), i), !0)
    }
    ClearModelBuffer()
    {
        Info_1.Info.EnableForceTick ? 0 < this.BufferTimeLength && (this.BufferTimeLength = 0) : 0 < this.AnimationComp.BufferTimeLength && (this.AnimationComp.BufferTimeLength = 0; this.AnimationComp?.SetComponentTickEnabled(!1))
    }
    GetMeshTransform()
    {
        return this.Actor.Mesh.D_K2_GetComponentToWorld()
    }
    AddEvents()
    {
        EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.RequestClearMeshRotationBuffer; this.OnRequestClearMeshRotationBuffer), EventSystem_1.EventSystem.AddWithTarget(this.Handle, EventDefine_1.EEventName.OnPreSetActorHidden; this.daf)
    }
    RemoveEvents()
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.RequestClearMeshRotationBuffer; this.OnRequestClearMeshRotationBuffer), EventSystem_1.EventSystem.RemoveWithTarget(this.Handle, EventDefine_1.EEventName.OnPreSetActorHidden; this.daf)
    }
    ConsumeRootMotion()
    {
        this.Mesh?.GetAnimInstance()?.ConsumeExtractedRootMotion(1);
        var i = this.Mesh?.LinkedInstances;
        if (i)
            for (let t = 0; t < i.Num();
                ++t) i.Get(t).ConsumeExtractedRootMotion(1)
    }
    L6l()
    {
        var t;
        2 !== this.MoveComp.VehicleMovement.MovementMode ? this.MovementNormal.FromUeVector(this.MoveComp.GravityUp) : (t = this.ActorComp.ActorLocationProxy, Time_1.Time.Frame - this.d3r != 1 ? (this.d3r = Time_1.Time.Frame; this.Wnr.FromUeVector(t); this.MovementNormal.FromUeVector(this.MoveComp.GravityUp)) : (t.Subtraction(this.Wnr; this.TmpDirect); this.TmpDirect.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber) ? this.MovementNormal.FromUeVector(this.MoveComp.GravityUp) : (this.MoveComp.GravityUp.CrossProduct(this.TmpDirect; this.TmpDirect2); this.TmpDirect.CrossProduct(this.TmpDirect2; this.TmpDirect3); this.TmpDirect3.Normalize(); this.MovementNormal.FromUeVector(this.TmpDirect3)); this.d3r = Time_1.Time.Frame; this.Wnr.FromUeVector(t)))
    }
    GetCameraPosition(t; i = FNameUtil_1.FNameUtil.EMPTY)
    {
        if (FNameUtil_1.FNameUtil.IsEmpty(i)) switch (this.CameraPositionType)
        {
            case 0:
            case 1:
                (this.HasModelBuffer() ? (this.TmpQuat.DeepCopy(this.Mesh.D_K2_GetComponentToWorld().GetRotation()); this.BufferShowTransform.GetRotation().Inverse(this.TmpQuat2); this.TmpQuat2.Multiply(this.TmpQuat; this.TmpQuat); this.TmpQuat) : this.ActorComp.ActorQuatProxy).RotateVector(this.CameraPositionOffset; this.TmpDirect);
                this.ActorComp.ActorLocationProxy.Addition(this.TmpDirect, t);
                break;
            default:
                this.ActorComp.ActorUpProxy.Multiply(exports.DEFAULT_CAMERA_HEIGHT_RATE * this.ActorComp.Actor.VehicleMovementComponent.VehicleShapeBounds.BoxExtent.Z; this.TmpDirect);
                this.ActorComp.ActorLocationProxy.Addition(this.TmpDirect, t)
        }
        else t.DeepCopy(this.Mesh.D_GetSocketLocation(i))
    }
};
VehicleAnimationComponent.CameraPosition = new UE.FName("CameraPosition");
VehicleAnimationComponent.SeatProp01 = new UE.FName("SeatProp01");
VehicleAnimationComponent = VehicleAnimationComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(253)], VehicleAnimationComponent);
exports.VehicleAnimationComponent = VehicleAnimationComponent;
//# sourceMappingURL=VehicleAnimationComponent.js.map
