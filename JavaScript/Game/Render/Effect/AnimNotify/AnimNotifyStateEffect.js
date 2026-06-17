"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    TickProcessSystem_1 = require("../../../../Core/Tick/TickProcessSystem"),
    GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    SkeletalMeshEffectContext_1 = require("../../../Effect/EffectContext/SkeletalMeshEffectContext"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    TsEffectActor_1 = require("../../../Effect/TsEffectActor"),
    GlobalData_1 = require("../../../GlobalData"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiEffectAnsContext_1 = require(
        "../../../Module/UiModel/UiModelComponent/Common/UiModelAns/UiAnimNotifyStateContext/UiEffectAnsContext"),
    UiModelUtil_1 = require("../../../Module/UiModel/UiModelUtil"),
    TsBaseVehicle_1 = require("../../../NewWorld/Vehicle/TsBaseVehicle"),
    ActorUtils_1 = require("../../../Utils/ActorUtils"),
    EffectUtil_1 = require("../../../Utils/EffectUtil"),
    TsAnimNotifyUtils_1 = require("../../../Utils/TsAnimNotifyUtils"),
    RenderConfig_1 = require("../../Config/RenderConfig");
class AnimNotifyStateEffectParams {
    constructor(t, e, i, s, f) {
        this.EffectHandle = t, this.UiEffectAnsContext = e, this.HasSeekTo = i, this.ContinuousSeek = s, this
            .IsInUi = f
    }
}
class AnimNotifyStateEffect extends UE.KuroEffectMakerANS {
    constructor() {
        super(...arguments), this.NeedAnyTag = !1, this.PlayNeedTags = void 0, this.TagCheckWithOwner = !1, this
            .EffectDataAssetRef = void 0, this.EffectSlotName = void 0, this.AutoDetachTime = -0, this
            .IsSyncEffectTimeScale = !1, this.SocketName = void 0, this.MultiInstanceKey = void 0, this
            .UseSocketTransform = !1, this.UseClipboardTransform = !1, this.DetachWhenSkillEnd = !1, this
            .IsWeaponEffect = !1, this.WhenSkillEnd = 0, this.FasterStop = !0, this.RecycleWhenEnd = !1, this
            .AlwaysLoop = !1, this.PlayOnEnd = !1, this.SyncEventTimeToEffectTime = !1, this
            .SyncEventTimeContinuous = !1, this.WithOutTag = void 0, this.IgnoreWhenInvisible = !1, this
            .IgnoreWhenEntityNotInit = !1, this.DisableOnVehicle = !1, this.ParamsMap = new Map, this
            .IsInited = !1, this.LastMeshComp = void 0, this.NotRealAttach = !1, this.IsUiModelTagChecked = !1
    }
    Constructor() {
        this.ParamsMap = new Map, this.IsInited = !1, this.LastMeshComp = void 0, this.IsUiModelTagChecked = !1
    }
    K2_ValidateAssets() {
        return !0
    }
    CheckRealAttach() {
        this.NotRealAttach = this.AttachLocationOnly || 0 < this.AttachLocationTime || 0 < this
            .AttachRotationTime
    }
    Init() {
        this.IsInited || (this.ParamsMap = new Map, this.IsInited = !0)
    }
    K2_NotifyBegin(e, i, t) {
        if (this.IgnoreWhenInvisible && !e.IsVisible()) return !1;
        if (this.IgnoreWhenEntityNotInit) {
            var s = ActorUtils_1.ActorUtils.GetEntityByActor(e.GetOwner(), !1);
            if (s?.Valid && s.Entity?.Valid && !s.Entity.IsInit) return !1
        }
        this.Init(), this.CheckRealAttach(), Info_1.Info.IsPlayInEditor && (this.LastMeshComp = e);
        const f = e.GetOwner();
        var s = f?.IsA(UE.TsUiSceneRoleActor_C.StaticClass()),
            r = f?.IsA(UE.TsSkeletalObserver_C.StaticClass()),
            h = GlobalData_1.GlobalData.IsUiSceneOpen || (f?.Tags.Contains(RenderConfig_1.RenderConfig
                .UIName) ?? !1);
        if (s || r) {
            if (this.IsUiModelTagChecked = !1, e.IsComponentTickEnabled()) {
                const f = e.GetOwner();
                if (this.UiModelTagsCheck(f)) {
                    s = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(void 0), r = (s
                            .SkeletalMeshComp = e, s.SourceObject = f, s.CreateFromType = 1, s.AnsSlotName =
                            this.EffectSlotName, UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Location)),
                        r = new UiEffectAnsContext_1.UiEffectAnsContext(this.EffectDataAssetRef
                            .ToAssetPathName(), e, this.SocketName, this.Attached, this.AttachLocationOnly, r,
                            this.Rotation, new UE.VectorDouble(this.Scale), this.PlayOnEnd, this.FasterStop, s,
                            this.MultiInstanceKey ?? AnimNotifyStateEffect.NameNone, (t, e) => {
                                EffectSystem_1.EffectSystem.IsValid(e) && this.ParamsMap.has(t) && (this
                                    .SyncEventTimeToEffectTime && EffectSystem_1.EffectSystem.FreezeHandle(
                                        e, !0, !0), this.ParamsMap.get(t)
                                    .EffectHandle = e)
                            });
                    let t = void 0;
                    (t = f.Model.CheckGetComponent(6))
                    .AddAns("UiEffectAnsContext", r), this.ParamsMap.set(e, new AnimNotifyStateEffectParams(
                        void 0, r, !1, !1, h))
                } else this.IsUiModelTagChecked = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect",
                    97, "AnimNotifyStateEffect：UI模型特效Tag检查失败", ["meshComp", e?.GetName()], ["outer", e
                        .GetOwner()
                        ?.GetName()
                    ], ["animation", i?.GetName()])
            }
        } else if (!this.PlayOnEnd) {
            if (this.ParamsMap.has(e)) return !1;
            if (this.DisableOnVehicle && f instanceof TsBaseCharacter_1.default) {
                s = f.GetEntityNoBlueprint()
                    ?.GetComponent(246);
                if (s?.IsOnVehicle && "Motorcycle" === s.VehicleType) return Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("RenderEffect", 50, "AnimNotifyEffect: 特效不在骑乘摩托情况下播放", ["meshComp", e?.GetName()],
                        ["outer", f?.GetName()], ["animation", i?.GetName()]), !1
            }
            r = this.SpawnEffectInternal(e, i);
            if (!r) return !1;
            let t = this.SyncEventTimeContinuous;
            this.SyncEventTimeToEffectTime && (EffectSystem_1.EffectSystem.FreezeHandle(r, !0, !0), e
                    .bEnableUpdateRateOptimizations) && 1 < e.VisibilityBasedAnimTickOption && (t = !0), this
                .ParamsMap.set(e, new AnimNotifyStateEffectParams(r, void 0, !1, t, h))
        }
        return !0
    }
    SpawnEffectInternal(t, e, i = !1) {
        var s = t.GetOwner();
        if ((s instanceof TsBaseCharacter_1.default || s instanceof TsBaseVehicle_1.default) && !this
            .GameplayTagsCheck(s)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 50,
            "AnimNotifyStateEffect：特效GameplayTag检查失败", ["meshComp", t?.GetName()], ["outer", t
                .GetOwner()
                ?.GetName()
            ], ["animation", e?.GetName()]), 0;
        s = t.GetOwner();
        let f = void 0,
            r = (s.IsA(TsBaseCharacter_1.default.StaticClass()) && s.CharacterActorComponent?.Entity ? f =
                new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(s.CharacterActorComponent?.Entity
                .Id) : s.IsA(TsBaseVehicle_1.default.StaticClass()) && s.VehicleActorComponent?.Entity ? f =
                new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(s.VehicleActorComponent?.Entity.Id) :
                s.IsA(UE.TsEffectActor_C.StaticClass()) ? (f = new SkeletalMeshEffectContext_1
                    .SkeletalMeshEffectContext(s.OwnerEntityId))
                .IsSyncEffectTimeScale = this.IsSyncEffectTimeScale || (ModelManager_1.ModelManager
                    .CharacterModel?.EnabledSelfCentered ?? !1) : s.IsA(UE.EffectSystemActor.StaticClass()) ? (
                    f = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(s.GetOwnerEntityId()))
                .IsSyncEffectTimeScale = this.IsSyncEffectTimeScale || (ModelManager_1.ModelManager
                    .CharacterModel?.EnabledSelfCentered ?? !1) : f = new SkeletalMeshEffectContext_1
                .SkeletalMeshEffectContext(void 0), f.SkeletalMeshComp = t, f.SourceObject = s, f
                .CreateFromType = 1, f.AnsSlotName = this.EffectSlotName, f.IsSyncEventTimeToEffectTime = this
                .SyncEventTimeToEffectTime, s?.ActorHasTag(AnimNotifyStateEffect.TagFlagNoNiagara) && (f
                    .PlayFlag |= 1), Info_1.Info.IsGameRunning() ? 3 : 0);
        Info_1.Info.IsInCg() && (r = 0), GlobalData_1.GlobalData.IsUiSceneOpen || s.Tags.Contains(RenderConfig_1
            .RenderConfig.UIName) ? r = 1 : (s instanceof TsBaseCharacter_1.default && s
            .CharacterActorComponent?.Entity?.GetComponent(44) || s instanceof TsEffectActor_1.default &&
            0 === s.GetEffectType() || s?.IsA(UE.EffectSystemActor.StaticClass()) && 0 === s.GetEffectType()
            ) && (r = 0), EffectSystem_1.EffectSystem.InitializeWithPreview(!1);
        e = this.EffectDataAssetRef.ToAssetPathName();
        let h = void 0,
            n = (Info_1.Info.IsGameRunning() ? s instanceof TsBaseCharacter_1.default ? h = s
                .CharacterActorComponent?.GetReplaceEffect(e) : s instanceof TsBaseVehicle_1.default && (h = s
                    .VehicleActorComponent?.GetReplaceEffect(e)) : h = EffectUtil_1.EffectUtil
                .GetPreviewReplaceEffectPath(e), 0);
        return n = i ? EffectSystem_1.EffectSystem.SpawnUnloopedEffect(s, new UE.TransformDouble, h || e,
                "[AnimNotifyStateEffect.SpawnEffectInternal]", f, r) : EffectSystem_1.EffectSystem.SpawnEffect(
                s, new UE.TransformDouble, h || e, "[AnimNotifyStateEffect.SpawnEffectInternal]", f, r),
            EffectSystem_1.EffectSystem.SetEffectNotRecord(n, !0), n && EffectSystem_1.EffectSystem.IsValid(n) ?
            (this.AttachEffectToSkill(s, n), this.AttachEffectToSelfCentered(s, n), this.AttachEffectToWeapon(t,
                    s, n), this.SetupTransform(EffectSystem_1.EffectSystem.GetEffectActor(n), t), EffectSystem_1
                .EffectSystem.ForceCheckPendingInit(n), n) : 0
    }
    AttachEffectToSkill(e, i) {
        if (e instanceof TsBaseCharacter_1.default) {
            e = e.CharacterActorComponent?.Entity?.GetComponent(44);
            if (e) {
                let t = 0;
                !this.DetachWhenSkillEnd && 0 === this.WhenSkillEnd || (this.DetachWhenSkillEnd && 0 === this
                        .WhenSkillEnd ? t = 2 : this.DetachWhenSkillEnd || 0 !== this.WhenSkillEnd ? this
                        .DetachWhenSkillEnd && 1 === this.WhenSkillEnd ? t = 3 : this.DetachWhenSkillEnd &&
                        2 === this.WhenSkillEnd ? t = 4 : this.DetachWhenSkillEnd || 1 !== this.WhenSkillEnd ?
                        this.DetachWhenSkillEnd || 2 !== this.WhenSkillEnd || (t = 6) : t = 5 : t = 1), e
                    .AttachEffectToSkill(i, t, this.SocketName, -1)
            }
        }
    }
    AttachEffectToSelfCentered(t, e) {
        var i;
        t instanceof TsBaseCharacter_1.default && ((i = t.CharacterActorComponent?.Entity?.GetComponent(44)) &&
            i.CurrentSkill || (i = t.CharacterActorComponent?.Entity?.GetComponent(322))
            ?.Valid && i.AddEffect(e))
    }
    AttachEffectToWeapon(t, e, i) {
        if (this.IsWeaponEffect && e instanceof TsBaseCharacter_1.default) {
            e = e.CharacterActorComponent?.Entity?.GetComponent(88);
            if (e?.Valid)
                for (const s of e.GetWeaponMesh()
                        .CharacterWeapons) s.Mesh === t && s.AddBuffEffect(i)
        }
    }
    K2_NotifyTick(t, e, i) {
        var s = this.ParamsMap.get(t);
        if (!s) return !1;
        const f = s.EffectHandle;
        if (!f || !EffectSystem_1.EffectSystem.IsValid(f)) return !1;
        var r, h, n = t.GetOwner();
        if (this.DisableOnVehicle && n instanceof TsBaseCharacter_1.default) {
            var n = n.GetEntityNoBlueprint()
                ?.GetComponent(246);
            if (n?.IsOnVehicle && "Motorcycle" === n.VehicleType) return this.StopEffectInternal(t, e,
                `[动画:${e.GetName()}，AnimNotifyStateEffect StopEffectOnVehicle ]`)
        }
        if (this.NotRealAttach && this.SocketName !== AnimNotifyStateEffect.NameNone && (n = EffectSystem_1
                .EffectSystem.GetTotalPassTime(f), e = EffectSystem_1.EffectSystem.GetEffectActor(f), r = t
                .D_GetSocketTransform(this.SocketName, 0), (this.AttachLocationOnly || this.AttachLocationTime >
                    n) && (h = UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Location), e
                    .D_K2_SetActorLocation(r.TransformPosition(h), !1, void 0, !1)), this.AttachRotationTime > n
                ) && e.K2_SetActorRotation(r.TransformRotation(this.Rotation.Quaternion())
                .Rotator(), !1), this.SyncEventTimeToEffectTime && (s.HasSeekTo && (s.HasSeekTo = !1,
                    EffectSystem_1.EffectSystem.FreezeHandle(f, !1, !0)), EffectSystem_1.EffectSystem
                .IsHandleFreeze(f)) && EffectSystem_1.EffectSystem.HandleSeekToTime(f, this.CurrentTimeLength, !
                1, !0) && !s.ContinuousSeek) {
            if (t.bEnableUpdateRateOptimizations && 1 < t.VisibilityBasedAnimTickOption) return s
                .ContinuousSeek = !0;
            s.IsInUi ? TickProcessSystem_1.TickProcessSystem.RegisterOnceTickProcess(1, !0, () => {
                EffectSystem_1.EffectSystem.FreezeHandle(f, !1, !0)
            }) : s.HasSeekTo = !0
        }
        return !0
    }
    K2_NotifyEnd(t, e) {
        var i = t.GetOwner();
        if (i?.IsA(UE.TsUiSceneRoleActor_C.StaticClass()) || i?.IsA(UE.TsSkeletalObserver_C.StaticClass())) {
            var s = this.ParamsMap.get(t);
            if (s && s.UiEffectAnsContext) {
                i?.IsA(UE.TsUiSceneRoleActor_C.StaticClass());
                var f = i.Model;
                if (f) return f.CheckGetComponent(6)
                    .ReduceAns("UiEffectAnsContext", s.UiEffectAnsContext), this.ParamsMap.delete(t), !0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 25,
                    "AnimNotifyStateEffect未成对，model为空")
            } else this.IsUiModelTagChecked || Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 43,
                "AnimNotifyStateEffect未成对，UiEffectAnsContext为空");
            return !1
        }
        if (this.PlayOnEnd) {
            if (this.IgnoreWhenInvisible && !t.IsVisible()) return !1;
            if (this.IgnoreWhenEntityNotInit) {
                f = ActorUtils_1.ActorUtils.GetEntityByActor(t.GetOwner(), !1);
                if (f?.Valid && f.Entity?.Valid && !f.Entity.IsInit) return !1
            }
            if (!(i instanceof TsBaseCharacter_1.default)) return 0 !== this.SpawnEffectInternal(t, e, !0);
            if (!((i.CharacterActorComponent?.Entity)
                    ?.GetComponent(221))
                ?.HasAnyTag(GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(this.WithOutTag)))
            return 0 !== this.SpawnEffectInternal(t, e, !0)
        }
        return this.StopEffectInternal(t, e, `[动画:${e.GetName()}，AnimNotifyStateEffect.K2_NotifyEnd]`)
    }
    StopEffectInternal(t, e, i) {
        var s = this.ParamsMap.get(t);
        return !!s && (this.ParamsMap.delete(t), s.EffectHandle && (s.HasSeekTo && EffectSystem_1.EffectSystem
            .FreezeHandle(s.EffectHandle, !1, !0), EffectSystem_1.EffectSystem.StopEffectById(s
                .EffectHandle, i, this.FasterStop)), !0)
    }
    GameplayTagsCheck(t) {
        const e = t.GetEntityNoBlueprint()
            ?.GetComponent(221);
        return !e || TsAnimNotifyUtils_1.TsAnimNotifyUtils.CheckTags(this.NeedAnyTag, this.PlayNeedTags, t => e
            .HasTag(t))
    }
    K2_PostChangeProperty(t) {
        if (t.op_Equality(RenderConfig_1.RenderConfig.UseSocketTransform2)) this.UseSocketTransform = !1, this
            .LastMeshComp && (e = this.LastMeshComp.D_GetSocketTransform(this.SocketName, 3), i = UE
                .KismetMathLibrary.Conv_VectorDoubleToVector(e.GetLocation()), this.Location = i, this
                .Rotation = e.GetRotation()
                .Rotator(), i = UE.KismetMathLibrary.Conv_VectorDoubleToVector(e.GetScale3D()), this.Scale = i);
        else if (t.op_Equality(RenderConfig_1.RenderConfig.UseClipboardTransform2)) {
            const f = (this.UseClipboardTransform = !1, puerts_1.$ref)("");
            UE.KuroRenderingRuntimeBPPluginBPLibrary.ClipboardPaste_EditorOnly(f);
            var e = t => {
                    var e = (0, puerts_1.$unref)(f),
                        i = e.indexOf(t, -1);
                    if (0 <= i) {
                        var s = e.indexOf(")", i);
                        if (0 <= s) return e.substring(i + t.length, s)
                    }
                    return ""
                },
                i = e("Translation=("),
                t = (0, puerts_1.$ref)(this.Location),
                s = (0, puerts_1.$ref)(!1),
                i = (UE.KismetStringLibrary.Conv_StringToVector(i, t, s), (0, puerts_1.$unref)(s) && (this
                    .Location = (0, puerts_1.$unref)(t)), e("Rotation=(")),
                t = (0, puerts_1.$ref)(this.Rotation),
                i = (UE.KismetStringLibrary.Conv_StringToRotator(i, t, s), (0, puerts_1.$unref)(s) && (this
                    .Rotation = (0, puerts_1.$unref)(t)), e("Scale3D=(")),
                t = (0, puerts_1.$ref)(this.Scale);
            UE.KismetStringLibrary.Conv_StringToVector(i, t, s), (0, puerts_1.$unref)(s) && (this.Scale = (0,
                puerts_1.$unref)(t))
        }
        return !0
    }
    GetNotifyName() {
        var t = this.EffectDataAssetRef.ToAssetPathName();
        return t ? UE.BlueprintPathsLibrary.GetBaseFilename(t, !0) : "特效数据状态"
    }
    SetupTransform(t, e) {
        var i, s;
        this.Attached && !this.NotRealAttach && this.SocketName !== AnimNotifyStateEffect.NameNone ? (t
            .K2_AttachToComponent(e, this.SocketName, 0, 0, 0, !1), i = UE.KismetMathLibrary
            .Conv_VectorToVectorDouble(this.Location), s = UE.KismetMathLibrary.Conv_VectorToVectorDouble(
                this.Scale), i = new UE.TransformDouble(this.Rotation, i, s), s = (0, puerts_1.$ref)(new UE
                .HitResult), t.D_K2_SetActorRelativeTransform(i, !1, s, !0)) : (i = e.D_GetSocketTransform(
                this.SocketName, 0), s = UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Location), t
            .D_K2_SetActorLocationAndRotation(i.TransformPosition(s), i.TransformRotation(this.Rotation
                    .Quaternion())
                .Rotator(), !1, void 0, !0), e = UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Scale),
            t.D_SetActorScale3D(e))
    }
    UiModelTagsCheck(t) {
        t = UiModelUtil_1.UiModelUtil.GetSelfAndOwnerComponents(t, 7, this.TagCheckWithOwner);
        return 0 === t.length || t.some(t => TsAnimNotifyUtils_1.TsAnimNotifyUtils.CheckTags(this.NeedAnyTag,
            this.PlayNeedTags, t.ContainsTagById.bind(t)))
    }
}
AnimNotifyStateEffect.NameNone = new UE.FName("None"), AnimNotifyStateEffect.TagFlagNoNiagara = new UE.FName(
    "NoNiagara"), exports.default = AnimNotifyStateEffect;
//# sourceMappingURL=AnimNotifyStateEffect.js.map
