"use strict";
var BaseAnimationComponent_1;
__decorate = this && this.__decorate || function (t, i, e, s)
{
    var h;
    a = arguments.length;
    n = a < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, e, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(h = t[r]) && (n = (a < 3 ? h(n) : 3 < a ? h(i, e, n) : h(i, e)) || n);
    return 3 < a && n && Object.defineProperty(i, e, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseAnimationComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../GlobalData");
CharacterAnimOptimizationSetting_1 = require("../../../Setting/CharacterAnimOptimizationSetting");
CharacterNameDefines_1 = require("../CharacterNameDefines");
MontageManager_1 = require("./Anim/MontageManager");
SPLIT_LINE = -90;
FORCE_DISABLE_ANIM_OPTIMIZATION_TIME = 100;
animAssetsSetRef = (0, puerts_1.$ref)(UE.NewSet(UE.AnimationAsset));
RUN_F = "Run_F";
RUN_POSE_F = "Run_Pose_F";
WALK_F = "Walk_F";
WALK_POSE_F = "Walk_Pose_F";
xAngleLimits = [-31 * MathUtils_1.MathUtils.DegToRad, 31 * MathUtils_1.MathUtils.DegToRad];
yAngleLimits = [-18 * MathUtils_1.MathUtils.DegToRad, 31 * MathUtils_1.MathUtils.DegToRad];
let BaseAnimationComponent = BaseAnimationComponent_1 = class BaseAnimationComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Actor = void 0;
        this.Mesh = void 0;
        this.ActorComp = void 0;
        this.SightTargetItemId = 0;
        this.SightTargetPoint = void 0;
        this.SightTargetActor = void 0;
        this.HeadBaseYaw = 0;
        this.HeadBaseYawBuffer = 0;
        this.EnableSightDirectInternal = !1;
        this.IgnoreMontageBlinkCurve = !1;
        this.DisableBlink = !1;
        this.DisableHumanIk = !1;
        this.R2r = [...xAngleLimits];
        this.U2r = [...yAngleLimits];
        this.nh0 = [...xAngleLimits];
        this.sh0 = [...yAngleLimits];
        this.NoLimitForXAngle = !1;
        this.SightDirect = Vector_1.Vector.Create();
        this.LookAtBlendSpaceVector2D = Vector2D_1.Vector2D.Create();
        this.EnableBlendSpaceLookAtInner = !1;
        this.b0a = -1;
        this.f3r = !1;
        this.SightDirect2 = Vector_1.Vector.Create();
        this.SightDirectIsEqual = !0;
        this.ShellAnimInstanceInternal = void 0;
        this.MainAnimInstanceInternal = void 0;
        this.SpecialAnimInstanceInternal = void 0;
        this.IsPlayer = !1;
        this.ForceDisableAnimOptimizationSet = new Set;
        this.DefaultVisibilityBasedAnimTickOption = 3;
        this.DIv = new Map;
        this.NoUpdateMeshes = void 0;
        this.CurMontageTimerHandle = void 0
    }
    static get Dependencies()
    {
        return [2, 0]
    }
    GetSkeleton()
    {
        return this.Mesh?.SkeletalMesh?.Skeleton
    }
    get EnableSightDirect()
    {
        return this.EnableSightDirectInternal
    }
    set EnableSightDirect(t)
    {
        this.EnableSightDirectInternal === t || (this.EnableSightDirectInternal = t) || (this.SightDirect.DeepCopy(Vector_1.Vector.RightVectorProxy); this.SightDirect2.DeepCopy(Vector_1.Vector.RightVectorProxy); this.SightDirectIsEqual = !0)
    }
    get EnableBlendSpaceLookAt()
    {
        return this.EnableBlendSpaceLookAtInner
    }
    get HasKuroRootMotion()
    {
        return !!this.ShellAnimInstance && (this.b0a !== Time_1.Time.Frame && (this.f3r = this.ShellAnimInstance.HasKuroRootMotionAnim(); this.b0a = Time_1.Time.Frame); this.f3r)
    }
    get ShellAnimInstance()
    {
        return this.ShellAnimInstanceInternal
    }
    get MainAnimInstance()
    {
        return this.MainAnimInstanceInternal
    }
    get SpecialAnimInstance()
    {
        return this.SpecialAnimInstanceInternal
    }
    get MontageManager()
    {
        return this.GetMontageManager()
    }
    GetMontageManager(t = 0)
    {
        let i = this.DIv.get(t);
        return i || ((i = new MontageManager_1.MontageManager).Init(this, t); this.DIv.set(t, i)), i
    }
    FindGroupByMontageHandleId(t)
    {
        for (var [i, e] of this.DIv)
            if (e.IsMontagePlaying(t)) return i
    }
    StopMontageByHandleId(i)
    {
        this.DIv.forEach(t =>
        {
            t.StopMontage(i)
        })
    }
    ClearCallbackByHandleId(i)
    {
        this.DIv.forEach(t =>
        {
            t.ClearCallback(i)
        })
    }
    OnInit()
    {
        return this.R2r = [...xAngleLimits];
        this.U2r = [...yAngleLimits];
        this.nh0 = [...xAngleLimits];
        this.sh0 = [...yAngleLimits];
        this.GetMontageManager(0), !0
    }
    OnClear()
    {
        return this.DIv.forEach(t =>
        {
            t.Clear()
        });
        this.DIv.clear();
        this.NoUpdateMeshes?.clear(), !0
    }
    OnEnable()
    {
        EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.AnimCompActiveStateChange, !0)
    }
    OnDisable(t)
    {
        EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.AnimCompActiveStateChange, !1)
    }
    SetSightLimit(t, i; e = !1)
    {
        this.R2r = [t[0] * MathUtils_1.MathUtils.DegToRad, t[1] * MathUtils_1.MathUtils.DegToRad];
        this.U2r = [i[0] * MathUtils_1.MathUtils.DegToRad, i[1] * MathUtils_1.MathUtils.DegToRad], e && (this.nh0[0] = this.R2r[0]; this.nh0[1] = this.R2r[1]; this.sh0[0] = this.U2r[0]; this.sh0[1] = this.U2r[1]);
        this.NoLimitForXAngle = this.R2r[0] <= -Math.PI && this.R2r[1] >= Math.PI
    }
    GetSightLimit()
    {
        return [[this.R2r[0] * MathUtils_1.MathUtils.RadToDeg;
this.R2r[1] * MathUtils_1.MathUtils.RadToDeg], [this.U2r[0] * MathUtils_1.MathUtils.RadToDeg;
this.U2r[1] * MathUtils_1.MathUtils.RadToDeg]]
    }
    GetDefaultSightLimit()
    {
        return [[this.nh0[0] * MathUtils_1.MathUtils.RadToDeg;
this.nh0[1] * MathUtils_1.MathUtils.RadToDeg], [this.sh0[0] * MathUtils_1.MathUtils.RadToDeg;
this.sh0[1] * MathUtils_1.MathUtils.RadToDeg]]
    }
    ResetSightLimit()
    {
        this.R2r[0] = this.nh0[0];
        this.R2r[1] = this.nh0[1];
        this.U2r[0] = this.sh0[0];
        this.U2r[1] = this.sh0[1]
    }
    SetHeadBaseYaw(t)
    {
        this.HeadBaseYaw = MathUtils_1.MathUtils.WrapAngle(t)
    }
    SetSightTargetItem(t)
    {
        this.SightTargetPoint = void 0;
        this.SightTargetActor = void 0;
        this.SightTargetItemId = t ? t.Entity.Id : 0
    }
    GetSightTargetItem()
    {
        var t;
        if (this.SightTargetItemId) return (t = EntitySystem_1.EntitySystem.GetComponent(this.SightTargetItemId, 1)) || (this.SightTargetItemId = 0), t
    }
    SetSightTargetPoint(t)
    {
        this.SightTargetItemId = 0;
        this.SightTargetActor = void 0;
        this.SightTargetPoint = t
    }
    GetSightTargetPoint()
    {
        return this.SightTargetPoint
    }
    SetSightTargetActor(t)
    {
        this.SightTargetPoint = void 0;
        this.SightTargetItemId = 0;
        this.SightTargetActor = t?.IsValid() ? t : void 0
    }
    GetSightTargetActor()
    {
        if (this.SightTargetActor?.IsValid()) return this.SightTargetActor;
        this.SightTargetActor = void 0
    }
    GetSightDirect()
    {
        return this.SightDirect.ToUeVectorOld()
    }
    GetHeadBaseYawBuffer()
    {
        return this.HeadBaseYawBuffer
    }
    GetTsSightDirect()
    {
        return this.SightDirect
    }
    GetWorldSightDirect(t)
    {
        return this.Mesh ? (BaseAnimationComponent_1.Cfy.FromUeQuat(this.Mesh.K2_GetComponentQuaternion()), BaseAnimationComponent_1.Cfy.RotateVector(this.SightDirect, t)) : t.DeepCopy(this.SightDirect), t
    }
    GetWorldDefaultSightDirect(t)
    {
        return this.Mesh ? (BaseAnimationComponent_1.Cfy.FromUeQuat(this.Mesh.K2_GetComponentQuaternion()), BaseAnimationComponent_1.Cfy.RotateVector(Vector_1.Vector.RightVectorProxy, t)) : t.DeepCopy(Vector_1.Vector.RightVectorProxy), t
    }
    GetBoneWorldLocation(t, i)
    {
        return this.Mesh && i.FromUeVector(this.Mesh.D_GetSocketLocation(t)), i
    }
    GetTsLookAt()
    {
        return this.LookAtBlendSpaceVector2D
    }
    GetMontageResPathByName(t)
    {
        return !t || t.includes("/") ? t : this.ActorComp.ModelResPath && 0 < this.ActorComp.ModelResPath.length ? this.ActorComp.ModelResPath + `/${t}.` + t : void 0
    }
    CheckNpcAnimationAssets()
    {
        if (GlobalData_1.GlobalData.IsPlayInEditor && this.ActorComp?.Valid && 1 !== this.Mesh.AnimationMode && this.ActorComp.CreatureData.GetEntityType() === Protocol_1.Aki.Protocol.kks.sDS)
        {
            var t = this.MainAnimInstance;
            if (t?.IsValid())
            {
                (0, puerts_1.$unref)(animAssetsSetRef).Empty(), UE.KuroStaticLibrary.GetAnimAssetsByAnimInstance(t, animAssetsSetRef);
                var i = (0, puerts_1.$unref)(animAssetsSetRef);
                if (0 !== i.Num())
                    for (let t = 0; t < i.Num();
                        ++t)
                    {
                        var e;
                        s = i.Get(t);
                        s.IsA(UE.AnimSequence.StaticClass()) && ((e = (s = s).GetName()).includes(RUN_F) || e.includes(RUN_POSE_F) || e.includes(WALK_F) || e.includes(WALK_POSE_F)) && s.bEnableRootMotion && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Pawn", 30, "Npc移动相关动画资源错误使用了RootMotion", ["AssetName";
this.ActorComp.Actor.GetName()], ["AnimName", e])
                    }
            }
        }
    }
    GetAnimInstanceFromMesh()
    {
        this.Vwr();
        this.ShellAnimInstanceInternal = this.Mesh.GetAnimInstance();
        this.MainAnimInstanceInternal = this.Mesh.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE);
        this.MainAnimInstanceInternal || (this.MainAnimInstanceInternal = this.ShellAnimInstanceInternal);
        this.SpecialAnimInstanceInternal = this.Mesh.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_SPECIAL)
    }
    StartAnimInstance()
    {
        this.MainAnimInstanceInternal instanceof UE.KuroAnimInstance && this.MainAnimInstanceInternal.OnComponentStart();
        this.SpecialAnimInstanceInternal && this.SpecialAnimInstanceInternal instanceof UE.KuroAnimInstance && this.SpecialAnimInstanceInternal.OnComponentStart();
        this.A2r()
    }
    ClampSightDirect(t, i)
    {
        var e = t.Z / t.Size();
        s = MathUtils_1.MathUtils.Clamp(Math.asin(e); this.U2r[0]; this.U2r[1]);
        e = Math.sin(s);
        s = Math.cos(s);
        h = t.Y;
        t = -t.X;
        a = Math.abs(h) > MathUtils_1.MathUtils.KindaSmallNumber || Math.abs(t) > MathUtils_1.MathUtils.KindaSmallNumber ? MathUtils_1.MathUtils.Clamp(Math.atan2(t, h); this.R2r[0]; this.R2r[1]) : 0;
        h = Math.cos(a) * s;
        t = Math.sin(a) * s;
        i.X = -t;
        i.Y = h;
        i.Z = e
    }
    A2r()
    {
        var i = this.ActorComp.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
        for (let t = 0; t < i.Num();
            ++t)
        {
            var e;
            s = i.Get(t);
            s instanceof UE.SkeletalMeshComponent && ((e = s.GetAnimInstance()) && e instanceof UE.KuroAnimInstance && e !== this.MainAnimInstance && e.OnComponentStart(); e = s.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE)) && e instanceof UE.KuroAnimInstance && e !== this.MainAnimInstance && e.OnComponentStart()
        }
    }
    Vwr()
    {
        this.Actor.Mesh.GetLinkedAnimGraphInstanceByTag(FNameUtil_1.FNameUtil.NONE) && Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "检测出该Actor有空的动画LinkGraph节点,将会影响同步,GAS等功能,请找对应策划修复", ["Actor";
this.ActorComp.Owner.GetName()], ["AnimInstance";
this.Actor.Mesh.GetAnimInstance()?.GetName()])
    }
    static LerpDirect2dByMaxAngle(t, i, e, s; h = !1)
    {
        let a = MathUtils_1.MathUtils.GetAngleByVector2D(t);
        n = (a < SPLIT_LINE && (a += 360), MathUtils_1.MathUtils.GetAngleByVector2D(i));
        n < SPLIT_LINE && (n += 360);
        t = Math.asin(t.Z) * MathUtils_1.MathUtils.RadToDeg;
        i = Math.asin(i.Z) * MathUtils_1.MathUtils.RadToDeg;
        let r = n - a;
        o = (h && (180 < r ? r -= 360 : r < -180 && (r += 360)), i - t);
        h = Math.sqrt(r * r + o * o), e < h && (r *= e / h, o *= e / h);
        i = a + r, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "AngleOffset Final", ["resultAngle", i]);
        e = t + o;
        h = e * MathUtils_1.MathUtils.DegToRad;
        s.Z = Math.sin(h);
        t = Math.cos(h);
        s.X = Math.cos(i * MathUtils_1.MathUtils.DegToRad) * t;
        s.Y = Math.sin(i * MathUtils_1.MathUtils.DegToRad) * t
    }
    static LerpVector2dByAlpha(t, i, e, s; h = !1)
    {
        let a = MathUtils_1.MathUtils.GetAngleByVector2D(t);
        n = (a < SPLIT_LINE && (a += 360), MathUtils_1.MathUtils.GetAngleByVector2D(i));
        n < SPLIT_LINE && (n += 360);
        t = Math.asin(t.Z) * MathUtils_1.MathUtils.RadToDeg;
        i = Math.asin(i.Z) * MathUtils_1.MathUtils.RadToDeg;
        let r = n - a;
        h && (180 < r ? r -= 360 : r < -180 && (r += 360));
        h = i - t, r *= e, h *= e;
        i = a + r;
        e = (t + h) * MathUtils_1.MathUtils.DegToRad;
        s.Z = Math.sin(e);
        t = Math.cos(e);
        s.X = Math.cos(i * MathUtils_1.MathUtils.DegToRad) * t;
        s.Y = Math.sin(i * MathUtils_1.MathUtils.DegToRad) * t
    }
    InitBaseInfo()
    {}
    GetAnimDefaultTickOption()
    {
        return this.DefaultVisibilityBasedAnimTickOption
    }
    StartForceDisableAnimOptimization(t; i = !0)
    {
        return this.ForceDisableAnimOptimizationSet.has(t) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 36, "动画优化强制关闭-重复", ["reason", t]), !1) : (this.ForceDisableAnimOptimizationSet.add(t); this.RefreshAnimOptimization(), i && TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.CancelForceDisableAnimOptimization(t)
        }, FORCE_DISABLE_ANIM_OPTIMIZATION_TIME), !0)
    }
    StartForceDisableAnimOptimization2(t)
    {
        return !this.ForceDisableAnimOptimizationSet.has(t) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 36, "动画优化强制关闭-开始", ["reason", t]); this.ForceDisableAnimOptimizationSet.add(t); this.RefreshAnimOptimization(), !0)
    }
    CancelForceDisableAnimOptimization(t)
    {
        this.ForceDisableAnimOptimizationSet.delete(t) && this.RefreshAnimOptimization()
    }
    RefreshAnimOptimization()
    {
        if (this.Actor)
        {
            var t = this.Entity.GetComponent(194)?.IsInFighting ?? !1;
            i = 0 < this.ForceDisableAnimOptimizationSet.size;
            e = i || t;
            s = this.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
            h = this.RefreshVisibilityBasedAnimTickOption(i, t);
            for (let t = 0; t < s.Num(); t++)
            {
                var a = s.Get(t);
                a.bEnableUpdateRateOptimizations = !e;
                this.NoUpdateMeshes?.has(a) ? a.VisibilityBasedAnimTickOption = 3 : a.VisibilityBasedAnimTickOption = h
            }
        }
    }
    SetNoUpdateMeshes(t)
    {
        this.NoUpdateMeshes ? this.NoUpdateMeshes.clear() : this.NoUpdateMeshes = new Set;
        for (const i of t) this.NoUpdateMeshes.add(i);
        this.RefreshAnimOptimization()
    }
    RefreshVisibilityBasedAnimTickOption(t, i)
    {
        let e = this.DefaultVisibilityBasedAnimTickOption;
        if (t || i)
        {
            if (i) return 0;
            for (const s of this.ForceDisableAnimOptimizationSet) e = Math.min(e, CharacterAnimOptimizationSetting_1.DisableAnimOptimizationTypeDefines[s])
        }
        return e
    }
    UpdateLoopState(s, t)
    {
        if (void 0 !== t)
        {
            let i = !1;
            e = !1;
            for (let t = 0; t < s.CompositeSections.Num(); t++)
            {
                var h = s.CompositeSections.Get(t);
                if (h.SectionName.op_Equality(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION))
                {
                    i = !0;
                    break
                }
                if (h.SectionName.op_Equality(CharacterNameDefines_1.CharacterNameDefines.DEFAULT_SECTION_NAME))
                {
                    e = !0;
                    break
                }
            }
            t ? i ? this.MainAnimInstance.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, s) : e && this.MainAnimInstance.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.DEFAULT_SECTION_NAME, CharacterNameDefines_1.CharacterNameDefines.DEFAULT_SECTION_NAME, s) : i ? this.MainAnimInstance.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, CharacterNameDefines_1.CharacterNameDefines.END_SECTION, s) : e && this.MainAnimInstance.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.DEFAULT_SECTION_NAME, CharacterNameDefines_1.CharacterNameDefines.NULL_SECTION, s)
        }
    }
    StopMontageForLoopState(t; i = !0)
    {
        var e = t.CompositeSections;
        s = e.Num();
        let h = !1;
        for (let t = 0; t < s; t++)
            if (e.Get(t).SectionName.op_Equality(CharacterNameDefines_1.CharacterNameDefines.END_SECTION))
            {
                h = !0;
                break
            } h ? this.MainAnimInstance.Montage_GetCurrentSection().op_Equality(CharacterNameDefines_1.CharacterNameDefines.END_SECTION) || this.MainAnimInstance.Montage_JumpToSection(CharacterNameDefines_1.CharacterNameDefines.END_SECTION, t) : i ? this.MainAnimInstance.Montage_Stop(.5, t) : this.UpdateLoopState(t, !1)
    }
    OnTick(t)
    {
        for (var [, i] of this.DIv) i.OnTick(t)
    }
};
BaseAnimationComponent.Cfy = Quat_1.Quat.Create();
BaseAnimationComponent = BaseAnimationComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(50)], BaseAnimationComponent);
exports.BaseAnimationComponent = BaseAnimationComponent;
//# sourceMappingURL=BaseAnimationComponent.js.map
