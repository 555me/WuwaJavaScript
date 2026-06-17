"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSetActorVisible = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CollisionDefine_1 = require("../../../Core/Define/CollisionDefine"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    PATH_LENGTH = 3;
class LevelEventSetActorVisible extends LevelGeneralBase_1.LevelEventBase {
        static aS0(e) {
            ModelManager_1.ModelManager.LevelGamePlayModel?.EndPlayHookedActors?.has(e) || (ModelManager_1
                .ModelManager.LevelGamePlayModel?.EndPlayHookedActors?.add(e), e.OnEndPlay.Add(
                    LevelEventSetActorVisible.fge))
        }
        static hS0(e) {
            ModelManager_1.ModelManager.LevelGamePlayModel?.EndPlayHookedActors?.has(e) && (ModelManager_1
                .ModelManager.LevelGamePlayModel?.EndPlayHookedActors?.delete(e), e.OnEndPlay.Remove(
                    LevelEventSetActorVisible.fge))
        }
        ExecuteNew(e, o) {
            const t = e;
            if (t) {
                e = o;
                if (e) {
                    var a = EntitySystem_1.EntitySystem.Get(e.EntityId);
                    if (a?.Valid)
                        if (t.Targets && 0 !== t.Targets.length)
                            if (a.GetComponent(218)
                                ?.Owner) {
                                var r = a.GetComponent(177);
                                if (r) {
                                    var n = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1
                                            .GlobalData.World, UE.KuroActorSubsystem.StaticClass()),
                                        i = t.SyncChildActor || !1;
                                    for (const b of t.Targets) {
                                        var l = b.PathName,
                                            s = l.split(".");
                                        if (s.length < PATH_LENGTH) Log_1.Log.CheckError() && Log_1.Log.Error(
                                            "LevelEvent", 7, "[SetActorVisible]actor路径错误", ["RefPath", l]);
                                        else {
                                            s = s[1] + "." + s[2];
                                            if (r.IsValidPlatFormPath(s)) {
                                                s = new UE.FName(s);
                                                const U = n.GetActor(s);
                                                if (U?.IsValid()) {
                                                    const d = a.GetComponent(0)
                                                        .GetPbDataId();
                                                    switch (ModelManager_1.ModelManager.SundryModel
                                                        ?.GetModuleDebugLevel("SceneItemReferenceComponent_" + d) &&
                                                        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 39,
                                                            "[SetActorVisible] [疑难杂症] 行为开关Actor", [
                                                                "RefEntityPbDataId", a.GetComponent(0)
                                                                ?.GetPbDataId()
                                                            ], ["TargetPath", l], ["ActorType", t.ActorType], [
                                                                "Enable", t.Enable
                                                            ], ["ActionGuid", this.ActionGuid], ["Context", o]),
                                                        void 0 !== t.CollisionEnabled ? U.SetActorEnableCollision(t
                                                            .CollisionEnabled) : U.SetActorEnableCollision(t
                                                        .Enable), t.ActorType) {
                                                        case "MeshActor":
                                                            if (U instanceof UE.BP_InteractFoliageActor_Base_C)
                                                                return void U.SetVisible(t.Enable);
                                                            U.SetActorHiddenInGame(!t.Enable);
                                                            var c, E, _ = t.Enable ? 3 : 0;
                                                            U instanceof UE.StaticMeshActor && (t
                                                                    .CollisionPreserve || (t.Enable ? U
                                                                        .SetLogicallyShow(3) : U
                                                                        .SetLogicallyHidden())), U instanceof UE
                                                                .BP_KuroISMGroup_C && (t.Enable ? U
                                                                    .SeyLogicallyShowForAllChildren() : U
                                                                    .SeyLogicallyHiddenForAllChildren()), U
                                                                .RootComponent?.IsValid() && U
                                                                .RootComponent instanceof UE.MeshComponent && U
                                                                .RootComponent.SetVisibility(t.Enable, i), U
                                                                .RootComponent?.IsValid() && U
                                                                .RootComponent instanceof UE.PrimitiveComponent && (
                                                                    c = U.RootComponent, t.CollisionPreserve ? t
                                                                    .Enable ? void 0 !== (E = ModelManager_1
                                                                        .ModelManager.LevelGamePlayModel
                                                                        ?.PreservedCollisionProfileMap?.get(c)) ? (c
                                                                        .SetCollisionProfileName(E), ModelManager_1
                                                                        .ModelManager.LevelGamePlayModel
                                                                        ?.PreservedCollisionProfileMap?.delete(c),
                                                                        LevelEventSetActorVisible.hS0(U)) : 0 === c
                                                                    .GetCollisionEnabled() && c.SetCollisionEnabled(
                                                                        _) : (E = c.GetCollisionProfileName())
                                                                    .op_Equality(CollisionDefine_1.CollisionProfile
                                                                        .Custom) ? (Log_1.Log.CheckError() && Log_1
                                                                        .Log.Error("LevelEvent", 72,
                                                                            "[SetActorVisible]CollisionPreserve 暂不支持 Custom 预设的碰撞保留",
                                                                            ["RefPath", l], ["PbDataId", d]), c
                                                                        .SetCollisionEnabled(_)) : (ModelManager_1
                                                                        .ModelManager.LevelGamePlayModel
                                                                        ?.PreservedCollisionProfileMap?.has(c) || (
                                                                            ModelManager_1.ModelManager
                                                                            .LevelGamePlayModel
                                                                            ?.PreservedCollisionProfileMap?.set(c,
                                                                                E), LevelEventSetActorVisible.aS0(U)
                                                                            ), c.SetCollisionProfileName(
                                                                            CollisionDefine_1.CollisionProfile
                                                                            .NoCollision)) : c.SetCollisionEnabled(
                                                                        _), c.SetHiddenInGame(!t.Enable, i));
                                                            break;
                                                        case "SoundActor":
                                                            U instanceof UE.KuroAmbientSoundActor && U
                                                                .RootComponent instanceof UE
                                                                .KuroAmbientSoundComponent && (t.Enable ? U
                                                                    .RootComponent.PlaySound() : U.RootComponent
                                                                    .StopSound());
                                                            break;
                                                        case "EffectActor":
                                                            U instanceof UE.BP_EffectActor_C && (t.Enable ? U.Play(
                                                                    "[SetActorVisible]SceneEffectPlay") : U
                                                                .Stop("[SetActorVisible]SceneEffectStop", !1));
                                                            break;
                                                        case "LightsGroup":
                                                            U instanceof UE.BP_LightsGroup_C && U.ToggleLights(t
                                                                .Enable);
                                                            break;
                                                        case "PPVolume":
                                                            U instanceof UE.KuroPostProcessVolume && (U.bEnabled = t
                                                                .Enable);
                                                            break;
                                                        case "CullDistanceVolume":
                                                            U instanceof UE.CullDistanceVolume && (U.bEnabled = t
                                                                .Enable);
                                                            break;
                                                        case "Skybox":
                                                            ResourceSystem_1.ResourceSystem.LoadTypeAsync(
                                                                "BP_CloudFuBen_C", () => {
                                                                    U instanceof UE.BP_CloudFuBen_C && U
                                                                        .SetActorHiddenInGame(!t.Enable)
                                                                });
                                                            break;
                                                        case "FloatingActor":
                                                            U instanceof UE.KuroFloatingStaticMesh && (t.Enable ? U
                                                                .SetLogicallyShow(3) : U.SetLogicallyHidden());
                                                            break;
                                                        case "GpuNpc":
                                                            U instanceof UE.BakedBoneMeshActor && U
                                                                .SetActorHiddenInGame(!t.Enable);
                                                            break;
                                                        case "ToonDepth":
                                                            U instanceof UE.BP_CustomDepthForToon_C && (t.Enable ?
                                                                UE.KismetSystemLibrary.ExecuteConsoleCommand(
                                                                    GlobalData_1.GlobalData.World,
                                                                    "r.Mobile.CustomDepthForToonRimDrawDistance 5000"
                                                                    ) : UE.KismetSystemLibrary
                                                                .ExecuteConsoleCommand(GlobalData_1.GlobalData
                                                                    .World,
                                                                    "r.Mobile.CustomDepthForToonRimDrawDistance 800"
                                                                    ));
                                                            break;
                                                        case "DecalActor":
                                                            U instanceof UE.DecalActor && U.SetActorHiddenInGame(!t
                                                                .Enable);
                                                            break;
                                                        case "NvClothPlacement":
                                                            if (U instanceof UE.KuroNvClothPlacement) U
                                                                .SetActorHiddenInGame(!t.Enable), U.SetEnabled(t
                                                                    .Enable);
                                                            else if (U instanceof UE.KuroCSGenericCloth) {
                                                                var f = U.K2_GetComponentsByClass(UE
                                                                    .StaticMeshComponent.StaticClass());
                                                                for (let e = 0; e < f.Num(); e++) {
                                                                    var v = f.Get(e);
                                                                    v.IsValid() && v.SetVisibility(t.Enable, i)
                                                                }
                                                            }
                                                            U.RootComponent?.IsValid() && U.RootComponent
                                                                .SetVisibility(t.Enable, i);
                                                            break;
                                                        case "PhysicalActor":
                                                            if (U instanceof UE.BP_QiuQian_C) U
                                                                .SetActorHiddenInGame(!t.Enable), U
                                                                .SetActorTickEnabled(t.Enable);
                                                            else if (U instanceof UE.KuroPhysicActor) t.Enable ? U
                                                                .OpenPhysicsVisibility() : U
                                                                .ClosePhysicsVisibility();
                                                            else if (U instanceof UE.BP_PhysicsActor_Parent_C) {
                                                                U.SetActorHiddenInGame(!t.Enable), U
                                                                    .SetActorTickEnabled(t.Enable);
                                                                var L = U.K2_GetComponentsByClass(UE
                                                                    .StaticMeshComponent.StaticClass());
                                                                for (let e = 0; e < L.Num(); e++) {
                                                                    var g = L.Get(e);
                                                                    g.IsValid() && g.SetSimulatePhysics(t.Enable)
                                                                }
                                                            }
                                                            break;
                                                        case "WorldPartitionTriggerVolumeWrapper":
                                                            U instanceof UE
                                                                .BP_TsTransitionWorldPartitionTriggerVolumeWrapper_C ?
                                                                (_ = U.TargetVolume)
                                                                ?.IsValid() && (_.FunctionEnable = t.Enable) :
                                                                U instanceof UE
                                                                .TsTransitionWorldPartitionTriggerVolume_C && U
                                                                ?.IsValid() && (U.FunctionEnable = t.Enable);
                                                            break;
                                                        case "SmartLightActor":
                                                            U instanceof UE.KuroSmartLightActor && (U.Enabled = t
                                                                .Enable);
                                                            break;
                                                        case "MediaPlayer":
                                                            ResourceSystem_1.ResourceSystem.LoadTypeAsync(
                                                                "MediaPlayForModel_Special_C", () => {
                                                                    U instanceof UE
                                                                        .MediaPlayForModel_Special_C && (t
                                                                            .Enable ? ControllerHolder_1
                                                                            .ControllerHolder.BpActorController
                                                                            .PendingPlayMedia_Special(U, d) :
                                                                            ControllerHolder_1.ControllerHolder
                                                                            .BpActorController
                                                                            .PendingStopMedia_Special(U, d))
                                                                })
                                                    }
                                                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 7,
                                                    "[SetActorVisible]目标actor不存在", ["RefPath", l])
                                            }
                                        }
                                    }
                                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "状态控制组件不存在")
                            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "状态控制actor不存在");
                    else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "目标actor未配置", ["PbDataId", a
                        .GetComponent(0)
                        ?.GetPbDataId()
                    ]);
                    else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "状态控制entity不存在", ["EntityId", e
                        .EntityId
                    ])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7,
                    "此LevelEvent只能配置在SceneActorRefComponent中")
            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "参数类型错误")
        }
    }(exports.LevelEventSetActorVisible = LevelEventSetActorVisible)
    .fge = (e, o) => {
        e?.RootComponent?.IsValid() && e.RootComponent.IsA(UE.PrimitiveComponent.StaticClass()) && ModelManager_1
            .ModelManager.LevelGamePlayModel?.PreservedCollisionProfileMap?.delete(e.RootComponent)
    };
//# sourceMappingURL=LevelEventSetActorVisible.js.map
