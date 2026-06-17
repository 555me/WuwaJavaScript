"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TickSystem_1 = require("../../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    LevelGamePlayUtils_1 = require("../../../LevelGamePlay/LevelGamePlayUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    MechanismDefine_1 = require("../../../Module/MechanismTimeline/MechanismDefine"),
    MechanismUtils_1 = require("../../../Module/MechanismTimeline/MechanismUtils"),
    ActorUtils_1 = require("../../../Utils/ActorUtils"),
    AttachToActorController_1 = require("../../../World/Controller/AttachToActorController"),
    ItemMaterialManager_1 = require("./MaterialController/ItemMaterialManager"),
    DEFAULT_DAMAGE_AMOUNT = 1;
class SequenceDirectorConfig {
    constructor(t, i = t.IsLoop, e = t.PlayRate, s = t.Reverse) {
        this.UeConfig = t, this.IsLoopOverride = i, this.PlayRateOverride = e, this.ReverseOverride = s
    }
    get IsLoop() {
        return this.IsLoopOverride
    }
    get PlayRate() {
        return this.PlayRateOverride
    }
    get Reverse() {
        return this.ReverseOverride
    }
    get Sequence() {
        return this.UeConfig.Sequence
    }
}
class SkeletalMontageConfig {
    constructor(t, i = 0, e = !1, s = 3) {
        this.UeConfig = t, this.PendingFrameCount = i, this.PendingCompHiddenInGame = e, this
            .PendingCompVisibilityBasedAnimTickOption = s
    }
    IsPendingApplyProps() {
        return 0 < this.PendingFrameCount
    }
}
class EffectInfo {
    constructor(t, i) {
        this.Effect = t, this.IsInheritTimeDilation = i, this.EffectId = 0, this.IsPlaying = !1
    }
}
class SceneInteractionActor extends UE.KuroSceneInteractionActor {
    constructor() {
        super(...arguments), this.LevelName = "", this.HandleId = 0, this.PbDataId = 0, this.OnInitCallback =
            void 0, this.States = void 0, this.Effects = void 0, this.EffectsInheritTimeDilation = void 0, this
            .EndEffects = void 0, this.ReferenceActors = void 0, this.TagsAndCorrespondingEffects = void 0, this
            .CollisionActors = void 0, this.PartCollisionActorsAndCorrespondingTags = void 0, this
            .InteractionEffectHookActors = void 0, this.CharacterForOrgan = void 0, this.ActorsForProjection =
            void 0, this.MaterialForProjection = void 0, this.ReceivingDecalsActors = void 0, this
            .StaticMeshList = void 0, this.Active = !0, this.ActiveSequencePlayer = void 0, this
            .ActiveSequenceDirectorMap = void 0, this.DirectorConfigMap = void 0, this.ActiveEffectInfoMap =
            void 0, this.CurrentStateKey = void 0, this.CurrentState = void 0, this.TransitionState = void 0,
            this.TransitionStateKey = void 0, this.NextState = void 0, this.NextStateKey = void 0, this
            .InTransition = !1, this.InWaitingForPlayableFinished = !1, this.TransitionStateJumpToEnd = !1, this
            .IsUseTransitionTime = !1, this.SwitchingStateRemainTime = 0, this.IsPlayBack = !1, this
            .KuroSceneInteractionActorSystem = void 0, this.ProjectionRootActor = void 0, this.IsProjecting = !
            1, this.CharRenderingComponent = void 0, this.CharRenderingKey = 0, this.HitLocation = void 0, this
            .HitDirection = new UE.VectorDouble(0, 0, 1), this.RangeOtherActorLocation = void 0, this
            .RangeOtherActorVelocityProxy = void 0, this.RangeOtherActorVelocitySource = 0, this
            .SkeletalMeshActors = void 0, this.AllSkeletalMeshActors = void 0, this.CharRenderingComponents =
            void 0, this.CrossStateEffectActors = void 0, this.InteractionMaterialController = void 0, this
            .ActorsOriginalRelTransform = void 0, this.BasePlatformInternal = void 0, this
            .RevertMaterialComponentsMaps = void 0, this.CurrentStateAkEventHandle = void 0, this
            .MergeCurrentStateAkEvent = !1, this.PlayingTagAkEventHandle = void 0, this.GlobalGi = void 0, this
            .SkeletalMontageConfigMap = void 0, this.SkeletalMeshDestructibleActorInitCount = 0, this
            .SkeletalMeshDestructibleActorsInternal = void 0, this.DebugTickId = TickSystem_1.TickSystem
            .InvalidId, this.PendingStateEffects = [], this.PendingStateEffectTickId = TickSystem_1.TickSystem
            .InvalidId, this.PendingTagEffects = new Map, this.PendingTagEffectTickId = TickSystem_1.TickSystem
            .InvalidId, this.PendingCrossStateEffects = new Map, this.PendingCrossStateEffectTickId =
            TickSystem_1.TickSystem.InvalidId, this.AkEventPostHandle = new Map, this.OverrideEffectActor =
            void 0, this.OverrideEffectParmaFunc = void 0, this.OverrideSeqBindActors = void 0, this
            .IsAbpAnimPlayEnd = !1, this.TagCharDaHandleList = void 0, this.OnTrunksInitialized = () => {
                if (this.SkeletalMeshDestructibleActors && (this.SkeletalMeshDestructibleActorInitCount++, this
                        .SkeletalMeshDestructibleActorInitCount >= this.SkeletalMeshDestructibleActors.size)) {
                    for (const t of this.SkeletalMeshDestructibleActors) t.TrunksInitializedDelegate.Unbind();
                    this.OnInitCallback?.()
                }
            }, this.OnEffectFinishCallback = void 0, this.OnEffectPlayingCallback = void 0, this.需要过渡状态 = !0,
            this.跳过表现过程 = !1, this.模拟状态 = 0, this.模拟Tag = void 0
    }
    Constructor() {
        this.PbDataId = 0, this.OnInitCallback = void 0, this.Active = !0, this.ActiveSequencePlayer = void 0,
            this.ActiveSequenceDirectorMap = void 0, this.DirectorConfigMap = void 0, this.ActiveEffectInfoMap =
            void 0, this.CurrentStateKey = void 0, this.CurrentState = void 0, this.TransitionState = void 0,
            this.TransitionStateKey = void 0, this.NextState = void 0, this.NextStateKey = void 0, this
            .InTransition = !1, this.InWaitingForPlayableFinished = !1, this.TransitionStateJumpToEnd = !1, this
            .IsUseTransitionTime = !1, this.SwitchingStateRemainTime = 0, this.IsPlayBack = !1, this
            .KuroSceneInteractionActorSystem = void 0, this.ProjectionRootActor = void 0, this.IsProjecting = !
            1, this.CharRenderingComponent = void 0, this.CharRenderingKey = 0, this.HitLocation = void 0, this
            .HitDirection = new UE.VectorDouble(0, 0, 1), this.RangeOtherActorLocation = void 0, this
            .RangeOtherActorVelocityProxy = void 0, this.CharRenderingComponents = void 0, this
            .CrossStateEffectActors = void 0, this.ActorsOriginalRelTransform = void 0, this
            .MergeCurrentStateAkEvent = !1, this.GlobalGi = void 0, this.SkeletalMontageConfigMap = void 0, this
            .SkeletalMeshDestructibleActorInitCount = 0, this.SkeletalMeshDestructibleActorsInternal = void 0,
            this.DebugTickId = TickSystem_1.TickSystem.InvalidId, this.PendingStateEffects = [], this
            .PendingStateEffectTickId = TickSystem_1.TickSystem.InvalidId, this.PendingTagEffects = new Map,
            this.PendingTagEffectTickId = TickSystem_1.TickSystem.InvalidId, this.PendingCrossStateEffects =
            new Map, this.PendingCrossStateEffectTickId = TickSystem_1.TickSystem.InvalidId, this
            .AkEventPostHandle = new Map, this.IsAbpAnimPlayEnd = !1, this.TagCharDaHandleList = void 0, this
            .OnTrunksInitialized = () => {
                if (this.SkeletalMeshDestructibleActors && (this.SkeletalMeshDestructibleActorInitCount++, this
                        .SkeletalMeshDestructibleActorInitCount >= this.SkeletalMeshDestructibleActors.size)) {
                    for (const t of this.SkeletalMeshDestructibleActors) t.TrunksInitializedDelegate.Unbind();
                    this.OnInitCallback?.()
                }
            }, this.OnEffectFinishCallback = void 0
    }
    get SkeletalMeshDestructibleActors() {
        return this.SkeletalMeshDestructibleActorsInternal || (this.SkeletalMeshDestructibleActorsInternal =
            new Set), this.SkeletalMeshDestructibleActorsInternal
    }
    SetOverrideSeqBindActor(t, i) {
        if (this.OverrideSeqBindActors || (this.OverrideSeqBindActors = new Map), t?.IsValid()) {
            var e = i ?? UE.KismetSystemLibrary.GetDisplayName(t);
            if (i && i.length || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 39,
                    "[SetOverrideSeqBindActor] 没有传入BindingName或为空字符串, 使用DisplayName作为BindingName", ["PbDataId",
                        this.PbDataId
                    ], ["LevelName", this.LevelName], ["BindingName", e]), this.OverrideSeqBindActors.has(e)) {
                if (this.OverrideSeqBindActors.get(e) === t) return;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 39,
                    "[SetOverrideSeqBindActor] 覆盖了之前已有的覆盖绑定", ["PbDataId", this.PbDataId], ["LevelName",
                        this.LevelName
                    ], ["BindingName", e])
            }
            this.OverrideSeqBindActors.set(e, t)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 39,
            "[SetOverrideSeqBindActor] 传入的Actor无效", ["PbDataId", this.PbDataId], ["LevelName", this
                .LevelName
            ], ["BindingName", i])
    }
    UnsetOverrideSeqBindActor(t, i) {
        var e;
        this.OverrideSeqBindActors && (e = i ?? UE.KismetSystemLibrary.GetDisplayName(t), i && i.length || Log_1
            .Log.CheckDebug() && Log_1.Log.Debug("Interaction", 39,
                "[UnsetOverrideSeqBindActor] 没有传入BindingName或为空长字符串, 使用DisplayName作为BindingName", [
                    "PbDataId", this.PbDataId
                ], ["LevelName", this.LevelName], ["BindingName", e]), this.OverrideSeqBindActors.has(e) ?
            this.OverrideSeqBindActors.get(e) !== t ? Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Interaction", 39,
                "[UnsetOverrideSeqBindActor] 当前已设置用于覆盖绑定的Actor与传入的Actor不一致, 可能该设置之前已被再次覆盖", ["PbDataId",
                    this.PbDataId
                ], ["LevelName", this.LevelName], ["BindingName", e]) : this.OverrideSeqBindActors.delete(
            e) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 39,
                "[UnsetOverrideSeqBindActor] 没有需要取消设置的Actor", ["PbDataId", this.PbDataId], ["LevelName",
                    this.LevelName
                ], ["BindingName", e]))
    }
    get BasePlatform() {
        if (!this.BasePlatformInternal) {
            var i = this.GetAttachParentActor();
            if (!i) return;
            this.BasePlatformInternal = ActorSystem_1.ActorSystem.Get(UE.BP_BasePlatform_C.StaticClass(), this
                .D_GetTransform(), i), AttachToActorController_1.AttachToActorController.AttachToActor(this
                .BasePlatformInternal, i, 1, "SceneInteractionActor.BasePlatform", void 0, 2, 2, 2, !1, !0);
            let t = void 0;
            t = (t = this.CollisionActors && 0 < this.CollisionActors.Num() ? this.CollisionActors?.Get(0) :
                t) || i;
            i = (0, puerts_1.$ref)(void 0), i = (t.D_GetActorBounds(!0, void 0, i, !0), (0, puerts_1.$unref)(
                i)), i = Math.max(i.X, i.Y, i.Z);
            this.BasePlatformInternal.LeaveSphereRadius = i += 50, this.BasePlatformInternal.LeaveSphereCenter =
                new UE.Vector(0, 0, 0)
        }
        return this.BasePlatformInternal
    }
    ReceiveBeginPlay() {
        var t;
        this.PlayingTagAkEventHandle = new Map, Info_1.Info.IsPlayInEditor && (t = this.GetLevel()
            ?.OwningWorld, UE.KismetSystemLibrary.GetPathName(t?.CurrentLevel)
            .includes("/Game/Aki/Scene/InteractionLevel/Prefab")) && (ResourceSystem_1.ResourceSystem
            .LoadTypeAsync("BP_GlobalGI_C", () => {
                this.GlobalGi = ActorSystem_1.ActorSystem.Get(UE.BP_GlobalGI_C.StaticClass(), this
                    .D_GetTransform()), this.GlobalGi.夜晚()
            }), Info_1.Info.SetInCg(!0), this.Init(0, -1, this.GetName(), void 0), this.DebugTickId =
            TickSystem_1.TickSystem.Add(t => {
                this.Update(t / 1e3)
            }, "Game", 0, !0)
            .Id)
    }
    ReceiveEndPlay() {
        if (this.BasePlatformInternal && ActorSystem_1.ActorSystem.Put("SceneInteractionActor.ReceiveEndPlay1",
                this.BasePlatformInternal), this.GlobalGi && ActorSystem_1.ActorSystem.Put(
                "SceneInteractionActor.ReceiveEndPlay2", this.GlobalGi), this.StopCurrentStateAkEvent(
                "清除状态及tag相关音效"), void 0 !== this.PlayingTagAkEventHandle && 0 < this.PlayingTagAkEventHandle
            .size) {
            for (const t of this.PlayingTagAkEventHandle.values()) AudioSystem_1.AudioSystem.ExecuteAction(t,
            0);
            this.PlayingTagAkEventHandle.clear()
        }
        this.RemoveDebugTicker()
    }
    RemoveDebugTicker() {
        this.DebugTickId !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this
            .DebugTickId), this.DebugTickId = TickSystem_1.TickSystem.InvalidId)
    }
    AddNewState() {
        this.States.Add(this.States.Num(), void 0)
    }
    AddNewEffect() {
        this.Effects.Add(this.Effects.Num(), void 0)
    }
    AddNewEndEffect() {
        this.EndEffects.Add(this.EndEffects.Num(), void 0)
    }
    ChangeDirection(t) {
        (t && !this.IsPlayBack || !t && this.IsPlayBack) && (this.ActiveSequencePlayer && this
            .ActiveSequencePlayer.ChangePlaybackDirection(), this.CurrentState.AnimMontage.Montage && this
            .CurrentState.AnimMontage.SkeletalMesh && this.CurrentState.AnimMontage.SkeletalMesh
            .SkeletalMeshComponent.SetPlayRate(-this.CurrentState.AnimMontage.SkeletalMesh.SkeletalMeshComponent
                .GetPlayRate()), this.IsPlayBack = !this.IsPlayBack)
    }
    PlayStateBpMaterialRuntimeParUpdate(t) {
        void 0 !== t.BP_MaterialRuntimeParUpdate && (t.BP_MaterialRuntimeParUpdate.IsPlay = !0, t
            .BP_MaterialRuntimeParUpdate.Set_Initialize())
    }
    PlayIndependentEffect(t) {
        var i = this.Effects.Get(t);
        if (i && (i.Effect && this.PlayEffect(i.Effect, "[SceneInteractionActor.PlayIndependentEffect]"), i
                .Material))
            for (let t = 0; t < i.Material.Actors.Num(); t++) i.Material.Actors.Get(t) && i.Material.Data && (i
                .Material.TailIndex = ItemMaterialManager_1.ItemMaterialManager.AddMaterialData(i.Material
                    .Actors.Get(t), i.Material.Data))
    }
    EndIndependentEffect(t) {
        var i = this.Effects.Get(t);
        if (i && (i.Effect && this.StopEffect(i.Effect, "[SceneInteractionActor.EndIndependentEffect]", !1),
                ItemMaterialManager_1.ItemMaterialManager.AllActorControllerInfoMap))
            for (let t = 0; t < i.Material.Actors.Num(); t++) {
                var e = i.Material.TailIndex - t;
                ItemMaterialManager_1.ItemMaterialManager.DisableActorData(e)
            }
    }
    PlayIndependentEndEffect(t) {
        t = this.EndEffects.Get(t);
        t && this.PlayEffect(t, "[SceneInteractionActor.PlayIndependentEndEffect]")
    }
    Update(t) {
        if (0 < t && this.SkeletalMontageConfigMap)
            for (var [i, e] of this.SkeletalMontageConfigMap) e.IsPendingApplyProps() && (--e.PendingFrameCount,
                0 < e.PendingFrameCount || i.SkeletalMeshComponent && (i.SkeletalMeshComponent
                    .SetHiddenInGame(e.PendingCompHiddenInGame), i.SkeletalMeshComponent
                    .VisibilityBasedAnimTickOption = e.PendingCompVisibilityBasedAnimTickOption));
        !this.InTransition && !this.InWaitingForPlayableFinished || this.CheckPlaying(t, this.CurrentState) ||
            this.DoSwitchState(!1)
    }
    SetTimeDilation(t) {
        this.CustomTimeDilation !== t && (this.CustomTimeDilation = t, this.UpdateTimeDilation())
    }
    UpdateTimeDilation() {
        if (this.CurrentState) {
            var t, i, e = this.CustomTimeDilation,
                s = this.CurrentState.AnimMontage;
            if (s && s.SkeletalMesh && (0 === (t = s.SkeletalMesh.SkeletalMeshComponent)
                    .GetAnimationMode() ? (i = t.GetAnimInstance()) && (i ? i.SetPlayRate(this
                        .CustomTimeDilation) : t.SetPlayRate(s.PlayRate * e)) : t.SetPlayRate(s.PlayRate * e)),
                this.ActiveSequenceDirectorMap && this.DirectorConfigMap)
                for (const o of this.ActiveSequenceDirectorMap.values()) {
                    var h = o.SequencePlayer,
                        r = this.DirectorConfigMap.get(o);
                    h?.IsValid() && r && h.SetPlayRate(r.PlayRate * e)
                }
            if (this.ActiveEffectInfoMap?.size)
                for (const a of this.ActiveEffectInfoMap.values()) a.IsInheritTimeDilation && EffectSystem_1
                    .EffectSystem.IsValid(a.EffectId) && EffectSystem_1.EffectSystem.SetTimeScale(a.EffectId, e)
        }
    }
    Init(t, i, e, s) {
        if (this.PbDataId = t, this.HandleId = i, this.LevelName = e, this.OnInitCallback = s, this
            .CurrentStateKey = 21, this.NextState = void 0, this.CurrentState = void 0, this.InTransition = !1,
            this.IsPlayBack = !1, this.Active = !0, this.CharacterForOrgan?.IsValid() && (this
                .CharRenderingComponent = this.CharacterForOrgan.D_AddComponentByClass(UE
                    .CharRenderingComponent_C.StaticClass(), !1, this.D_GetTransform(), !1), this
                .CharRenderingComponent.Init(this.CharacterForOrgan.RenderType), this.CharRenderingKey = 0),
            this.CharRenderingComponents = new Map, this.SkeletalMeshActors)
            for (let t = 0; t < this.SkeletalMeshActors.Num(); t++) {
                var h, r = this.SkeletalMeshActors.Get(t);
                r && (h = r.AddComponentByClass(UE.CharRenderingComponent_C.StaticClass(), !1, MathUtils_1
                        .MathUtils.DefaultTransform, !1), this.CharRenderingComponents.set(h, t), h.Init(2),
                    r.SkeletalMeshComponent) && h.AddComponentByCase(0, r.SkeletalMeshComponent)
            }
        if (this.OnEffectFinishCallback = t => {
                this.ActiveEffectInfoMap?.delete(t)
            }, this.OnEffectPlayingCallback = t => {
                t = this.ActiveEffectInfoMap?.get(t);
                t && (t.IsPlaying = !0), this.CheckAllEffectPlaying() && EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying, this.HandleId)
            }, this.States)
            for (let t = 0; t < this.States.Num(); t++)
                if (this.States.IsValidIndex(t)) {
                    var o = this.States.GetKey(t),
                        a = this.States.Get(o);
                    if (a && a.CrossStateEffects)
                        for (let t = 0; t < a.CrossStateEffects.Num(); t++) {
                            var n = a.CrossStateEffects.Get(t);
                            n && n.Effect && (this.CrossStateEffectActors || (this.CrossStateEffectActors =
                                new Set), this.CrossStateEffectActors.add(n.Effect))
                        }
                } if (this.ReferenceActors?.Num()) {
            this.ActorsOriginalRelTransform = new Map;
            for (let t = 0; t < this.ReferenceActors.Num(); ++t) {
                var c, l = this.ReferenceActors.GetKey(t),
                    l = this.ReferenceActors.Get(l);
                l && (c = l.D_GetTransform()
                    .GetRelativeTransform(this.D_GetTransform()), this.ActorsOriginalRelTransform.set(l, c))
            }
        }
        if (this.RevertMaterialComponentsMaps = new Map, this.States)
            for (let t = 0, i = this.States.Num(); t < i; ++t) {
                var f = this.States.GetKey(t),
                    f = this.States.Get(f),
                    v = new Array;
                v.push(f.SkeletalMeshDestructible.PlayDestructionAllImmediately), v.push(f
                    .SkeletalMeshDestructible.CanPlayDestructionWhenHit);
                for (const m of v)
                    for (let t = 0, i = m.Num(); t < i; ++t) {
                        var d = m.Get(t);
                        d?.IsValid() && this.SkeletalMeshDestructibleActors.add(d)
                    }
            }
        if (this.TagsAndCorrespondingEffects)
            for (let t = 0, i = this.TagsAndCorrespondingEffects.Num(); t < i; ++t) {
                var S = this.TagsAndCorrespondingEffects.GetKey(t),
                    _ = this.TagsAndCorrespondingEffects.Get(S);
                for (let t = 0, i = _.SkeletalMeshDestructibleActors.Num(); t < i; ++t) {
                    var g = _.SkeletalMeshDestructibleActors.Get(t);
                    g?.IsValid() && this.SkeletalMeshDestructibleActors.add(g)
                }
            }
        if (this.SkeletalMeshDestructibleActors && 0 < this.SkeletalMeshDestructibleActors.size) {
            this.SkeletalMeshDestructibleActorInitCount = 0;
            for (const u of this.SkeletalMeshDestructibleActors) u.TrunksInitializedDelegate.Bind(this
                .OnTrunksInitialized)
        } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 57, "正常显示SceneInteractionActor", [
            "LevelName", this.LevelName
        ]), this.OnInitCallback?.();
        ModelManager_1.ModelManager.LevelPrefabConfigModel?.IsCloseUroPrefab(this.LevelName) || this
            .ApplyAnimOptimizationParams()
    }
    Clear() {
        if ((this.SkeletalMeshDestructibleActorsInternal = void 0) !== this.ActiveSequenceDirectorMap)
            for (var [t] of this.ActiveSequenceDirectorMap) this.StopSequence(t)
    }
    GetActorByKey(t) {
        if (this.ReferenceActors) return this.ReferenceActors.Get(t)
    }
    GetRefActorsByTag(t) {
        if (this.TagsAndCorrespondingEffects) return this.TagsAndCorrespondingEffects.Get(t)
            ?.Actors
    }
    GetAllActor() {
        if (this.ReferenceActors) return this.ReferenceActors
    }
    GetActorOriginalRelTransform(t) {
        if (this.ActorsOriginalRelTransform && t?.IsValid()) return this.ActorsOriginalRelTransform.get(t)
    }
    GetCurrentState() {
        return this.CurrentStateKey
    }
    PlayEffect(i, e) {
        if (i?.IsValid()) {
            var s = this.EffectsInheritTimeDilation?.Contains(i) ?? !1,
                e = (i.Play(e), (0, puerts_1.$ref)(void 0)),
                e = (i.GetHandle(e), (0, puerts_1.$unref)(e));
            if (EffectSystem_1.EffectSystem.IsValid(e)) {
                void 0 === this.ActiveEffectInfoMap && (this.ActiveEffectInfoMap = new Map);
                let t = this.ActiveEffectInfoMap.get(e);
                t || ((t = new EffectInfo(i, s))
                        .EffectId = e, this.ActiveEffectInfoMap.set(e, t)), EffectSystem_1.EffectSystem
                    .IsPlaying(e) ? t.IsPlaying = !0 : (t.IsPlaying = !1, EffectSystem_1.EffectSystem
                        .DynamicRegisterSpawnCallback(e, this.OnEffectPlayingCallback)), t
                    .IsInheritTimeDilation && EffectSystem_1.EffectSystem.SetTimeScale(e, this
                        .CustomTimeDilation), EffectSystem_1.EffectSystem.AddFinishCallback(e, this
                        .OnEffectFinishCallback), this.OverrideEffectParmaFunc && i === this
                    .OverrideEffectActor && this.OverrideEffectParmaFunc()
            }
        }
    }
    CheckAllEffectPlaying() {
        if (!this.ActiveEffectInfoMap) return !1;
        for (const t of this.ActiveEffectInfoMap.values())
            if (!t.IsPlaying) return !1;
        return !0
    }
    StopEffect(t, i, e) {
        t?.IsValid() && t.Stop(i, e)
    }
    PlaySequence(i, t, e, s) {
        if (this.Active) {
            void 0 === this.DirectorConfigMap && (this.DirectorConfigMap = new Map), this.DirectorConfigMap.set(
                i, new SequenceDirectorConfig(t)), i.SetActorTickEnabled(!0);
            var h = i?.GetComponentByClass(UE.AkComponent.StaticClass());
            h?.IsValid() && h.SetComponentTickEnabled(!0), this.GetKuroSceneInteractionActorSystem()
                .SetSequenceWithTargetLevelActor(i, t.Sequence, this);
            for (let t = 0; t < e.Num(); t++) {
                var r = e.Get(t);
                r && this.GetKuroSceneInteractionActorSystem()
                    .BindActorToLevelSequenceActor(r, i, UE.KismetSystemLibrary.GetDisplayName(r))
            }
            if (this.OverrideSeqBindActors?.size)
                for (var [o, a] of this.OverrideSeqBindActors) a.IsValid() && this
                    .GetKuroSceneInteractionActorSystem()
                    .BindActorToLevelSequenceActor(a, i, o);
            i.SequencePlayer && (ModelManager_1.ModelManager.MechanismTimelineModel.RegisterSequenceContext(i
                    .SequencePlayer, new MechanismDefine_1.MechanismEventLevelPrefabContext(this.PbDataId,
                        this.HandleId)), this.IsPlayBack = !1, t.IsLoop ? t.Reverse ? i.SequencePlayer
                .PlayReverseLooping() : i.SequencePlayer.PlayLooping() : t.Reverse ? i.SequencePlayer
                .PlayReverse() : i.SequencePlayer.Play(), s && (h = (t.Reverse ? i.SequencePlayer
                        .GetStartTime() : i.SequencePlayer.GetEndTime())
                    .Time, s = new UE.MovieSceneSequencePlaybackParams(h, 0, "", 0, 0), i.SequencePlayer
                    .SetPlaybackPosition(s)), i.SequencePlayer.SetPlayRate(t.PlayRate * this
                    .CustomTimeDilation))
        }
    }
    StopSequence(t) {
        var t = this.GetDirectorBySequence(t);
        t && (t.SequencePlayer.Stop(), t.SetActorTickEnabled(!1), (t = t?.GetComponentByClass(UE.AkComponent
                .StaticClass()))
            ?.IsValid()) && t.SetComponentTickEnabled(!1)
    }
    PlayKuroSkeletalMeshDestruction(t, i) {
        this.CurrentState?.SkeletalMeshDestructible.CanPlayDestructionWhenHit && t.IsA(UE.KuroDestructibleActor
                .StaticClass()) && -1 !== this.CurrentState.SkeletalMeshDestructible.CanPlayDestructionWhenHit
            .FindIndex(t) && this.PlaySkeletalMeshDestruction(t, i, this.CurrentState.SkeletalMeshDestructible
                .HitInfo)
    }
    OverrideKuroDestructibleActorPhysicsVelocity(t) {
        var i, e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.PbDataId);
        (t.KuroDestructibleDestructionAsset?.bTrunksKeepLinearVelocity || t.KuroDestructibleDestructionAsset
            ?.bTrunksKeepAngularVelocity) && e?.Valid && e.Entity?.Valid && (e = e.Entity.CheckGetComponent(1),
                i = t.GetProxyMeshComponent(), e) && (e = e.Owner?.GetComponentByClass(UE.PrimitiveComponent
                .StaticClass()))
            ?.IsValid() && e.IsSimulatingPhysics() && i?.IsValid() && (t.KuroDestructibleDestructionAsset
                ?.bTrunksKeepLinearVelocity && i.SetPhysicsLinearVelocity(e.GetPhysicsLinearVelocity()), t
                .KuroDestructibleDestructionAsset?.bTrunksKeepAngularVelocity) && i
            .SetPhysicsAngularVelocityInDegrees(e.GetPhysicsAngularVelocityInDegrees())
    }
    PlaySkeletalMeshDestruction(s, t, h) {
        if (s?.IsValid())
            if (t) s.SetActorHiddenInGame(!0), s.SetActorEnableCollision(!1);
            else {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 57,
                    "[SceneInteractionActor]PlaySkeletalMeshDestruction", ["DestructActor:", s.GetName()], [
                        "Location:", s.K2_GetActorLocation()
                    ]), this.OverrideKuroDestructibleActorPhysicsVelocity(s);
                let t = void 0,
                    i = void 0,
                    e = 1;
                switch (h?.HitType) {
                    case 1:
                        this.RangeOtherActorLocation && (t = this.RangeOtherActorLocation);
                        break;
                    case 3:
                        this.RangeOtherActorLocation && (t = this.RangeOtherActorLocation), this
                            .RangeOtherActorVelocityProxy && (e = LevelGamePlayUtils_1.LevelGamePlayUtils
                                .GetValueInCurveFloatRange(h.ImpulseStrengthFloatRange, this
                                    .RangeOtherActorVelocityProxy.Size()), i = this.RangeOtherActorVelocityProxy
                                .ToUeVector());
                        break;
                    case 2:
                        this.RangeOtherActorLocation && (t = this.RangeOtherActorLocation), this
                            .RangeOtherActorVelocityProxy && (i = this.RangeOtherActorVelocityProxy
                            .ToUeVector(), e = this.RangeOtherActorVelocityProxy.Size());
                        break;
                    case 0:
                        this.HitLocation && (t = this.HitLocation), i = this.HitDirection, e = i.Size()
                }
                void 0 === t && (t = this.HitLocation ?? s.D_K2_GetActorLocation()), void 0 === i && (i = this
                    .HitDirection, e = i.Size()), s.D_ApplyDamage(DEFAULT_DAMAGE_AMOUNT, t, i, e)
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 72, "可破坏物SceneInteractionActor配置有错", [
            "LevelName", this.LevelName
        ], ["CurrentState", this.CurrentState])
    }
    GetActiveSequencePlaybackProgress(i) {
        var i = this.GetDirectorBySequence(i),
            e = i?.SequencePlayer;
        if (i && e?.IsValid()) {
            i = this.DirectorConfigMap?.get(i);
            if (i) {
                var s = e.GetDuration()
                    .Time,
                    s = s.FrameNumber.Value + s.SubFrame;
                if (!(s < 1)) {
                    var h = e.GetStartTime()
                        .Time,
                        r = e.GetEndTime()
                        .Time,
                        h = h.FrameNumber.Value + h.SubFrame,
                        r = r.FrameNumber.Value + r.SubFrame;
                    if (!(r < h)) {
                        e = e.GetCurrentTime()
                            .Time, e = e.FrameNumber.Value + e.SubFrame;
                        let t = 0;
                        return t = i.Reverse ? r - e : e - h, t = MathUtils_1.MathUtils.Clamp(t, h, r),
                            MathUtils_1.MathUtils.Clamp(t / s, 0, 1)
                    }
                }
            }
        }
    }
    SetActiveSequencePlaybackProgress(i, e) {
        var i = this.GetDirectorBySequence(i),
            s = i?.SequencePlayer;
        if (i && s?.IsValid()) {
            i = this.DirectorConfigMap?.get(i);
            if (i) {
                var h = s.GetDuration()
                    .Time,
                    h = h.FrameNumber.Value + h.SubFrame,
                    e = h * MathUtils_1.MathUtils.Clamp(e, 0, 1);
                if (!(h < 1 || h < e)) {
                    var h = s.GetStartTime()
                        .Time,
                        r = s.GetEndTime()
                        .Time,
                        h = h.FrameNumber.Value + h.SubFrame,
                        r = r.FrameNumber.Value + r.SubFrame;
                    if (!(r < h)) {
                        let t = 0;
                        t = i.Reverse ? r - e : h + e, t = MathUtils_1.MathUtils.Clamp(t, h, r);
                        i = Math.floor(t), e = t - i, h = new UE.FrameTime(new UE.FrameNumber(i), e), r = s
                            .GetCurrentTime()
                            .Time, i = r.FrameNumber.Value + r.SubFrame;
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39,
                                "SetActiveSequencePlaybackProgress", ["current", i], ["new", t]), MathUtils_1
                            .MathUtils.IsNearlyEqual(i, t, MathUtils_1.MathUtils.KindaSmallNumber) || (e =
                                new UE.MovieSceneSequencePlaybackParams(h, 0, "", 0, 0), s.SetPlaybackPosition(
                                    e))
                    }
                }
            }
        }
    }
    SetActorCollisionProfile(i) {
        if (i)
            for (let t = 0; t < i.Num(); t++) {
                var e = i.GetKey(t),
                    s = i.Get(e);
                if (e && s) {
                    let t = void 0;
                    if ((t = e.GetComponentByClass(UE.StaticMeshComponent.StaticClass())) || (t = e
                            .GetComponentByClass(UE.ShapeComponent.StaticClass()))) {
                        if (t.GetCollisionProfileName() === s.Name) return;
                        t.SetCollisionProfileName(s.Name, !0)
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 79, "场景交互物状态机碰撞预设配置不合法, 检查配置", [
                    "交互物Actor", this.LevelName
                ], ["碰撞Actor", e], ["碰撞Profile", s])
            }
    }
    GetActiveTagSequencePlaybackProgress(t) {
        t = this.TagsAndCorrespondingEffects?.Get(t)
            ?.Sequence?.Sequence;
        if (t) return this.GetActiveSequencePlaybackProgress(t)
    }
    SetActiveTagSequencePlaybackProgress(t, i) {
        t = this.TagsAndCorrespondingEffects?.Get(t)
            ?.Sequence?.Sequence;
        t && this.SetActiveSequencePlaybackProgress(t, i)
    }
    GetActiveSequenceDurationTime(t) {
        var t = this.GetDirectorBySequence(t),
            i = t?.SequencePlayer;
        if (t && i?.IsValid() && this.DirectorConfigMap?.get(t)) {
            t = i.GetDuration(), i = t.Time.FrameNumber.Value + t.Time.SubFrame;
            if (!(i < 1)) return i * (t.Rate.Denominator / t.Rate.Numerator)
        }
    }
    GetActiveSequenceRemainTime(e) {
        var s, e = this.GetDirectorBySequence(e),
            h = e?.SequencePlayer;
        if (e && h?.IsValid() && this.DirectorConfigMap?.get(e)) {
            let t = 0,
                i = 0;
            if (i = h.IsReversed() ? (e = h.GetStartTime(), s = h.GetCurrentTime(), t = s.Time.FrameNumber
                    .Value + s.Time.SubFrame - e.Time.FrameNumber.Value - e.Time.SubFrame, s.Rate.Denominator /
                    s.Rate.Numerator) : (e = h.GetEndTime(), s = h.GetCurrentTime(), t = e.Time.FrameNumber
                    .Value + e.Time.SubFrame - s.Time.FrameNumber.Value - s.Time.SubFrame, s.Rate.Denominator /
                    s.Rate.Numerator), !(t < 1)) return t * i
        }
    }
    GetActiveTagSequenceDurationTime(t) {
        t = this.TagsAndCorrespondingEffects?.Get(t)
            ?.Sequence?.Sequence;
        if (t) return this.GetActiveSequenceDurationTime(t)
    }
    SetActiveSequenceDurationTime(t, i) {
        var e, s, t = this.GetDirectorBySequence(t),
            h = t?.SequencePlayer;
        t && h?.IsValid() && (!(t = this.DirectorConfigMap?.get(t)) || (s = (e = h.GetDuration())
            .Time.FrameNumber.Value + e.Time.SubFrame) < 1 || (s = s * (e.Rate.Denominator / e.Rate
            .Numerator) / i) && isFinite(s) && !isNaN(s) && !MathUtils_1.MathUtils.IsNearlyZero(s) && (t
            .PlayRateOverride = s, h.SetPlayRate(s * this.CustomTimeDilation)))
    }
    SetActiveTagSequenceDurationTime(t, i) {
        t = this.TagsAndCorrespondingEffects?.Get(t)
            ?.Sequence?.Sequence;
        t && this.SetActiveSequenceDurationTime(t, i)
    }
    PauseActiveSequence(t) {
        var t = this.GetDirectorBySequence(t),
            i = t?.SequencePlayer;
        t && i?.IsValid() && (i.IsPaused() || i.Pause())
    }
    PauseActiveTagSequence(t) {
        t = this.TagsAndCorrespondingEffects?.Get(t)
            ?.Sequence?.Sequence;
        t && this.PauseActiveSequence(t)
    }
    ResumeActiveSequence(t, i = !1) {
        var t = this.GetDirectorBySequence(t),
            e = t?.SequencePlayer;
        t && e?.IsValid() && (t = this.DirectorConfigMap?.get(t)) && (e.IsPlaying() && e.Pause(), t
            .ReverseOverride = i ? !t.UeConfig.Reverse : t.UeConfig.Reverse, t.Reverse ? t.IsLoop ? e
            .PlayReverseLooping() : e.PlayReverse() : t.IsLoop ? e.PlayLooping() : e.Play())
    }
    ResumeActiveTagSequence(t, i = !1) {
        t = this.TagsAndCorrespondingEffects?.Get(t)
            ?.Sequence?.Sequence;
        t && this.ResumeActiveSequence(t, i)
    }
    GetIsActiveSequencePlayReverseFromConfig(t) {
        var t = this.GetDirectorBySequence(t),
            i = t?.SequencePlayer;
        if (t && i?.IsValid()) {
            i = this.DirectorConfigMap?.get(t);
            if (i) return i.Reverse !== i.UeConfig.Reverse
        }
    }
    GetIsActiveTagSequencePlayReverseFromConfig(t) {
        t = this.TagsAndCorrespondingEffects?.Get(t)
            ?.Sequence?.Sequence;
        if (t) return this.GetIsActiveSequencePlayReverseFromConfig(t)
    }
    PlayActiveSequenceTo(i, e, s = !1) {
        var i = this.GetDirectorBySequence(i),
            h = i?.SequencePlayer;
        if (i && h?.IsValid()) {
            i = this.DirectorConfigMap?.get(i);
            if (i) {
                var r = h.GetDuration()
                    .Time,
                    r = r.FrameNumber.Value + r.SubFrame,
                    e = r * MathUtils_1.MathUtils.Clamp(e, 0, 1);
                if (!(r < 1 || r < e)) {
                    var r = h.GetStartTime()
                        .Time,
                        o = h.GetEndTime()
                        .Time,
                        r = r.FrameNumber.Value + r.SubFrame,
                        o = o.FrameNumber.Value + o.SubFrame;
                    if (!(o < r)) {
                        let t = 0;
                        i.ReverseOverride = s ? !i.UeConfig.Reverse : i.UeConfig.Reverse, t = i.Reverse ? o -
                            e : r + e, t = MathUtils_1.MathUtils.Clamp(t, r, o);
                        s = Math.floor(t), e = t - s, r = new UE.FrameTime(new UE.FrameNumber(s), e), o = h
                            .GetCurrentTime()
                            .Time, s = o.FrameNumber.Value + o.SubFrame;
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39, "PlayActiveSequenceTo", [
                            "current", s
                        ], ["target", t]), MathUtils_1.MathUtils.IsNearlyEqual(s, t, MathUtils_1.MathUtils
                            .KindaSmallNumber) || (e = new UE.MovieSceneSequencePlaybackParams(r, 0, "", 0,
                            0), h.PlayTo_Circle(e, !1, !i.Reverse))
                    }
                }
            }
        }
    }
    PlayActiveTagSequenceTo(t, i, e = !1) {
        t = this.TagsAndCorrespondingEffects?.Get(t)
            ?.Sequence?.Sequence;
        t && this.PlayActiveSequenceTo(t, i, e)
    }
    PlayState(t, i, e, s) {
        t && (this.PlayStateSequence(t, e), this.PlayStateMontage(t, i), this.PlayStateEffect(t), this
            .PlayStateMaterialController(t, e), this.PlayStateCharMaterialControllerNew(t), this
            .PlayStateCrossStateEffects(t), this.PostStateAkEvent(t, e), this.SetStateActorShow(t), this
            .SetStateActorHide(t), this.PlayStateBasedEffect(t, s), this.PlayStateSkeletalMeshDestruction(t,
                e), this.PlayStateBpMaterialRuntimeParUpdate(t), this.SetStateActorCollisionProfile(t, i),
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderScene", 13, "场景交互物切换状态", ["Actor", this
                .LevelName
            ], ["HandleID", this.HandleId], ["已切换状态到:", this.CurrentStateKey + 1]), this.CurrentState = t,
            this.IsAbpAnimPlayEnd = !1)
    }
    PlayStateSequence(t, i) {
        var e;
        t.Sequence.Sequence && ((e = this.ActiveSequencePlayer?.Sequence) && e !== t.Sequence.Sequence && this
            .StopSequence(e), e = this.CreateDirectorBySequence(t.Sequence.Sequence)) && (this
            .ActiveSequencePlayer = e.SequencePlayer, this.PlaySequence(e, t.Sequence, t.Actors, i))
    }
    PlayStateMontage(i, e) {
        if (i.AnimMontage.SkeletalMesh && i.AnimMontage.Montage && (!e?.AnimMontage.Montage || e.AnimMontage
                .Montage !== i.AnimMontage.Montage)) {
            void 0 === this.SkeletalMontageConfigMap && (this.SkeletalMontageConfigMap = new Map);
            let t = this.SkeletalMontageConfigMap.get(i.AnimMontage.SkeletalMesh);
            t || (t = new SkeletalMontageConfig(i.AnimMontage), this.SkeletalMontageConfigMap.set(i.AnimMontage
                .SkeletalMesh, t));
            var s, h = i.AnimMontage.SkeletalMesh.SkeletalMeshComponent;
            (void 0 === e || i.AnimMontage.SkeletalMesh.bHidden || h.bHiddenInGame) && (t
            .IsPendingApplyProps() || (t.PendingCompHiddenInGame = h.bHiddenInGame, t
                    .PendingCompVisibilityBasedAnimTickOption = h.VisibilityBasedAnimTickOption), t
                .PendingFrameCount = 2, h.VisibilityBasedAnimTickOption = 0, h.SetHiddenInGame(!0)), 0 === h
                .GetAnimationMode() && (e = h.GetAnimInstance()) ? (s = e) ? (s.SetState(i.Name), s.SetPlayRate(
                    this.CustomTimeDilation)) : e.Montage_Play(i.AnimMontage.Montage, i.AnimMontage.PlayRate *
                    this.CustomTimeDilation) : (h.PlayAnimation(i.AnimMontage.Montage, i.AnimMontage.Loop), h
                    .SetPlayRate(i.AnimMontage.PlayRate * this.CustomTimeDilation))
        }
    }
    ApplyAnimOptimizationParams(i = !0) {
        if (this.AllSkeletalMeshActors) {
            var e = Info_1.Info.IsMobilePlatform(),
                s = new UE.AnimUpdateRateParameters;
            for (let t = 0; t < this.AllSkeletalMeshActors.Num(); t++) {
                var h = this.AllSkeletalMeshActors.Get(t);
                if (h) {
                    h = h.SkeletalMeshComponent;
                    if (h) {
                        var r = h.LODInfo.Num();
                        if (i) s.bShouldUseDistanceMap = !0, s.BaseVisibleDistanceThresholds.Empty(), s
                            .BaseVisibleDistanceThresholds.Add(e ? 500 : 800), s.BaseVisibleDistanceThresholds
                            .Add(e ? 1e3 : 1500), s.BaseVisibleDistanceThresholds.Add(e ? 1500 : 4e3), s
                            .BaseVisibleDistanceThresholds.Add(e ? 2e3 : 5e3), s.BaseVisibleDistanceThresholds
                            .Add(e ? 3e3 : 8e3);
                        else {
                            s.bShouldUseLodMap = !0, s.LODToFrameSkipMap.Empty();
                            for (let t = 0; t < r; t++) {
                                var o = t < 2 ? 0 : t - 1;
                                s.LODToFrameSkipMap.Add(t, o)
                            }
                        }
                        s.BaseNonRenderedUpdateRate = e ? 15 : 8, s.MaxEvalRateForInterpolation = 8;
                        var a = (0, puerts_1.$ref)(s);
                        h.SetAnimUpdateRateParameters(a), (0, puerts_1.$unref)(a), h
                            .bEnableUpdateRateOptimizations = !0, h.VisibilityBasedAnimTickOption = 3, h
                            .bUpdateOverlapsOnAnimationFinalize = !1
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 31,
                    "AllSkeletalMeshActors中有空的值，请找对应策划进行修改", ["LevelName", this.LevelName])
            }
        }
    }
    PlayStateEffect(i) {
        if (i.Effects) {
            for (let t = 0; t < i.Effects.Num(); t++) this.PendingStateEffects.push(i.Effects.Get(t));
            this.PendingStateEffectTickId = TickSystem_1.TickSystem.Add(t => {
                    this.PendingPlayStateEffect()
                }, "SceneInteractionActor.PendingStateEffectTick", 0, !0)
                .Id
        }
    }
    PendingPlayStateEffect() {
        var t;
        0 === this.PendingStateEffects.length ? (this.RemovePendingStateEffectTick(), this
            .CheckAllEffectPlaying() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnSceneInteractionAllEffectPlaying, this.HandleId)) : (t = this.PendingStateEffects
        ?.shift()) && this.PlayEffect(t, "[SceneInteractionActor.PendingPlayStateEffect]")
    }
    RemovePendingStateEffectTick() {
        this.PendingStateEffectTickId !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(
                this.PendingStateEffectTickId), this.PendingStateEffectTickId = TickSystem_1.TickSystem
            .InvalidId)
    }
    PlayStateMaterialController(t, e) {
        var s, h = t.MaterialControllers;
        if (h)
            for (let i = 0; i < h.Num(); i++) {
                if (h.Get(i)
                    .Materials) {
                    var r = h.Get(i)
                        .Materials,
                        o = h.Get(i)
                        .Actors;
                    for (let t = 0; t < o.Num(); t++) {
                        var a = o.Get(t)
                            .K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                        for (let t = 0; t < a.Num(); t++) {
                            var n = a.Get(t),
                                c = (h.Get(i)
                                    .IsRevertMaterial || this.RevertMaterialComponentsMaps?.set(n, new Map), n
                                    .GetNumMaterials()),
                                l = n.GetMaterials();
                            for (let t = 0; t < c; t++) h.Get(i)
                                .IsRevertMaterial || this.RevertMaterialComponentsMaps?.get(n)
                                ?.set(t, l.Get(t)), n.SetMaterial(t, r)
                        }
                    }
                }
                for (let t = 0; t < h.Get(i)
                    .Actors.Num(); t++) h.Get(i)
                    .Actors.Get(t) && h.Get(i)
                    .Data && (s = ItemMaterialManager_1.ItemMaterialManager.AllActorControllerInfoMap.get(h.Get(
                                i)
                            .TailIndex = ItemMaterialManager_1.ItemMaterialManager.AddMaterialData(h.Get(i)
                                .Actors.Get(t), h.Get(i)
                                .Data))
                        ?.GetLifeTimeController(), e) && s?.JumpToEnd()
            }
    }
    PlayStateCharMaterialControllerNew(i) {
        if (i.CharacterDataGroupForOrgan?.IsValid() && this.CharRenderingComponents) {
            var t = this.CharRenderingComponents.keys(),
                e = Array.from(t),
                s = e.length;
            for (let t = 0; t < s; t++) {
                var h = e[t].AddMaterialControllerDataGroup(i.CharacterDataGroupForOrgan);
                this.CharRenderingComponents.set(e[t], h)
            }
        }
    }
    PlayTagCharMaterialControllerNew(t) {
        var i = t.CharacterDataGroupForOrgan;
        if (i?.IsValid() && this.CharRenderingComponents) {
            var t = this.CharRenderingComponents.keys(),
                e = Array.from(t),
                s = e.length;
            for (let t = 0; t < s; t++) {
                var h = e[t].AddMaterialControllerDataGroup(i);
                this.CharRenderingComponents.set(e[t], h), this.TagCharDaHandleList || (this
                    .TagCharDaHandleList = []), this.TagCharDaHandleList.push(h)
            }
        }
    }
    PlayStateCrossStateEffects(i) {
        if (i.CrossStateEffects) {
            const o = new Set;
            for (let t = 0; t < i.CrossStateEffects.Num(); t++) {
                var e, s, h, r = i.CrossStateEffects.Get(t);
                r && r.Effect?.IsValid() && (e = r.Effect, o.add(e), s = (0, puerts_1.$ref)(void 0), e
                    .GetHandle(s), s = (0, puerts_1.$unref)(s), EffectSystem_1.EffectSystem.IsValid(s) ? (
                        h = r.EffectExtraState, EffectSystem_1.EffectSystem.SetEffectExtraState(s, h)) :
                    this.PendingCrossStateEffects.set(e, r.EffectExtraState))
            }
            this.CrossStateEffectActors?.forEach(t => {
                    o.has(t) || (this.PendingCrossStateEffects.has(t) && this.PendingCrossStateEffects
                        .delete(t), this.StopEffect(t,
                            "[SceneInteractionActor.PlayStateCrossStateEffects]", !1))
                }), 0 < this.PendingCrossStateEffects.size && this.PendingCrossStateEffectTickId ===
                TickSystem_1.TickSystem.InvalidId && (this.PendingCrossStateEffectTickId = TickSystem_1
                    .TickSystem.Add(t => {
                        this.PendingPlayCrossStateEffect()
                    }, "SceneInteractionActor.PendingCrossStateEffectTick", 0, !0)
                    .Id)
        }
    }
    PendingPlayCrossStateEffect() {
        var t, i, e;
        0 === this.PendingCrossStateEffects.size ? (this.RemovePendingCrossStateEffectTick(), this
            .CheckAllEffectPlaying() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnSceneInteractionAllEffectPlaying, this.HandleId)) : (t = this.PendingCrossStateEffects
            ?.entries()
            .next()
            .value) && (e = t[0], t = t[1], this.PendingCrossStateEffects.delete(e), this.PlayEffect(e,
                "[SceneInteractionActor.PendingPlayCrossStateEffect]"), i = (0, puerts_1.$ref)(void 0), e
            .GetHandle(i), e = (0, puerts_1.$unref)(i), EffectSystem_1.EffectSystem.SetEffectExtraState(e,
                t))
    }
    RemovePendingCrossStateEffectTick() {
        this.PendingCrossStateEffectTickId !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem
            .Remove(this.PendingCrossStateEffectTickId), this.PendingCrossStateEffectTickId = TickSystem_1
            .TickSystem.InvalidId)
    }
    PlayStateSkeletalMeshDestruction(i, e) {
        var s = i.SkeletalMeshDestructible.PlayDestructionAllImmediately.Num();
        if (!(s <= 0))
            for (let t = 0; t < s; t++) {
                var h = i.SkeletalMeshDestructible.PlayDestructionAllImmediately.Get(t);
                this.PlaySkeletalMeshDestruction(h, e, i.SkeletalMeshDestructible.HitInfo)
            }
    }
    PlayTagSkeletalMeshDestruction(e, s) {
        var h = e.SkeletalMeshDestructibleActors;
        if (h)
            for (let t = 0, i = h.Num(); t < i; t++) {
                var r = h.Get(t);
                this.PlaySkeletalMeshDestruction(r, s, e.HitInfo)
            }
    }
    PlayTagSequence(t, i) {
        var e, s = t.Sequence;
        s && (e = s.Sequence) && (e = this.CreateDirectorBySequence(e)) && this.PlaySequence(e, s, t.Actors, i)
    }
    StopTagSequence(t) {
        t = t.Sequence?.Sequence;
        t && this.StopSequence(t)
    }
    PlayTagEffect(t, i) {
        var e = i.Effects;
        if (e) {
            var s = [],
                h = e.Num();
            for (let t = 0; t < h; t++) s.push(e.Get(t));
            this.PendingTagEffects.set(t, s), this.PendingTagEffectTickId !== TickSystem_1.TickSystem
                .InvalidId && TickSystem_1.TickSystem.Has(this.PendingTagEffectTickId) && (TickSystem_1
                    .TickSystem.Remove(this.PendingTagEffectTickId), this.PendingTagEffectTickId = TickSystem_1
                    .TickSystem.InvalidId), this.PendingTagEffectTickId = TickSystem_1.TickSystem.Add(() => {
                    this.PendingPlayTagEffect()
                }, "SceneInteractionActor.PendingTagEffectTick", 0, !0)
                .Id
        }
    }
    PendingPlayTagEffect() {
        if (0 === this.PendingTagEffects.size) this.RemovePendingTagEffectTick(), this
        .CheckAllEffectPlaying() && this.IsValid() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnSceneInteractionAllEffectPlaying, this.HandleId);
        else {
            var i, e, s, h = [];
            let t = void 0;
            for ([i, e] of this.PendingTagEffects) {
                if (0 !== e.length) {
                    t = e;
                    break
                }
                h.push(i)
            }
            for (const r of h) this.PendingTagEffects.delete(r);
            void 0 === t || 0 === t.length ? this.RemovePendingTagEffectTick() : (s = t.shift()) && this
                .PlayEffect(s, "[SceneInteractionActor.PendingPlayTagEffect]")
        }
    }
    RemovePendingTagEffectTick() {
        this.PendingTagEffectTickId !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(
                this.PendingTagEffectTickId), this.PendingTagEffectTickId = TickSystem_1.TickSystem
            .InvalidId)
    }
    StopTagEffect(t, i) {
        this.PendingTagEffects.delete(t);
        var e = i?.Effects;
        if (e) {
            var s = e.Num();
            for (let t = 0; t < s; t++) this.StopEffect(e.Get(t), "[SceneInteractionActor.StopTagEffect]", !1)
        }
        var h = i?.EndEffects;
        if (h) {
            var r = h.Num();
            for (let t = 0; t < r; t++) this.PlayEffect(h.Get(t),
                "[SceneInteractionActor.StopTagEffect:PlayingEndEffects]")
        }
    }
    PlayTagMaterialController(t) {
        var i = t.MaterialControllers;
        if (i) {
            var e = i.Num();
            for (let t = 0; t < e; t++) {
                var s = i.Get(t),
                    h = s.Materials,
                    r = s.Actors,
                    o = r.Num();
                if (h)
                    for (let t = 0; t < o; t++) {
                        var a = (0, puerts_1.$ref)(void 0),
                            n = r.Get(t),
                            c = (n.GetAttachedActors(a), (0, puerts_1.$unref)(a));
                        for (let t = 0; t < c.Num(); t++) {
                            var l = c.Get(t)
                                .K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass()),
                                f = l.Num();
                            for (let t = 0; t < f; t++) {
                                var v = l.Get(t),
                                    d = (s.IsRevertMaterial || this.RevertMaterialComponentsMaps?.set(v,
                                        new Map), v.GetNumMaterials()),
                                    S = v.GetMaterials();
                                for (let t = 0; t < d; t++) s.IsRevertMaterial || this
                                    .RevertMaterialComponentsMaps?.get(v)
                                    ?.set(t, S.Get(t)), v.SetMaterial(t, h)
                            }
                        }
                        var _ = n.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass()),
                            g = _.Num();
                        for (let t = 0; t < g; t++) {
                            var m = _.Get(t),
                                u = (s.IsRevertMaterial || this.RevertMaterialComponentsMaps?.set(m, new Map), m
                                    .GetNumMaterials()),
                                y = m.GetMaterials();
                            for (let t = 0; t < u; t++) s.IsRevertMaterial || this.RevertMaterialComponentsMaps
                                ?.get(m)
                                ?.set(t, y.Get(t)), m.SetMaterial(t, h)
                        }
                    }
                for (let t = 0; t < o; t++) {
                    var A = r.Get(t),
                        E = s.Data;
                    A && E && (s.TailIndex = ItemMaterialManager_1.ItemMaterialManager.AddMaterialData(A, E))
                }
            }
        }
    }
    StopTagMaterialController(t) {
        var i = t.MaterialControllers;
        if (i) {
            var e = i.Num();
            for (let t = 0; t < e; t++) {
                var s = i.Get(t);
                if (s.IsRevertMaterial) {
                    if (s.Materials) {
                        var h = s.Actors,
                            r = h.Num();
                        for (let t = 0; t < r; t++) {
                            var o = h.Get(t)
                                .K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass()),
                                a = o.Num();
                            for (let t = 0; t < a; t++) {
                                var n = o.Get(t),
                                    c = this.RevertMaterialComponentsMaps?.get(n),
                                    l = n.GetNumMaterials();
                                for (let t = 0; t < l; t++) n.SetMaterial(t, c?.get(t))
                            }
                        }
                    }
                    this.CurrentState && this.PlayStateMaterialController(this.CurrentState, !0)
                }
                if (s.Actors) {
                    var f = s.Actors.Num();
                    for (let t = 0; t < f; t++) {
                        var v = s.TailIndex - t;
                        ItemMaterialManager_1.ItemMaterialManager.AllActorControllerInfoMap.has(v) &&
                            ItemMaterialManager_1.ItemMaterialManager.DisableActorData(v)
                    }
                }
            }
        }
    }
    PostTagAkEvent(t, i, e) {
        void 0 === this.PlayingTagAkEventHandle && (this.PlayingTagAkEventHandle = new Map);
        i = i.AkEvent;
        !i?.AkEvent || !i.AkEvent.IsInfinite && e || (i.AutoMerge ? this.PostAutoMergeEvent(i.AkEvent.GetName(),
            t.TagId, i.IsFollow) : this.PostTagEvent(i.AkEvent.GetName(), t, i.IsFollow))
    }
    PostAutoMergeEvent(t, i, e) {
        this.AkEventPostHandle.has(i) || (t = ControllerHolder_1.ControllerHolder.EffectAudioController
            .AddPlayEffectAudio(t, e ? this : this.D_GetTransform(), void 0, void 0, () => {
                this.AkEventPostHandle.delete(i)
            }, !e)) && this.AkEventPostHandle.set(i, t)
    }
    PostTagEvent(t, i, e) {
        this.PlayingTagAkEventHandle && !this.PlayingTagAkEventHandle.has(i) && (t = AudioSystem_1.AudioSystem
            .PostEvent(t, e ? this : this.D_GetTransform())) && this.PlayingTagAkEventHandle.set(i, t)
    }
    StopTagAkEvent(t) {
        var i = this.TagsAndCorrespondingEffects?.Get(t);
        i && this.StopTagAkEventNoBlueprint(t, i)
    }
    StopTagAkEventNoBlueprint(t, i) {
        void 0 !== this.PlayingTagAkEventHandle && (i = i.AkEvent)
            ?.AkEvent && (i.AutoMerge ? (i = this.AkEventPostHandle.get(t.TagId)) && (ControllerHolder_1
                .ControllerHolder.EffectAudioController.OnStopEffectAudio(i,
                    "SceneInteractionActor.StopTagAkEvent", !1), this.AkEventPostHandle.delete(t.TagId)) : (
                i = this.PlayingTagAkEventHandle.get(t)) && (AudioSystem_1.AudioSystem.ExecuteAction(i, 0),
                this.PlayingTagAkEventHandle.delete(t)))
    }
    PlayStateBasedEffect(i, e) {
        if (i.StateBasedEffect)
            for (let t = 0; t < i.StateBasedEffect.Num(); t++) {
                var s = i.StateBasedEffect.Get(t)
                    .StateBasedEffect;
                s?.IsValid() && (0 === e ? s.SetState(0) : 1 === e ? s.SetState(1) : 2 === e ? s.SetState(2) :
                    3 === e ? s.SetState(3) : 4 === e && s.SetState(4))
            }
    }
    PostStateAkEvent(i, t) {
        i = i.AkEvent;
        if (i.AkEvent) {
            var e = i.AkEvent.IsInfinite;
            if (e || !t) {
                this.StopCurrentStateAkEvent("PostStateAkEvent");
                let t = 0;
                (t = i.AutoMerge ? ControllerHolder_1.ControllerHolder.EffectAudioController.AddPlayEffectAudio(
                    i.AkEvent.GetName(), i.IsFollow ? this : this.D_GetTransform(), void 0, void 0, () => {
                        this.CurrentStateAkEventHandle = void 0
                    }, !i.IsFollow) : AudioSystem_1.AudioSystem.PostEvent(i.AkEvent.GetName(), i.IsFollow ?
                    this : this.D_GetTransform())) && (this.MergeCurrentStateAkEvent = i.AutoMerge, this
                    .CurrentStateAkEventHandle = t)
            }
        }
    }
    SetStateActorHide(t) {
        var e = t.HideActors;
        if (e)
            for (let t = 0, i = e.Num(); t < i; t++) {
                var s = e.Get(t);
                if (s && (s.SetActorHiddenInGame(!0), s.SetActorEnableCollision(!1)), s instanceof UE
                    .BP_EffectActor_C) {
                    this.PendingStateEffects.includes(s) && this.PendingStateEffects.splice(this
                        .PendingStateEffects.indexOf(s), 1);
                    for (const h of this.PendingTagEffects.values()) h.includes(s) && h.splice(h.indexOf(s), 1);
                    this.PendingCrossStateEffects.has(s) && this.PendingCrossStateEffects.delete(s)
                }
            }
    }
    SetStateActorShow(t) {
        var e = t.Actors;
        if (e)
            for (let t = 0, i = e.Num(); t < i; t++) {
                var s = e.Get(t);
                s && (s.SetActorHiddenInGame(!1), s.SetActorEnableCollision(!0))
            }
    }
    SetStateActorCollisionProfile(t, i) {
        i && (i = i.ExitStateActorCollisionProfile) && this.SetActorCollisionProfile(i);
        i = t.EnterStateActorCollisionProfile;
        i && this.SetActorCollisionProfile(i)
    }
    MakeActorProjection(t, i) {
        if (this.IsProjecting) Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 31,
            "当前已经在投影中，重复调用投影接口");
        else {
            var e = this.ActorsForProjection;
            if (this.ProjectionRootActor?.IsValid() || (this.ProjectionRootActor = UE.KuroActorManager
                    .D_SpawnActor(this.GetWorld(), UE.StaticMeshActor.StaticClass(), this.D_GetTransform()),
                    this.ProjectionRootActor.RootComponent.SetMobility(2)), e && e?.Num() && t) {
                this.IsProjecting = !0;
                for (let t = 0; t < e.Num(); t++) {
                    var s = UE.KuroStaticLibrary.SpawnActorFromAnother(e.Get(t));
                    if (s?.IsValid) {
                        if (s.K2_AttachToActor(this.ProjectionRootActor, void 0, 1, 1, 1, !0), this
                            .MaterialForProjection) {
                            var h = (0, puerts_1.$ref)(void 0),
                                r = (s.GetAttachedActors(h), (0, puerts_1.$unref)(h));
                            for (let t = 0; t < r.Num(); t++) {
                                var o = r.Get(t)
                                    .K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                                for (let t = 0; t < o.Num(); t++) {
                                    var a = o.Get(t),
                                        n = a.GetNumMaterials();
                                    for (let t = 0; t < n; t++) a.SetMaterial(t, this.MaterialForProjection)
                                }
                            }
                            var c = s.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                            for (let t = 0; t < c.Num(); t++) {
                                var l = c.Get(t),
                                    f = l.GetNumMaterials();
                                for (let t = 0; t < f; t++) l.SetMaterial(t, this.MaterialForProjection)
                            }
                        }
                        i && this.AddMatrialDataForChildrenActor(s, i)
                    }
                }
                this.ProjectionRootActor.D_K2_SetActorTransform(t, !1, void 0, !1)
            }
        }
    }
    UpdateProjectionActorTransform(t) {
        this.IsProjecting ? this.ProjectionRootActor?.IsValid() ? this.ProjectionRootActor
            .D_K2_SetActorTransform(t, !1, void 0, !1) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "RenderEffect", 31, "找不到投影的Root Actor") : this.MakeActorProjection(t)
    }
    AddMatrialDataForChildrenActor(t, i) {
        if (t.IsValid()) {
            var e = (0, puerts_1.$ref)(UE.NewArray(UE.Actor)),
                s = (t.GetAttachedActors(e), (0, puerts_1.$unref)(e));
            for (let t = 0; t < s.Num(); t++) {
                var h = s.Get(t);
                h.IsValid() && ItemMaterialManager_1.ItemMaterialManager.AddMaterialData(h, i)
            }
            ItemMaterialManager_1.ItemMaterialManager.AddMaterialData(t, i)
        }
    }
    RemoveActorProjection() {
        this.IsProjecting ? this.ProjectionRootActor?.IsValid() ? (this.IsProjecting = !1, this.DestroyActor(
            this.ProjectionRootActor)) : Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 31,
            "找不到投影的Root Actor") : Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 31,
            "当前不在投影中，无法移除投影")
    }
    DestroyActor(t) {
        var i = (0, puerts_1.$ref)(UE.NewArray(UE.Actor)),
            e = (t.GetAttachedActors(i), (0, puerts_1.$unref)(i));
        for (let t = 0; t < e.Num(); t++) this.DestroyActor(e.Get(t));
        t instanceof UE.BP_EffectActor_C && (t.StopEffect(), t.RemoveHandle()), t.K2_DestroyActor()
    }
    DestroySelf() {
        this.SkeletalMeshDestructibleActorsInternal = void 0, this.DestroyActor(this)
    }
    SetTagActorHide(t) {
        var e = t.HideActors;
        if (e)
            for (let t = 0, i = e.Num(); t < i; t++) {
                var s = e.Get(t);
                if (s && (s.SetActorHiddenInGame(!0), s.SetActorEnableCollision(!1)), s instanceof UE
                    .BP_EffectActor_C) {
                    this.PendingStateEffects.includes(s) && this.PendingStateEffects.splice(this
                        .PendingStateEffects.indexOf(s), 1);
                    for (const h of this.PendingTagEffects.values()) h.includes(s) && h.splice(h.indexOf(s), 1);
                    this.PendingCrossStateEffects.has(s) && this.PendingCrossStateEffects.delete(s)
                }
            }
    }
    ResetTagActorHide(t) {
        this.TagsAndCorrespondingEffects && (t = this.TagsAndCorrespondingEffects.Get(t)) && this
            .ResetTagActorHideNoBlueprint(t)
    }
    ResetTagActorHideNoBlueprint(t) {
        var e = t.HideActors;
        if (e)
            for (let t = 0, i = e.Num(); t < i; t++) {
                var s = e.Get(t);
                s && (s.SetActorHiddenInGame(!1), s.SetActorEnableCollision(!0))
            }
    }
    SetTagActorShow(t) {
        var e = t.Actors;
        if (e)
            for (let t = 0, i = e.Num(); t < i; t++) {
                var s = e.Get(t);
                s && (s.SetActorHiddenInGame(!1), s.SetActorEnableCollision(!0))
            }
    }
    ResetTagActorShow(t) {
        var e = t.Actors;
        if (e)
            for (let t = 0, i = e.Num(); t < i; t++) {
                var s = e.Get(t);
                s && (s.SetActorHiddenInGame(!0), s.SetActorEnableCollision(!1))
            }
    }
    SetTagStaticMehActorCollisionProfile(t) {
        t = t.AddTagActorCollisionProfile;
        t && this.SetActorCollisionProfile(t)
    }
    ResetTagStaticMehActorCollisionProfile(t) {
        t = t.RemoveTagActorCollisionProfile;
        t && this.SetActorCollisionProfile(t)
    }
    DoSwitchState(i) {
        if (i) {
            let t = !1;
            var i = this.ActiveSequencePlayer,
                e = i?.Sequence;
            if (i && e && i.IsPlaying() && (i.IsReversed() ? i.PlayReverseLooping(0) : i.PlayLooping(0), t = !
                0), this.CurrentState && (e = this.CurrentState.AnimMontage.SkeletalMesh
                ?.SkeletalMeshComponent) && (i = e.GetAnimInstance(), (e = this.CurrentState.AnimMontage
                        .Montage) && i?.Montage_IsPlaying(e) && i?.IsA(UE.AnimSingleNodeInstance
                .StaticClass()) ? (i.SetLooping(!1), t = !0) : i?.IsA(UE.ABP_LevelPrefabDaiyu_C
                .StaticClass()) && (t = !0)), t) return void(this.InWaitingForPlayableFinished = !0)
        }
        this.InWaitingForPlayableFinished = !1, this.TransitionState ? (this.InTransition = !0, this
            .CurrentState && this.StopState(this.CurrentState, this.TransitionState), this.CurrentStateKey =
            this.TransitionStateKey, this.PlayState(this.TransitionState, this.CurrentState, this
                .TransitionStateJumpToEnd, this.TransitionStateKey), this.SwitchingStateRemainTime = this
            .TransitionState.TransitionTime, this.IsUseTransitionTime = !this.CheckActivePlayable(), this
            .TransitionState = void 0, this.TransitionStateKey = void 0) : this.NextState ? (this
            .SwitchingStateRemainTime = 0, this.InTransition = !1, this.CurrentState && this.StopState(this
                .CurrentState, this.NextState), this.CurrentStateKey = this.NextStateKey, this.PlayState(
                this.NextState, this.CurrentState, this.TransitionStateJumpToEnd, this.NextStateKey), this
            .NextState = void 0, this.NextStateKey = void 0) : (this.TransitionState = void 0, this
            .TransitionStateKey = void 0, this.NextState = void 0, this.NextStateKey = void 0, this
            .InTransition = !1, this.SwitchingStateRemainTime = 0, Log_1.Log.CheckError() && Log_1.Log
            .Error("Level", 80, "Nothing to Switch, should not happened!"))
    }
    DetermineState(t, i, e, s) {
        this.NextState = t, this.NextStateKey = i;
        s = s && !t.NeedExpressionAnyway;
        if (e && this.CurrentState) {
            t = this.CurrentState.TransitionMap.Get(i);
            if (void 0 !== t) {
                e = this.States.Get(t);
                if (e) return this.TransitionState = e, this.TransitionStateKey = t, void(this
                    .TransitionStateJumpToEnd = s)
            }
        }
        this.TransitionStateJumpToEnd = s, this.TransitionState = void 0, this.TransitionStateKey = void 0
    }
    SetState(t, i, e) {
        this.States || Log_1.Log.CheckError() && Log_1.Log.Error("RenderScene", 39, "状态为Undefined", ["Actor",
            this.LevelName
        ], ["HandleID", this.HandleId]);
        var s = this.States.Get(t);
        s ? this.InTransition && !s.IsForceSetState || this.NextState && !s.IsForceSetState ? Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("RenderScene", 13, "正在过渡状态, 不可设置其他状态", ["Actor", this.LevelName], [
                "HandleID", this.HandleId
            ]) : t === this.CurrentStateKey ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderScene", 13,
                "不可转换到目标状态,因为目标状态即为当前状态", ["Actor", this.LevelName], ["HandleID", this.HandleId]) : this
            .CurrentState?.WaitForPlayableFinished && this.InWaitingForPlayableFinished ? Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("RenderScene", 80, "不可转换到目标状态，因为当前状态正在等待播放完成", ["Actor", this
                .LevelName], ["HandleID", this.HandleId]) : (this.DetermineState(s, t, i, e), s = !!this
                .CurrentState?.WaitForPlayableFinished, this.DoSwitchState(s)) : 20 !== t && Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("RenderScene", 13, "状态未配置", ["未配置状态", t + 1], ["Actor", this
                .LevelName
            ], ["HandleID", this.HandleId])
    }
    StopState(e, t) {
        if (e) {
            this.RemovePendingStateEffectTick(), this.PendingStateEffects = [];
            var i = this.ActiveSequencePlayer?.Sequence;
            i && i === e.Sequence.Sequence && e.Sequence.Sequence !== t?.Sequence.Sequence && this.StopSequence(
                i);
            for (let t = 0; t < e.HideActors.Num(); t++) {
                var s = e.HideActors.Get(t);
                s && (s.SetActorHiddenInGame(!1), s.SetActorEnableCollision(!0))
            }
            for (let t = 0; t < e.Effects.Num(); t++) e.Effects.Get(t)
                ?.Stop("[SceneInteractionActor.StopState]", !1);
            var h = e.MaterialControllers;
            if (ItemMaterialManager_1.ItemMaterialManager.AllActorControllerInfoMap && h) {
                for (let t = 0; t < h.Num(); t++)
                    if (h.Get(t)
                        .IsRevertMaterial && h.Get(t)
                        .Materials) {
                        var r = h.Get(t)
                            .Actors;
                        for (let t = 0; t < r.Num(); t++) {
                            var o = r.Get(t)
                                .K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                            for (let t = 0; t < o.Num(); t++) {
                                var a = o.Get(t),
                                    n = this.RevertMaterialComponentsMaps?.get(a),
                                    c = a.GetNumMaterials();
                                for (let t = 0; t < c; t++) a.SetMaterial(t, n?.get(t))
                            }
                        }
                    } if (ItemMaterialManager_1.ItemMaterialManager.AllActorControllerInfoMap)
                    for (let i = 0; i < h.Num(); i++)
                        for (let t = 0; t < h.Get(i)
                            .Actors.Num(); t++) {
                            var l = e.MaterialControllers.Get(i)
                                .TailIndex - t;
                            ItemMaterialManager_1.ItemMaterialManager.AllActorControllerInfoMap.has(l) &&
                                ItemMaterialManager_1.ItemMaterialManager.DisableActorData(l)
                        }
            }
            if (this.CharRenderingComponents) {
                var f, t = this.CharRenderingComponents.keys(),
                    v = Array.from(t),
                    d = v.length;
                for (let t = 0; t < d; t++) this.CharRenderingComponents.get(v[t]) && (f = this
                        .CharRenderingComponents.get(v[t])) && !this.TagCharDaHandleList?.includes(f) && v[t]
                    .RemoveMaterialControllerDataGroupWithEnding(f)
            }
            this.StopCurrentStateAkEvent("停止状态Ak事件")
        }
    }
    StopCurrentStateAkEvent(t) {
        this.CurrentStateAkEventHandle && (this.MergeCurrentStateAkEvent ? ControllerHolder_1.ControllerHolder
            .EffectAudioController.OnStopEffectAudio(this.CurrentStateAkEventHandle,
                "SceneInteractionActor." + t, !1) : AudioSystem_1.AudioSystem.ExecuteAction(this
                .CurrentStateAkEventHandle, 0), this.CurrentStateAkEventHandle = void 0)
    }
    OnAnimPlayEnd(t) {
        this.IsAbpAnimPlayEnd = !0
    }
    CheckActivePlayable() {
        let t = !1;
        this.ActiveSequencePlayer && (t ||= this.ActiveSequencePlayer.IsPlaying());
        var i, e = this.CurrentState?.AnimMontage;
        return e?.SkeletalMesh && (i = e.SkeletalMesh?.SkeletalMeshComponent) && (i = i.GetAnimInstance()) && (
            e = e.Montage, i.IsA(UE.ABP_LevelPrefabDaiyu_C.StaticClass()) ? t ||= !this.IsAbpAnimPlayEnd :
            e && (t ||= i.Montage_IsPlaying(e))), t
    }
    CheckPlaying(t, i) {
        return !!this.CheckActivePlayable() || !(!this.IsUseTransitionTime || 0 === this
            .SwitchingStateRemainTime) && (this.SwitchingStateRemainTime -= t, 0 <= this
            .SwitchingStateRemainTime)
    }
    GetKuroSceneInteractionActorSystem() {
        return this.KuroSceneInteractionActorSystem || (this.KuroSceneInteractionActorSystem = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                .KuroSceneInteractionActorSystem.StaticClass())), this.KuroSceneInteractionActorSystem
    }
    GetDirectorBySequence(t) {
        return this.ActiveSequenceDirectorMap?.get(t)
    }
    CreateDirectorBySequence(s) {
        void 0 === this.ActiveSequenceDirectorMap && (this.ActiveSequenceDirectorMap = new Map), this
            .GetDirectorBySequence(s) && this.StopSequence(s);
        const h = ActorSystem_1.ActorSystem.Get(UE.LevelSequenceActor.StaticClass(), this.D_GetTransform(),
            void 0, !1);
        var t = h?.SequencePlayer;
        if (t) {
            h.bOverrideInstanceData = !0, (h.DefaultInstanceData.TransformOriginActor = this)
                .ActiveSequenceDirectorMap.set(s, h);
            const r = () => {
                    var t = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.PbDataId);
                    t?.Entity?.Valid && h && h.SequencePlayer && EventSystem_1.EventSystem.EmitWithTarget(t
                        .Entity, EventDefine_1.EEventName.OnSceneInteractionSequencePlay, this.HandleId, h
                        .SequencePlayer)
                },
                o = () => {
                    const t = h;
                    var i, e;
                    t && ((i = t.SequencePlayer) && (i.OnStop.Remove(o), i.OnFinished.Remove(o), i.OnPlay
                            .Remove(r), i.OnPlayReverse.Remove(r), (e = ModelManager_1.ModelManager
                                .CreatureModel?.GetEntityByPbDataId(this.PbDataId))
                            ?.Entity?.Valid && EventSystem_1.EventSystem.EmitWithTarget(e.Entity,
                                EventDefine_1.EEventName.OnSceneInteractionSequenceOver, this.HandleId, i),
                            ModelManager_1.ModelManager.MechanismTimelineModel.UnRegisterSequenceContext(i)
                            ), this.ActiveSequenceDirectorMap && this.ActiveSequenceDirectorMap.get(s) ===
                        t && this.ActiveSequenceDirectorMap.delete(s), this.DirectorConfigMap?.delete(t),
                        this.ActiveSequencePlayer === i && (this.ActiveSequencePlayer = void 0), t.IsValid()
                        ) && TimerSystem_1.TimerSystem.Next(() => {
                        ActorSystem_1.ActorSystem.Put("SceneInteractionActor.CreateDirectorBySequence",
                            t)
                    })
                };
            return t.OnPlay.Add(r), t.OnPlayReverse.Add(r), t.OnStop.Add(o), t.OnFinished.Add(o), h
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("RenderScene", 39,
            "LevelSequenceActor.SequencePlayer invalid", ["Actor", this.LevelName], ["HandleID", this
                .HandleId
            ])
    }
    PlayExtraEffectOnTagsChange(t, i = !1) {
        var e;
        this.TagsAndCorrespondingEffects && (e = this.TagsAndCorrespondingEffects.Get(t)) && (this
            .PlayTagEffect(t, e), this.PlayTagCharMaterialControllerNew(e), this.PlayTagMaterialController(
                e), this.PostTagAkEvent(t, e, i), this.SetTagActorShow(e), this.SetTagActorHide(e), this
            .PlayTagSequence(e, i), this.PlayTagSkeletalMeshDestruction(e, i), this
            .SetTagStaticMehActorCollisionProfile(e))
    }
    StopExtraEffectOnTagsChange(t) {
        var i;
        this.TagsAndCorrespondingEffects && (i = this.TagsAndCorrespondingEffects.Get(t), this.StopTagEffect(t,
            i), i) && (this.StopTagMaterialController(i), this.StopTagAkEventNoBlueprint(t, i), this
            .ResetTagActorShow(i), this.ResetTagActorHideNoBlueprint(i), this.StopTagSequence(i), this
            .ResetTagStaticMehActorCollisionProfile(i))
    }
    UpdateHitInfo(t, i) {
        this.HitLocation = t, this.HitDirection.Set(i.X, i.Y, i.Z)
    }
    UpdateRangeOverlapInfo(t, i) {
        if (t) {
            if (i?.IsValid()) {
                this.RangeOtherActorLocation = i.D_K2_GetActorLocation();
                var e = ActorUtils_1.ActorUtils.GetEntityByActor(i, !1);
                if (e) switch (this.RangeOtherActorVelocitySource) {
                    case 0:
                        var s = e.Entity?.GetComponent(3);
                        s && (this.RangeOtherActorVelocityProxy = s.ActorVelocityProxy);
                        break;
                    case 1:
                        s = e.Entity?.GetComponent(251);
                        s && (this.RangeOtherActorVelocityProxy = s.ActorVelocityProxy)
                } else {
                    t = i.GetComponentByClass(UE.CharacterMovementComponent.StaticClass());
                    t && (this.RangeOtherActorVelocityProxy = Vector_1.Vector.Create(t.Velocity))
                }
            }
        } else this.RangeOtherActorLocation = void 0, this.RangeOtherActorVelocityProxy = void 0
    }
    TryStopCurrentState() {
        this.CurrentState && this.StopState(this.CurrentState, void 0)
    }
    "使用字段值切换状态"() {
        this.ChangeStateInternal(this.模拟状态)
    }
    ChangeState1() {
        var t = "/Game/Aki/GamePlay/Mechanism/Test.Test";
        MechanismUtils_1.MechanismUtils.GetAllAnimNotifyEventsByPath(t, t => {
            if (t)
                for (const i of t) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp", 1, "测试输出AN事件", [
                    "data", i
                ])
        }), MechanismUtils_1.MechanismUtils.GetAllAnimNotifyStateEventsByPath(t, t => {
            if (t)
                for (const i of t) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp", 1, "测试输出ANS事件", [
                    "data", i
                ])
        })
    }
    ChangeState2() {
        this.ChangeStateInternal(1)
    }
    ChangeState3() {
        this.ChangeStateInternal(2)
    }
    ChangeState4() {
        this.ChangeStateInternal(3)
    }
    ChangeState5() {
        this.ChangeStateInternal(4)
    }
    ChangeState6() {
        this.ChangeStateInternal(5)
    }
    ChangeState7() {
        this.ChangeStateInternal(6)
    }
    ChangeState8() {
        this.ChangeStateInternal(7)
    }
    "模拟Tag添加"() {
        this.模拟Tag ? this.PlayExtraEffectOnTagsChange(this.模拟Tag, this.跳过表现过程) : Log_1.Log.CheckInfo() && Log_1.Log
            .Info("SceneGameplay", 18, "SimulationTagChange:没有设置SimulationTag")
    }
    "模拟Tag移除"() {
        var t, i, e;
        this.模拟Tag ? (this.StopExtraEffectOnTagsChange(this.模拟Tag), this.TagsAndCorrespondingEffects && (i = (t =
                    this.TagsAndCorrespondingEffects.Get(this.模拟Tag))
                ?.Sequence) && (e = (i = new UE.SSceneInteractionSequence(i.Sequence, i.IsLoop, !i.Reverse, i
                    .PlayRate))
                .Sequence) && (e = this.CreateDirectorBySequence(e)) && this.PlaySequence(e, i, t.Actors, !0)) :
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 18, "SimulationTagChange:没有设置SimulationTag")
    }
    ChangeStateInternal(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 18, "change state", ["stateId", t]), this
            .Active = !0, this.SetState(t, this.需要过渡状态, this.跳过表现过程)
    }
    "重置"() {
        var i = UE.KismetSystemLibrary.GetPathName(this.GetLevel())
            .split("/");
        let e = "";
        for (let t = 1; t < i.length - 1; t++) {
            var s = i[t];
            e = e + "/" + s
        }
        var t = i[i.length - 1].split(":")[0].split("."),
            t = t[t.length - 1];
        e = e + "/" + t, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 18, "ResetState", ["levelName",
            e]), Global_1.Global.CharacterController?.ClientTravel(e, 0, !0, void 0)
    }
}
exports.default = SceneInteractionActor;
//# sourceMappingURL=SceneInteractionActor.js.map
