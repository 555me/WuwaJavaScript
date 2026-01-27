"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSetActorVisible = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    GlobalData_1 = require("../../GlobalData"),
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
                        if (a.GetComponent(212)?.Owner) {
                            var n = a.GetComponent(172);
                            if (n) {
                                var r = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass()),
                                    s = o.SyncChildActor || !1;
                                for (const E of o.Targets) {
                                    var c = E.PathName,
                                        i = c.split(".");
                                    if (i.length < PATH_LENGTH) Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "[SetActorVisible]actor路径错误", ["RefPath", c]);
                                    else {
                                        i = i[1] + "." + i[2];
                                        if (n.IsValidPlatFormPath(i)) {
                                            i = new UE.FName(i);
                                            const f = r.GetActor(i);
                                            if (f?.IsValid()) {
                                                i = a.GetComponent(0).GetPbDataId();
                                                switch (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel("SceneItemReferenceComponent_" + i) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 39, "[SetActorVisible] [疑难杂症] 行为开关Actor", ["RefEntityPbDataId", a.GetComponent(0)?.GetPbDataId()], ["TargetPath", c], ["ActorType", o.ActorType], ["Enable", o.Enable], ["ActionGuid", this.ActionGuid], ["Context", t]), void 0 !== o.CollisionEnabled ? f.SetActorEnableCollision(o.CollisionEnabled) : f.SetActorEnableCollision(o.Enable), o.ActorType) {
                                                    case "MeshActor":
                                                        f.SetActorHiddenInGame(!o.Enable);
                                                        var l = o.Enable ? 3 : 0;
                                                        f instanceof UE.StaticMeshActor && (o.Enable ? f.SetLogicallyShow(3) : f.SetLogicallyHidden()), f instanceof UE.BP_KuroISMGroup_C && (o.Enable ? f.SeyLogicallyShowForAllChildren() : f.SeyLogicallyHiddenForAllChildren()), f.RootComponent?.IsValid() && f.RootComponent instanceof UE.MeshComponent && f.RootComponent.SetVisibility(o.Enable, s), f.RootComponent?.IsValid() && f.RootComponent instanceof UE.PrimitiveComponent && (f.RootComponent.SetCollisionEnabled(l), f.RootComponent.SetHiddenInGame(!o.Enable, s));
                                                        break;
                                                    case "SoundActor":
                                                        f instanceof UE.KuroAmbientSoundActor && f.RootComponent instanceof UE.KuroAmbientSoundComponent && (o.Enable ? f.RootComponent.PlaySound() : f.RootComponent.StopSound());
                                                        break;
                                                    case "EffectActor":
                                                        f instanceof UE.BP_EffectActor_C && (o.Enable ? f.Play("[SetActorVisible]SceneEffectPlay") : f.Stop("[SetActorVisible]SceneEffectStop", !1));
                                                        break;
                                                    case "LightsGroup":
                                                        f instanceof UE.BP_LightsGroup_C && f.ToggleLights(o.Enable);
                                                        break;
                                                    case "PPVolume":
                                                        f instanceof UE.KuroPostProcessVolume && (f.bEnabled = o.Enable);
                                                        break;
                                                    case "CullDistanceVolume":
                                                        f instanceof UE.CullDistanceVolume && (f.bEnabled = o.Enable);
                                                        break;
                                                    case "Skybox":
                                                        ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_CloudFuBen_C", () => {
                                                            f instanceof UE.BP_CloudFuBen_C && f.SetActorHiddenInGame(!o.Enable)
                                                        });
                                                        break;
                                                    case "FloatingActor":
                                                        f instanceof UE.KuroFloatingStaticMesh && (o.Enable ? f.SetLogicallyShow(3) : f.SetLogicallyHidden());
                                                        break;
                                                    case "GpuNpc":
                                                        f instanceof UE.BakedBoneMeshActor && f.SetActorHiddenInGame(!o.Enable);
                                                        break;
                                                    case "ToonDepth":
                                                        f instanceof UE.BP_CustomDepthForToon_C && (o.Enable ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Mobile.CustomDepthForToonRimDrawDistance 5000") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Mobile.CustomDepthForToonRimDrawDistance 800"));
                                                        break;
                                                    case "DecalActor":
                                                        f instanceof UE.DecalActor && f.SetActorHiddenInGame(!o.Enable);
                                                        break;
                                                    case "NvClothPlacement":
                                                        f instanceof UE.KuroNvClothPlacement && (f.SetActorHiddenInGame(!o.Enable), f.SetEnabled(o.Enable)), f.RootComponent?.IsValid() && f.RootComponent.SetVisibility(o.Enable, s);
                                                        break;
                                                    case "PhysicalActor":
                                                        f instanceof UE.BP_QiuQian_C && (f.SetActorHiddenInGame(!o.Enable), f.SetActorTickEnabled(o.Enable));
                                                        break;
                                                    case "WorldPartitionTriggerVolumeWrapper":
                                                        f instanceof UE.BP_TsTransitionWorldPartitionTriggerVolumeWrapper_C ? (l = f.TargetVolume)?.IsValid() && (l.FunctionEnable = o.Enable) : f instanceof UE.TsTransitionWorldPartitionTriggerVolume_C && f?.IsValid() && (f.FunctionEnable = o.Enable)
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