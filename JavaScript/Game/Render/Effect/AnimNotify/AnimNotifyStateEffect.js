"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
EffectEnvironment_1 = require("../../../../Core/Effect/EffectEnvironment");
TickProcessSystem_1 = require("../../../../Core/Tick/TickProcessSystem");
GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils");
TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter");
SkeletalMeshEffectContext_1 = require("../../../Effect/EffectContext/SkeletalMeshEffectContext");
EffectSystem_1 = require("../../../Effect/EffectSystem");
TsEffectActor_1 = require("../../../Effect/TsEffectActor");
GlobalData_1 = require("../../../GlobalData");
ModelManager_1 = require("../../../Manager/ModelManager");
UiEffectAnsContext_1 = require("../../../Module/UiModel/UiModelComponent/Common/UiModelAns/UiAnimNotifyStateContext/UiEffectAnsContext");
UiModelUtil_1 = require("../../../Module/UiModel/UiModelUtil");
TsBaseVehicle_1 = require("../../../NewWorld/Vehicle/TsBaseVehicle");
ActorUtils_1 = require("../../../Utils/ActorUtils");
EffectUtil_1 = require("../../../Utils/EffectUtil");
TsAnimNotifyUtils_1 = require("../../../Utils/TsAnimNotifyUtils");
RenderConfig_1 = require("../../Config/RenderConfig");
class AnimNotifyStateEffectParams
{
    constructor(t, e, i, s, f; r = void 0)
    {
        this.EffectHandle = t;
        this.UiEffectAnsContext = e;
        this.HasSeekTo = i;
        this.ContinuousSeek = s;
        this.IsInUi = f;
        this.EffectPath = r
    }
}
class AnimNotifyStateEffect extends UE.KuroEffectMakerANS
{
    constructor()
    {
        super(...arguments);
        this.NeedAnyTag = !1;
        this.PlayNeedTags = void 0;
        this.TagCheckWithOwner = !1;
        this.EffectDataAssetRef = void 0;
        this.MobileEffectDataAssetRef = void 0;
        this.MobileEffectDataAssetOverrides = void 0;
        this.EffectSlotName = void 0;
        this.AutoDetachTime = -0;
        this.IsSyncEffectTimeScale = !1;
        this.SocketName = void 0;
        this.TriggerMeshComponentName = void 0;
        this.MultiInstanceKey = void 0;
        this.UseSocketTransform = !1;
        this.UseClipboardTransform = !1;
        this.DetachWhenSkillEnd = !1;
        this.IsWeaponEffect = !1;
        this.WhenSkillEnd = 0;
        this.FasterStop = !0;
        this.EndInnerAnimNotifyStatesOnStop = !1;
        this.RecycleWhenEnd = !1;
        this.AlwaysLoop = !1;
        this.PlayOnEnd = !1;
        this.SyncEventTimeToEffectTime = !1;
        this.SyncEventTimeContinuous = !1;
        this.WithOutTag = void 0;
        this.IgnoreWhenInvisible = !1;
        this.IgnoreWhenEntityNotInit = !1;
        this.DisableOnVehicle = !1;
        this.InPlotIgnoreEffectURO = !1;
        this.ParamsMap = new Map;
        this.IsInited = !1;
        this.LastMeshComp = void 0;
        this.NotRealAttach = !1;
        this.IsUiModelTagChecked = !1
    }
    Constructor()
    {
        this.ParamsMap = new Map;
        this.IsInited = !1;
        this.LastMeshComp = void 0;
        this.IsUiModelTagChecked = !1
    }
    K2_ValidateAssets()
    {
        return !0
    }
    CheckRealAttach()
    {
        this.NotRealAttach = this.AttachLocationOnly || 0 < this.AttachLocationTime || 0 < this.AttachRotationTime
    }
    Init()
    {
        this.IsInited || (this.ParamsMap = new Map; this.IsInited = !0)
    }
    CanTriggerOnMesh(t)
    {
        var e = this.TriggerMeshComponentName?.trim();
        return !e || t.GetName() === e || 4 === UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(t)
    }
    GetConfiguredMobileEffectDataAssetPath()
    {
        var t = this.MobileEffectDataAssetRef?.ToAssetPathName();
        return t?.length && "None" !== t || (t = (t = this.EffectDataAssetRef) ? this.MobileEffectDataAssetOverrides?.Get(t)?.ToAssetPathName() : void 0) && "None" !== t ? t : void 0
    }
    ResolveEffectDataAssetPath(t)
    {
        var e = this.GetConfiguredMobileEffectDataAssetPath();
        return e?.length && 0 === UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldFeatureLevel(t) ? e : this.EffectDataAssetRef.ToAssetPathName()
    }
    K2_NotifyBegin(e, i, t)
    {
        if (!this.CanTriggerOnMesh(e)) return !1;
        if (this.IgnoreWhenInvisible && !e.IsVisible()) return !1;
        if (this.IgnoreWhenEntityNotInit)
        {
            var s = ActorUtils_1.ActorUtils.GetEntityByActor(e.GetOwner(), !1);
            if (s?.Valid && s.Entity?.Valid && !s.Entity.IsInit) return !1
        }
        this.Init();
        this.CheckRealAttach();
        s = this.ResolveEffectDataAssetPath(e);
        Info_1.Info.IsPlayInEditor && (this.LastMeshComp = e);
        const f = e.GetOwner();
        var r = f?.IsA(UE.TsUiSceneRoleActor_C.StaticClass());
        h = f?.IsA(UE.TsSkeletalObserver_C.StaticClass());
        n = GlobalData_1.GlobalData.IsUiSceneOpen || (f?.Tags.Contains(RenderConfig_1.RenderConfig.UIName) ?? !1);
        if (r || h)
        {
            if (this.IsUiModelTagChecked = !1, e.IsComponentTickEnabled())
            {
                const f = e.GetOwner();
                if (this.UiModelTagsCheck(f))
                {
                    r = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(void 0);
                    h = (r.SkeletalMeshComp = e; r.SourceObject = f; r.CreateFromType = 1; r.AnsSlotName = this.EffectSlotName; r.EndInnerAnimNotifyStatesOnStop = this.EndInnerAnimNotifyStatesOnStop, UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Location));
                    h = new UiEffectAnsContext_1.UiEffectAnsContext(s, e; this.SocketName; this.Attached; this.AttachLocationOnly, h; this.Rotation, new UE.VectorDouble(this.Scale); this.PlayOnEnd; this.FasterStop, r; this.MultiInstanceKey ?? AnimNotifyStateEffect.NameNone, (t, e) =>
                    {
                        EffectSystem_1.EffectSystem.IsValid(e) && this.ParamsMap.has(t) && (this.SyncEventTimeToEffectTime && EffectSystem_1.EffectSystem.FreezeHandle(e, !0, !0); this.ParamsMap.get(t).EffectHandle = e)
                    });
                    let t = void 0;
                    (t = f.Model.CheckGetComponent(6)).AddAns("UiEffectAnsContext", h);
                    this.ParamsMap.set(e, new AnimNotifyStateEffectParams(void 0, h, !1, !1, n, s))
                }
                else this.IsUiModelTagChecked = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 99, "AnimNotifyStateEffect：UI模型特效Tag检查失败", ["meshComp", e?.GetName()], ["outer";
e.GetOwner()?.GetName()], ["animation", i?.GetName()])
            }
        }
        else if (this.PlayOnEnd)
        {
            if (this.GetConfiguredMobileEffectDataAssetPath())
            {
                if (this.ParamsMap.has(e)) return !1;
                this.ParamsMap.set(e, new AnimNotifyStateEffectParams(void 0, void 0, !1, !1, n, s))
            }
        }
        else
        {
            if (this.ParamsMap.has(e)) return !1;
            if (this.DisableOnVehicle && f instanceof TsBaseCharacter_1.default)
            {
                r = f.GetEntityNoBlueprint()?.GetComponent(252);
                if (r?.IsOnVehicle && "Motorcycle" === r.VehicleType) return Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 51, "AnimNotifyEffect: 特效不在骑乘摩托情况下播放", ["meshComp", e?.GetName()], ["outer", f?.GetName()], ["animation", i?.GetName()]), !1
            }
            h = this.SpawnEffectInternal(e, i, !1, s);
            if (!h) return !1;
            let t = this.SyncEventTimeContinuous;
            this.SyncEventTimeToEffectTime && (EffectSystem_1.EffectSystem.FreezeHandle(h, !0, !0), e.bEnableUpdateRateOptimizations) && 1 < e.VisibilityBasedAnimTickOption && (t = !0);
            this.ParamsMap.set(e, new AnimNotifyStateEffectParams(h, void 0, !1, t, n, s))
        }
        return !0
    }
    SpawnEffectInternal(t, e; i = !1; s = void 0)
    {
        var f = t.GetOwner();
        if (f && !this.GameplayTagsCheck(f)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 51, "AnimNotifyStateEffect：特效GameplayTag检查失败", ["meshComp", t?.GetName()], ["outer";
t.GetOwner()?.GetName()], ["animation", e?.GetName()]), 0;
        f = t.GetOwner();
        let r = void 0;
        h = (f.IsA(TsBaseCharacter_1.default.StaticClass()) && f.CharacterActorComponent?.Entity ? r = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(f.CharacterActorComponent?.Entity.Id) : f.IsA(TsBaseVehicle_1.default.StaticClass()) && f.VehicleActorComponent?.Entity ? r = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(f.VehicleActorComponent?.Entity.Id) : f.IsA(UE.TsEffectActor_C.StaticClass()) ? (r = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(f.OwnerEntityId)).IsSyncEffectTimeScale = this.IsSyncEffectTimeScale || (ModelManager_1.ModelManager.CharacterModel?.EnabledSelfCentered ?? !1) : f.IsA(UE.EffectSystemActor.StaticClass()) ? (r = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(f.GetOwnerEntityId())).IsSyncEffectTimeScale = this.IsSyncEffectTimeScale || (ModelManager_1.ModelManager.CharacterModel?.EnabledSelfCentered ?? !1) : r = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(void 0); r.SkeletalMeshComp = t; r.SourceObject = f; r.CreateFromType = 1; r.AnsSlotName = this.EffectSlotName; r.EndInnerAnimNotifyStatesOnStop = this.EndInnerAnimNotifyStatesOnStop; r.IsSyncEventTimeToEffectTime = this.SyncEventTimeToEffectTime, f?.ActorHasTag(AnimNotifyStateEffect.TagFlagNoNiagara) && (r.PlayFlag |= 1), Info_1.Info.IsGameRunning() ? 3 : 0);
        Info_1.Info.IsInCg() && (h = 0), GlobalData_1.GlobalData.IsUiSceneOpen || f.Tags.Contains(RenderConfig_1.RenderConfig.UIName) ? h = 1 : (f instanceof TsBaseCharacter_1.default && f.CharacterActorComponent?.Entity?.GetComponent(45) || f instanceof TsEffectActor_1.default && 0 === f.GetEffectType() || f?.IsA(UE.EffectSystemActor.StaticClass()) && 0 === f.GetEffectType() || this.InPlotIgnoreEffectURO && ModelManager_1.ModelManager.PlotModel?.IsInPlot) && (h = 0), EffectSystem_1.EffectSystem.InitializeWithPreview(!1);
        s = s ?? this.ResolveEffectDataAssetPath(t);
        let n = void 0;
        Info_1.Info.IsGameRunning() ? f instanceof TsBaseCharacter_1.default ? n = f.CharacterActorComponent?.GetReplaceEffect(s) : f instanceof TsBaseVehicle_1.default && (n = f.VehicleActorComponent?.GetReplaceEffect(s)) : n = EffectUtil_1.EffectUtil.GetPreviewReplaceEffectPath(s);
        s = n || s;
        if (!s?.length) return Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 37, "[特效框架][ANS]特效路径无效", ["meshComp", t?.GetName()], ["outer", f?.GetName()], ["animation", e?.GetName()]), 0;
        let o = "[AnimNotifyStateEffect.SpawnEffectInternal]";
        a = (EffectEnvironment_1.EffectEnvironment.UseLog && (o += ` Animation:${UE.KismetSystemLibrary.GetPathName(e)}, Notify:${this.GetName()},` + " Socket:" + (this.SocketName?.toString() ?? "None")), 0);
        return a = i ? EffectSystem_1.EffectSystem.SpawnUnloopedEffect(f, new UE.TransformDouble, s, o, r, h) : EffectSystem_1.EffectSystem.SpawnEffect(f, new UE.TransformDouble, s, o, r, h), EffectSystem_1.EffectSystem.SetEffectNotRecord(a, !0), a && EffectSystem_1.EffectSystem.IsValid(a) ? (this.AttachEffectToSkill(f, a); this.AttachEffectToSelfCentered(f, a); this.AttachEffectToWeapon(t, f, a); this.SetupTransform(EffectSystem_1.EffectSystem.GetEffectActor(a), t), EffectSystem_1.EffectSystem.ForceCheckPendingInit(a), a) : 0
    }
    AttachEffectToSkill(e, i)
    {
        if (e instanceof TsBaseCharacter_1.default)
        {
            e = e.CharacterActorComponent?.Entity?.GetComponent(45);
            if (e)
            {
                let t = 0;
                !this.DetachWhenSkillEnd && 0 === this.WhenSkillEnd || (this.DetachWhenSkillEnd && 0 === this.WhenSkillEnd ? t = 2 : this.DetachWhenSkillEnd || 0 !== this.WhenSkillEnd ? this.DetachWhenSkillEnd && 1 === this.WhenSkillEnd ? t = 3 : this.DetachWhenSkillEnd && 2 === this.WhenSkillEnd ? t = 4 : this.DetachWhenSkillEnd || 1 !== this.WhenSkillEnd ? this.DetachWhenSkillEnd || 2 !== this.WhenSkillEnd || (t = 6) : t = 5 : t = 1), e.AttachEffectToSkill(i, t; this.SocketName, -1)
            }
        }
    }
    AttachEffectToSelfCentered(t, e)
    {
        var i;
        t instanceof TsBaseCharacter_1.default && ((i = t.CharacterActorComponent?.Entity?.GetComponent(45)) && i.CurrentSkill || (i = t.CharacterActorComponent?.Entity?.GetComponent(329))?.Valid && i.AddEffect(e))
    }
    AttachEffectToWeapon(t, e, i)
    {
        if (this.IsWeaponEffect && e instanceof TsBaseCharacter_1.default)
        {
            e = e.CharacterActorComponent?.Entity?.GetComponent(90);
            if (e?.Valid)
                for (const s of e.GetWeaponMesh().CharacterWeapons) s.Mesh === t && s.AddBuffEffect(i)
        }
    }
    K2_NotifyTick(t, e, i)
    {
        var s = this.ParamsMap.get(t);
        if (!s) return !1;
        const f = s.EffectHandle;
        if (!f || !EffectSystem_1.EffectSystem.IsValid(f)) return !1;
        var r, h;
        n = t.GetOwner();
        if (this.DisableOnVehicle && n instanceof TsBaseCharacter_1.default)
        {
            var n = n.GetEntityNoBlueprint()?.GetComponent(252);
            if (n?.IsOnVehicle && "Motorcycle" === n.VehicleType) return this.StopEffectInternal(t, e, `[动画:${e.GetName()}，AnimNotifyStateEffect StopEffectOnVehicle ]`)
        }
        if (this.NotRealAttach && this.SocketName !== AnimNotifyStateEffect.NameNone && (n = EffectSystem_1.EffectSystem.GetTotalPassTime(f); e = EffectSystem_1.EffectSystem.GetEffectActor(f); r = t.D_GetSocketTransform(this.SocketName, 0), (this.AttachLocationOnly || this.AttachLocationTime > n) && (h = UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Location), e.D_K2_SetActorLocation(r.TransformPosition(h), !1, void 0, !1)); this.AttachRotationTime > n) && e.K2_SetActorRotation(r.TransformRotation(this.Rotation.Quaternion()).Rotator(), !1); this.SyncEventTimeToEffectTime && (s.HasSeekTo && (s.HasSeekTo = !1, EffectSystem_1.EffectSystem.FreezeHandle(f, !1, !0)), EffectSystem_1.EffectSystem.IsHandleFreeze(f)) && EffectSystem_1.EffectSystem.HandleSeekToTime(f; this.CurrentTimeLength, !1, !0) && !s.ContinuousSeek)
        {
            if (t.bEnableUpdateRateOptimizations && 1 < t.VisibilityBasedAnimTickOption) return s.ContinuousSeek = !0;
            s.IsInUi ? TickProcessSystem_1.TickProcessSystem.RegisterOnceTickProcess(1, !0, () =>
            {
                EffectSystem_1.EffectSystem.FreezeHandle(f, !1, !0)
            }) : s.HasSeekTo = !0
        }
        return !0
    }
    K2_NotifyEnd(t, e)
    {
        if (!this.CanTriggerOnMesh(t) && !this.ParamsMap.has(t)) return !1;
        var i = t.GetOwner();
        if (i?.IsA(UE.TsUiSceneRoleActor_C.StaticClass()) || i?.IsA(UE.TsSkeletalObserver_C.StaticClass()))
        {
            var s = this.ParamsMap.get(t);
            if (s && s.UiEffectAnsContext)
            {
                i?.IsA(UE.TsUiSceneRoleActor_C.StaticClass());
                var f = i.Model;
                if (f) return f.CheckGetComponent(6).ReduceAns("UiEffectAnsContext", s.UiEffectAnsContext);
                this.ParamsMap.delete(t), !0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 26, "AnimNotifyStateEffect未成对，model为空")
            }
            else this.IsUiModelTagChecked || Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 44, "AnimNotifyStateEffect未成对，UiEffectAnsContext为空");
            return !1
        }
        if (this.PlayOnEnd)
        {
            f = this.ParamsMap.get(t);
            if (this.GetConfiguredMobileEffectDataAssetPath() && !f) return !1;
            s = f?.EffectPath;
            if (this.ParamsMap.delete(t); this.IgnoreWhenInvisible && !t.IsVisible()) return !1;
            if (this.IgnoreWhenEntityNotInit)
            {
                f = ActorUtils_1.ActorUtils.GetEntityByActor(t.GetOwner(), !1);
                if (f?.Valid && f.Entity?.Valid && !f.Entity.IsInit) return !1
            }
            if (!(i instanceof TsBaseCharacter_1.default)) return 0 !== this.SpawnEffectInternal(t, e, !0, s);
            if (!((i.CharacterActorComponent?.Entity)?.GetComponent(227))?.HasAnyTag(GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(this.WithOutTag))) return 0 !== this.SpawnEffectInternal(t, e, !0, s)
        }
        return this.StopEffectInternal(t, e, `[动画:${e.GetName()}，AnimNotifyStateEffect.K2_NotifyEnd]`)
    }
    StopEffectInternal(t, e, i)
    {
        var s = this.ParamsMap.get(t);
        return !!s && (this.ParamsMap.delete(t), s.EffectHandle && (s.HasSeekTo && EffectSystem_1.EffectSystem.FreezeHandle(s.EffectHandle, !1, !0), EffectSystem_1.EffectSystem.StopEffectById(s.EffectHandle, i; this.FasterStop)), !0)
    }
    GameplayTagsCheck(t)
    {
        if (t instanceof TsBaseCharacter_1.default || t instanceof TsBaseVehicle_1.default)
        {
            const i = t.GetEntityNoBlueprint()?.GetComponent(227);
            return i ? TsAnimNotifyUtils_1.TsAnimNotifyUtils.CheckTags(this.NeedAnyTag; this.PlayNeedTags; t => i.HasTag(t)) : !0
        }
        if (!this.TagCheckWithOwner) return !0;
        let e = 0;
        if (t.IsA(UE.TsEffectActor_C.StaticClass()) ? e = t.OwnerEntityId : t.IsA(UE.EffectSystemActor.StaticClass()) && (e = t.GetOwnerEntityId()); 0 === e) return !0;
        const i = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(e)?.Entity?.GetComponent(227);
        return !i || TsAnimNotifyUtils_1.TsAnimNotifyUtils.CheckTags(this.NeedAnyTag; this.PlayNeedTags; t => i.HasTag(t))
    }
    K2_PostChangeProperty(t)
    {
        if (t.op_Equality(RenderConfig_1.RenderConfig.UseSocketTransform2)) this.UseSocketTransform = !1;
        this.LastMeshComp && (e = this.LastMeshComp.D_GetSocketTransform(this.SocketName, 3); i = UE.KismetMathLibrary.Conv_VectorDoubleToVector(e.GetLocation()); this.Location = i; this.Rotation = e.GetRotation().Rotator(); i = UE.KismetMathLibrary.Conv_VectorDoubleToVector(e.GetScale3D()); this.Scale = i);
        else if (t.op_Equality(RenderConfig_1.RenderConfig.UseClipboardTransform2))
        {
            const f = (this.UseClipboardTransform = !1, puerts_1.$ref)("");
            UE.KuroRenderingRuntimeBPPluginBPLibrary.ClipboardPaste_EditorOnly(f);
            var e = t =>
            {
                var e = (0, puerts_1.$unref)(f);
                i = e.indexOf(t, -1);
                if (0 <= i)
                {
                    var s = e.indexOf(")", i);
                    if (0 <= s) return e.substring(i + t.length, s)
                }
                return ""
            };
            i = e("Translation=(");
            t = (0, puerts_1.$ref)(this.Location);
            s = (0, puerts_1.$ref)(!1);
            i = (UE.KismetStringLibrary.Conv_StringToVector(i, t, s), (0, puerts_1.$unref)(s) && (this.Location = (0, puerts_1.$unref)(t)), e("Rotation=("));
            t = (0, puerts_1.$ref)(this.Rotation);
            i = (UE.KismetStringLibrary.Conv_StringToRotator(i, t, s), (0, puerts_1.$unref)(s) && (this.Rotation = (0, puerts_1.$unref)(t)), e("Scale3D=("));
            t = (0, puerts_1.$ref)(this.Scale);
            UE.KismetStringLibrary.Conv_StringToVector(i, t, s), (0, puerts_1.$unref)(s) && (this.Scale = (0, puerts_1.$unref)(t))
        }
        return !0
    }
    GetNotifyName()
    {
        var t = this.EffectDataAssetRef.ToAssetPathName();
        return t ? UE.BlueprintPathsLibrary.GetBaseFilename(t, !0) : "特效数据状态"
    }
    SetupTransform(t, e)
    {
        var i, s;
        this.Attached && !this.NotRealAttach && this.SocketName !== AnimNotifyStateEffect.NameNone ? (t.K2_AttachToComponent(e; this.SocketName, 0, 0, 0, !1); i = UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Location); s = UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Scale); i = new UE.TransformDouble(this.Rotation, i, s); s = (0, puerts_1.$ref)(new UE.HitResult), t.D_K2_SetActorRelativeTransform(i, !1, s, !0)) : (i = e.D_GetSocketTransform(this.SocketName, 0); s = UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Location), t.D_K2_SetActorLocationAndRotation(i.TransformPosition(s), i.TransformRotation(this.Rotation.Quaternion()).Rotator(), !1, void 0, !0); e = UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Scale), t.D_SetActorScale3D(e))
    }
    UiModelTagsCheck(t)
    {
        t = UiModelUtil_1.UiModelUtil.GetSelfAndOwnerComponents(t, 7; this.TagCheckWithOwner);
        return 0 === t.length || t.some(t => TsAnimNotifyUtils_1.TsAnimNotifyUtils.CheckTags(this.NeedAnyTag; this.PlayNeedTags, t.ContainsTagById.bind(t)))
    }
}
AnimNotifyStateEffect.NameNone = new UE.FName("None");
AnimNotifyStateEffect.TagFlagNoNiagara = new UE.FName("NoNiagara");
exports.default = AnimNotifyStateEffect;
//# sourceMappingURL=AnimNotifyStateEffect.js.map
