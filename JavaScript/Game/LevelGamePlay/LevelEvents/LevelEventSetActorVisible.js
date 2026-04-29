"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSetActorVisible = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    PATH_LENGTH = 3;
class LevelEventSetActorVisible extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, t) {
        const o = e;
        if (o) {
            e = t;
            if (e) {
                var a = EntitySystem_1.EntitySystem.Get(e.EntityId);
                if (a?.Valid)
                    if (o.Targets && 0 !== o.Targets.length)
                        if (a.GetComponent(217)?.Owner) {
                            var r = a.GetComponent(176);
                            if (r) {
                                var n = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass()),
                                    s = o.SyncChildActor || !1;
                                for (const L of o.Targets) {
                                    var c = L.PathName,
                                        i = c.split(".");
                                    if (i.length < PATH_LENGTH) Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "[SetActorVisible]actor路径错误", ["RefPath", c]);
                                    else {
                                        i = i[1] + "." + i[2];
                                        if (r.IsValidPlatFormPath(i)) {
                                            i = new UE.FName(i);
                                            const b = n.GetActor(i);
                                            if (b?.IsValid()) {
                                                const U = a.GetComponent(0).GetPbDataId();
                                                switch (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel("SceneItemReferenceComponent_" + U) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 39, "[SetActorVisible] [疑难杂症] 行为开关Actor", ["RefEntityPbDataId", a.GetComponent(0)?.GetPbDataId()], ["TargetPath", c], ["ActorType", o.ActorType], ["Enable", o.Enable], ["ActionGuid", this.ActionGuid], ["Context", t]), void 0 !== o.CollisionEnabled ? b.SetActorEnableCollision(o.CollisionEnabled) : b.SetActorEnableCollision(o.Enable), o.ActorType) {
                                                    case "MeshActor":
                                                        if (b instanceof UE.BP_InteractFoliageActor_Base_C) return void b.SetVisible(o.Enable);
                                                        b.SetActorHiddenInGame(!o.Enable);
                                                        var l = o.Enable ? 3 : 0;
                                                        b instanceof UE.StaticMeshActor && (o.Enable ? b.SetLogicallyShow(3) : b.SetLogicallyHidden()), b instanceof UE.BP_KuroISMGroup_C && (o.Enable ? b.SeyLogicallyShowForAllChildren() : b.SeyLogicallyHiddenForAllChildren()), b.RootComponent?.IsValid() && b.RootComponent instanceof UE.MeshComponent && b.RootComponent.SetVisibility(o.Enable, s), b.RootComponent?.IsValid() && b.RootComponent instanceof UE.PrimitiveComponent && (b.RootComponent.SetCollisionEnabled(l), b.RootComponent.SetHiddenInGame(!o.Enable, s));
                                                        break;
                                                    case "SoundActor":
                                                        b instanceof UE.KuroAmbientSoundActor && b.RootComponent instanceof UE.KuroAmbientSoundComponent && (o.Enable ? b.RootComponent.PlaySound() : b.RootComponent.StopSound());
                                                        break;
                                                    case "EffectActor":
                                                        b instanceof UE.BP_EffectActor_C && (o.Enable ? b.Play("[SetActorVisible]SceneEffectPlay") : b.Stop("[SetActorVisible]SceneEffectStop", !1));
                                                        break;
                                                    case "LightsGroup":
                                                        b instanceof UE.BP_LightsGroup_C && b.ToggleLights(o.Enable);
                                                        break;
                                                    case "PPVolume":
                                                        b instanceof UE.KuroPostProcessVolume && (b.bEnabled = o.Enable);
                                                        break;
                                                    case "CullDistanceVolume":
                                                        b instanceof UE.CullDistanceVolume && (b.bEnabled = o.Enable);
                                                        break;
                                                    case "Skybox":
                                                        ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_CloudFuBen_C", () => {
                                                            b instanceof UE.BP_CloudFuBen_C && b.SetActorHiddenInGame(!o.Enable)
                                                        });
                                                        break;
                                                    case "FloatingActor":
                                                        b instanceof UE.KuroFloatingStaticMesh && (o.Enable ? b.SetLogicallyShow(3) : b.SetLogicallyHidden());
                                                        break;
                                                    case "GpuNpc":
                                                        b instanceof UE.BakedBoneMeshActor && b.SetActorHiddenInGame(!o.Enable);
                                                        break;
                                                    case "ToonDepth":
                                                        b instanceof UE.BP_CustomDepthForToon_C && (o.Enable ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Mobile.CustomDepthForToonRimDrawDistance 5000") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Mobile.CustomDepthForToonRimDrawDistance 800"));
                                                        break;
                                                    case "DecalActor":
                                                        b instanceof UE.DecalActor && b.SetActorHiddenInGame(!o.Enable);
                                                        break;
                                                    case "NvClothPlacement":
                                                        if (b instanceof UE.KuroNvClothPlacement) b.SetActorHiddenInGame(!o.Enable), b.SetEnabled(o.Enable);
                                                        else if (b instanceof UE.KuroCSGenericCloth) {
                                                            var E = b.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                                                            for (let e = 0; e < E.Num(); e++) {
                                                                var f = E.Get(e);
                                                                f.IsValid() && f.SetVisibility(o.Enable, s)
                                                            }
                                                        }
                                                        b.RootComponent?.IsValid() && b.RootComponent.SetVisibility(o.Enable, s);
                                                        break;
                                                    case "PhysicalActor":
                                                        if (b instanceof UE.BP_QiuQian_C) b.SetActorHiddenInGame(!o.Enable), b.SetActorTickEnabled(o.Enable);
                                                        else if (b instanceof UE.KuroPhysicActor) o.Enable ? b.OpenPhysicsVisibility() : b.ClosePhysicsVisibility();
                                                        else if (b instanceof UE.BP_PhysicsActor_Parent_C) {
                                                            b.SetActorHiddenInGame(!o.Enable), b.SetActorTickEnabled(o.Enable);
                                                            var _ = b.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                                                            for (let e = 0; e < _.Num(); e++) {
                                                                var v = _.Get(e);
                                                                v.IsValid() && v.SetSimulatePhysics(o.Enable)
                                                            }
                                                        }
                                                        break;
                                                    case "WorldPartitionTriggerVolumeWrapper":
                                                        b instanceof UE.BP_TsTransitionWorldPartitionTriggerVolumeWrapper_C ? (l = b.TargetVolume)?.IsValid() && (l.FunctionEnable = o.Enable) : b instanceof UE.TsTransitionWorldPartitionTriggerVolume_C && b?.IsValid() && (b.FunctionEnable = o.Enable);
                                                        break;
                                                    case "SmartLightActor":
                                                        b instanceof UE.KuroSmartLightActor && (b.Enabled = o.Enable);
                                                        break;
                                                    case "MediaPlayer":
                                                        ResourceSystem_1.ResourceSystem.LoadTypeAsync("MediaPlayForModel_Special_C", () => {
                                                            b instanceof UE.MediaPlayForModel_Special_C && (o.Enable ? ControllerHolder_1.ControllerHolder.BpActorController.PendingPlayMedia_Special(b, U) : ControllerHolder_1.ControllerHolder.BpActorController.PendingStopMedia_Special(b, U))
                                                        })
                                                }
                                            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 7, "[SetActorVisible]目标actor不存在", ["RefPath", c])
                                        }
                                    }
                                }
                            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "状态控制组件不存在")
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "状态控制actor不存在");
                else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "目标actor未配置", ["PbDataId", a.GetComponent(0)?.GetPbDataId()]);
                else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "状态控制entity不存在", ["EntityId", e.EntityId])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "此LevelEvent只能配置在SceneActorRefComponent中")
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "参数类型错误")
    }
}
exports.LevelEventSetActorVisible = LevelEventSetActorVisible;
//# sourceMappingURL=LevelEventSetActorVisible.js.map