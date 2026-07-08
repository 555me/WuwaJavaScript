"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var a;
    h = arguments.length;
    r = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(a = t[n]) && (r = (h < 3 ? a(r) : 3 < h ? a(e, i, r) : a(e, i)) || r);
    return 3 < h && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseAnimationComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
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
let BaseAnimationComponent = class BaseAnimationComponent extends EntityComponent_1.EntityComponent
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
        this.Ja0 = [...xAngleLimits];
        this.Za0 = [...yAngleLimits];
        this.NoLimitForXAngle = !1;
        this.SightDirect = Vector_1.Vector.Create();
        this.LookAtBlendSpaceVector2D = Vector2D_1.Vector2D.Create();
        this.EnableBlendSpaceLookAtInner = !1;
        this.SightDirect2 = Vector_1.Vector.Create();
        this.SightDirectIsEqual = !0;
        this.MainAnimInstanceInternal = void 0;
        this.SpecialAnimInstanceInternal = void 0;
        this.IsPlayer = !1;
        this.ForceDisableAnimOptimizationSet = new Set;
        this.DefaultVisibilityBasedAnimTickOption = 3;
        this.Hmv = new Map;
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
        let e = this.Hmv.get(t);
        return e || ((e = new MontageManager_1.MontageManager).Init(this, t); this.Hmv.set(t, e)), e
    }
    FindGroupByMontageHandleId(t)
    {
        for (var [e, i] of this.Hmv)
            if (i.IsMontagePlaying(t)) return e
    }
    StopMontageByHandleId(e)
    {
        this.Hmv.forEach(t =>
        {
            t.StopMontage(e)
        })
    }
    ClearCallbackByHandleId(e)
    {
        this.Hmv.forEach(t =>
        {
            t.ClearCallback(e)
        })
    }
    OnInit()
    {
        return this.R2r = [...xAngleLimits];
        this.U2r = [...yAngleLimits];
        this.Ja0 = [...xAngleLimits];
        this.Za0 = [...yAngleLimits];
        this.GetMontageManager(0), !0
    }
    OnClear()
    {
        return this.Hmv.forEach(t =>
        {
            t.Clear()
        });
        this.Hmv.clear();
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
    SetSightLimit(t, e; i = !1)
    {
        this.R2r = [t[0] * MathUtils_1.MathUtils.DegToRad, t[1] * MathUtils_1.MathUtils.DegToRad];
        this.U2r = [e[0] * MathUtils_1.MathUtils.DegToRad, e[1] * MathUtils_1.MathUtils.DegToRad], i && (this.Ja0[0] = this.R2r[0]; this.Ja0[1] = this.R2r[1]; this.Za0[0] = this.U2r[0]; this.Za0[1] = this.U2r[1]);
        this.NoLimitForXAngle = this.R2r[0] <= -Math.PI && this.R2r[1] >= Math.PI
    }
    ResetSightLimit()
    {
        this.R2r[0] = this.Ja0[0];
        this.R2r[1] = this.Ja0[1];
        this.U2r[0] = this.Za0[0];
        this.U2r[1] = this.Za0[1]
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
        if (GlobalData_1.GlobalData.IsPlayInEditor && this.ActorComp?.Valid && 1 !== this.Mesh.AnimationMode && this.ActorComp.CreatureData.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Npc)
        {
            var t = this.MainAnimInstance;
            if (t?.IsValid())
            {
                (0, puerts_1.$unref)(animAssetsSetRef).Empty(), UE.KuroStaticLibrary.GetAnimAssetsByAnimInstance(t, animAssetsSetRef);
                var e = (0, puerts_1.$unref)(animAssetsSetRef);
                if (0 !== e.Num())
                    for (let t = 0; t < e.Num();
                        ++t)
                    {
                        var i;
                        s = e.Get(t);
                        s.IsA(UE.AnimSequence.StaticClass()) && ((i = (s = s).GetName()).includes(RUN_F) || i.includes(RUN_POSE_F) || i.includes(WALK_F) || i.includes(WALK_POSE_F)) && s.bEnableRootMotion && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Pawn", 29, "Npc移动相关动画资源错误使用了RootMotion", ["AssetName";
this.ActorComp.Actor.GetName()], ["AnimName", i])
                    }
            }
        }
    }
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
    ClampSightDirect(t, e)
    {
        var i = t.Z / t.Size();
        s = MathUtils_1.MathUtils.Clamp(Math.asin(i); this.U2r[0]; this.U2r[1]);
        i = Math.sin(s);
        s = Math.cos(s);
        a = t.Y;
        t = -t.X;
        h = Math.abs(a) > MathUtils_1.MathUtils.KindaSmallNumber || Math.abs(t) > MathUtils_1.MathUtils.KindaSmallNumber ? MathUtils_1.MathUtils.Clamp(Math.atan2(t, a); this.R2r[0]; this.R2r[1]) : 0;
        a = Math.cos(h) * s;
        t = Math.sin(h) * s;
        e.X = -t;
        e.Y = a;
        e.Z = i
    }
    A2r()
    {
        var e = this.ActorComp.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
        for (let t = 0; t < e.Num();
            ++t)
        {
            var i;
            s = e.Get(t);
            s instanceof UE.SkeletalMeshComponent && ((i = s.GetAnimInstance()) && i instanceof UE.KuroAnimInstance && i !== this.MainAnimInstance && i.OnComponentStart(); i = s.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE)) && i instanceof UE.KuroAnimInstance && i !== this.MainAnimInstance && i.OnComponentStart()
        }
    }
    Vwr()
    {
        this.Actor.Mesh.GetLinkedAnimGraphInstanceByTag(FNameUtil_1.FNameUtil.NONE) && Log_1.Log.CheckError() && Log_1.Log.Error("Character", 57, "检测出该Actor有空的动画LinkGraph节点,将会影响同步,GAS等功能,请找对应策划修复", ["Actor";
this.ActorComp.Owner.GetName()], ["AnimInstance";
this.Actor.Mesh.GetAnimInstance()?.GetName()])
    }
    static LerpDirect2dByMaxAngle(t, e, i, s; a = !1)
    {
        let h = MathUtils_1.MathUtils.GetAngleByVector2D(t);
        r = (h < SPLIT_LINE && (h += 360), MathUtils_1.MathUtils.GetAngleByVector2D(e));
        r < SPLIT_LINE && (r += 360);
        t = Math.asin(t.Z) * MathUtils_1.MathUtils.RadToDeg;
        e = Math.asin(e.Z) * MathUtils_1.MathUtils.RadToDeg;
        let n = r - h;
        o = (a && (180 < n ? n -= 360 : n < -180 && (n += 360)), e - t);
        a = Math.sqrt(n * n + o * o), i < a && (n *= i / a, o *= i / a);
        e = h + n, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "AngleOffset Final", ["resultAngle", e]);
        i = t + o;
        a = i * MathUtils_1.MathUtils.DegToRad;
        s.Z = Math.sin(a);
        t = Math.cos(a);
        s.X = Math.cos(e * MathUtils_1.MathUtils.DegToRad) * t;
        s.Y = Math.sin(e * MathUtils_1.MathUtils.DegToRad) * t
    }
    static LerpVector2dByAlpha(t, e, i, s; a = !1)
    {
        let h = MathUtils_1.MathUtils.GetAngleByVector2D(t);
        r = (h < SPLIT_LINE && (h += 360), MathUtils_1.MathUtils.GetAngleByVector2D(e));
        r < SPLIT_LINE && (r += 360);
        t = Math.asin(t.Z) * MathUtils_1.MathUtils.RadToDeg;
        e = Math.asin(e.Z) * MathUtils_1.MathUtils.RadToDeg;
        let n = r - h;
        a && (180 < n ? n -= 360 : n < -180 && (n += 360));
        a = e - t, n *= i, a *= i;
        e = h + n;
        i = (t + a) * MathUtils_1.MathUtils.DegToRad;
        s.Z = Math.sin(i);
        t = Math.cos(i);
        s.X = Math.cos(e * MathUtils_1.MathUtils.DegToRad) * t;
        s.Y = Math.sin(e * MathUtils_1.MathUtils.DegToRad) * t
    }
    InitBaseInfo()
    {}
    GetAnimDefaultTickOption()
    {
        return this.DefaultVisibilityBasedAnimTickOption
    }
    StartForceDisableAnimOptimization(t; e = !0)
    {
        return this.ForceDisableAnimOptimizationSet.has(t) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 35, "动画优化强制关闭-重复", ["reason", t]), !1) : (this.ForceDisableAnimOptimizationSet.add(t); this.RefreshAnimOptimization(), e && TimerSystem_1.TimerSystem.Delay(() =>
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
        this.ForceDisableAnimOptimizationSet.delete(t) && this.RefreshAnimOptimization()
    }
    RefreshAnimOptimization()
    {
        if (this.Actor)
        {
            var t = this.Entity.GetComponent(190)?.IsInFighting ?? !1;
            e = 0 < this.ForceDisableAnimOptimizationSet.size;
            i = e || t;
            s = this.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
            a = this.RefreshVisibilityBasedAnimTickOption(e, t);
            for (let t = 0; t < s.Num(); t++)
            {
                var h = s.Get(t);
                h.bEnableUpdateRateOptimizations = !i;
                this.NoUpdateMeshes?.has(h) ? h.VisibilityBasedAnimTickOption = 3 : h.VisibilityBasedAnimTickOption = a
            }
        }
    }
    SetNoUpdateMeshes(t)
    {
        this.NoUpdateMeshes ? this.NoUpdateMeshes.clear() : this.NoUpdateMeshes = new Set;
        for (const e of t) this.NoUpdateMeshes.add(e);
        this.RefreshAnimOptimization()
    }
    RefreshVisibilityBasedAnimTickOption(t, e)
    {
        let i = this.DefaultVisibilityBasedAnimTickOption;
        if (t || e)
        {
            if (e) return 0;
            for (const s of this.ForceDisableAnimOptimizationSet) i = Math.min(i, CharacterAnimOptimizationSetting_1.DisableAnimOptimizationTypeDefines[s])
        }
        return i
    }
    UpdateLoopState(s, t)
    {
        if (void 0 !== t)
        {
            let e = !1;
            i = !1;
            for (let t = 0; t < s.CompositeSections.Num(); t++)
            {
                var a = s.CompositeSections.Get(t);
                if (a.SectionName.op_Equality(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION))
                {
                    e = !0;
                    break
                }
                if (a.SectionName.op_Equality(CharacterNameDefines_1.CharacterNameDefines.DEFAULT_SECTION_NAME))
                {
                    i = !0;
                    break
                }
            }
            t ? e ? this.MainAnimInstance.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, s) : i && this.MainAnimInstance.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.DEFAULT_SECTION_NAME, CharacterNameDefines_1.CharacterNameDefines.DEFAULT_SECTION_NAME, s) : e ? this.MainAnimInstance.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, CharacterNameDefines_1.CharacterNameDefines.END_SECTION, s) : i && this.MainAnimInstance.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.DEFAULT_SECTION_NAME, CharacterNameDefines_1.CharacterNameDefines.NULL_SECTION, s)
        }
    }
    StopMontageForLoopState(t; e = !0)
    {
        var i = t.CompositeSections;
        s = i.Num();
        let a = !1;
        for (let t = 0; t < s; t++)
            if (i.Get(t).SectionName.op_Equality(CharacterNameDefines_1.CharacterNameDefines.END_SECTION))
            {
                a = !0;
                break
            } a ? this.MainAnimInstance.Montage_GetCurrentSection().op_Equality(CharacterNameDefines_1.CharacterNameDefines.END_SECTION) || this.MainAnimInstance.Montage_JumpToSection(CharacterNameDefines_1.CharacterNameDefines.END_SECTION, t) : e ? this.MainAnimInstance.Montage_Stop(.5, t) : this.UpdateLoopState(t, !1)
    }
    OnTick(t)
    {
        for (var [, e] of this.Hmv) e.OnTick(t)
    }
};
BaseAnimationComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(49)], BaseAnimationComponent);
exports.BaseAnimationComponent = BaseAnimationComponent;
//# sourceMappingURL=BaseAnimationComponent.js.map
