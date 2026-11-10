"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventSetActorVisible = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CollisionDefine_1 = require("../../../Core/Define/CollisionDefine");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
PATH_LENGTH = 3;
class LevelEventSetActorVisible extends LevelGeneralBase_1.LevelEventBase
{
    static mS0(e)
    {
        ModelManager_1.ModelManager.LevelGamePlayModel?.EndPlayHookedActors?.has(e) || (ModelManager_1.ModelManager.LevelGamePlayModel?.EndPlayHookedActors?.add(e), e.OnEndPlay.Add(LevelEventSetActorVisible.fge))
    }
    static gS0(e)
    {
        ModelManager_1.ModelManager.LevelGamePlayModel?.EndPlayHookedActors?.has(e) && (ModelManager_1.ModelManager.LevelGamePlayModel?.EndPlayHookedActors?.delete(e), e.OnEndPlay.Remove(LevelEventSetActorVisible.fge))
    }
    ExecuteNew(e, o)
    {
        const t = e;
        if (t)
        {
            e = o;
            if (e)
            {
                var a = EntitySystem_1.EntitySystem.Get(e.EntityId);
                if (a?.Valid)
                    if (t.Targets && 0 !== t.Targets.length)
                        if (a.GetComponent(224)?.Owner)
                        {
                            var r = a.GetComponent(182);
                            if (r)
                            {
                                var n = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass());
                                i = t.SyncChildActor || !1;
                                for (const g of t.Targets)
                                {
                                    var l = g.PathName;
                                    s = l.split(".");
                                    if (s.length < PATH_LENGTH) Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "[SetActorVisible]actor路径错误", ["RefPath", l]);
                                    else
                                    {
                                        s = s[1] + "." + s[2];
                                        if (r.IsValidPlatFormPath(s))
                                        {
                                            s = new UE.FName(s);
                                            const u = n.GetActor(s);
                                            if (u?.IsValid())
                                            {
                                                const U = a.GetComponent(0).GetPbDataId();
                                                switch (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel("SceneItemReferenceComponent_" + U) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 40, "[SetActorVisible] [疑难杂症] 行为开关Actor", ["RefEntityPbDataId";
a.GetComponent(0)?.GetPbDataId()], ["TargetPath", l], ["ActorType", t.ActorType], ["Enable", t.Enable], ["ActionGuid";
this.ActionGuid], ["Context", o]), void 0 !== t.CollisionEnabled ? u.SetActorEnableCollision(t.CollisionEnabled) : u.SetActorEnableCollision(t.Enable), t.ActorType)
                                                {
                                                    case "MeshActor":
                                                        if (u instanceof UE.BP_InteractFoliageActor_Base_C) return void u.SetVisible(t.Enable);
                                                        u.SetActorHiddenInGame(!t.Enable);
                                                        var c, E;
                                                        f = t.Enable ? 3 : 0;
                                                        u instanceof UE.StaticMeshActor && (t.CollisionPreserve || (t.Enable ? u.SetLogicallyShow(3) : u.SetLogicallyHidden())), u instanceof UE.BP_KuroISMGroup_C && (t.Enable ? u.SeyLogicallyShowForAllChildren() : u.SeyLogicallyHiddenForAllChildren()), u.RootComponent?.IsValid() && u.RootComponent instanceof UE.MeshComponent && u.RootComponent.SetVisibility(t.Enable, i), u.RootComponent?.IsValid() && u.RootComponent instanceof UE.PrimitiveComponent && (c = u.RootComponent, t.CollisionPreserve ? t.Enable ? void 0 !== (E = ModelManager_1.ModelManager.LevelGamePlayModel?.PreservedCollisionProfileMap?.get(c)) ? (c.SetCollisionProfileName(E), ModelManager_1.ModelManager.LevelGamePlayModel?.PreservedCollisionProfileMap?.delete(c), LevelEventSetActorVisible.gS0(u)) : 0 === c.GetCollisionEnabled() && c.SetCollisionEnabled(f) : (E = c.GetCollisionProfileName()).op_Equality(CollisionDefine_1.CollisionProfile.Custom) ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 73, "[SetActorVisible]CollisionPreserve 暂不支持 Custom 预设的碰撞保留", ["RefPath", l], ["PbDataId", U]); c.SetCollisionEnabled(f)) : (ModelManager_1.ModelManager.LevelGamePlayModel?.PreservedCollisionProfileMap?.has(c) || (ModelManager_1.ModelManager.LevelGamePlayModel?.PreservedCollisionProfileMap?.set(c, E), LevelEventSetActorVisible.mS0(u)); c.SetCollisionProfileName(CollisionDefine_1.CollisionProfile.NoCollision)) : c.SetCollisionEnabled(f); c.SetHiddenInGame(!t.Enable, i));
                                                        break;
                                                    case "SoundActor":
                                                        u instanceof UE.KuroAmbientSoundActor && u.RootComponent instanceof UE.KuroAmbientSoundComponent && (t.Enable ? u.RootComponent.PlaySound() : u.RootComponent.StopSound());
                                                        break;
                                                    case "EffectActor":
                                                        u instanceof UE.BP_EffectActor_C && (t.Enable ? u.Play("[SetActorVisible]SceneEffectPlay") : u.Stop("[SetActorVisible]SceneEffectStop", !1));
                                                        break;
                                                    case "LightsGroup":
                                                        u instanceof UE.BP_LightsGroup_C && u.ToggleLights(t.Enable);
                                                        break;
                                                    case "PPVolume":
                                                        u instanceof UE.KuroPostProcessVolume && (u.bEnabled = t.Enable);
                                                        break;
                                                    case "CullDistanceVolume":
                                                        u instanceof UE.CullDistanceVolume && (u.bEnabled = t.Enable);
                                                        break;
                                                    case "Skybox":
                                                        ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_CloudFuBen_C", () =>
                                                        {
                                                            u instanceof UE.BP_CloudFuBen_C && u.SetActorHiddenInGame(!t.Enable)
                                                        });
                                                        break;
                                                    case "FloatingActor":
                                                        u instanceof UE.KuroFloatingStaticMesh && (t.Enable ? u.SetLogicallyShow(3) : u.SetLogicallyHidden());
                                                        break;
                                                    case "GpuNpc":
                                                        u instanceof UE.BakedBoneMeshActor && u.SetActorHiddenInGame(!t.Enable);
                                                        break;
                                                    case "ToonDepth":
                                                        u instanceof UE.BP_CustomDepthForToon_C && (t.Enable ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Mobile.CustomDepthForToonRimDrawDistance 5000") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Mobile.CustomDepthForToonRimDrawDistance 800"));
                                                        break;
                                                    case "DecalActor":
                                                        u instanceof UE.DecalActor && u.SetActorHiddenInGame(!t.Enable);
                                                        break;
                                                    case "NvClothPlacement":
                                                        if (u instanceof UE.KuroNvClothPlacement) u.SetActorHiddenInGame(!t.Enable);
                                                        u.SetEnabled(t.Enable);
                                                        else if (u instanceof UE.KuroCSGenericCloth)
                                                        {
                                                            var _ = u.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                                                            for (let e = 0; e < _.Num(); e++)
                                                            {
                                                                var v = _.Get(e);
                                                                v.IsValid() && v.SetVisibility(t.Enable, i)
                                                            }
                                                        }
                                                        u.RootComponent?.IsValid() && u.RootComponent.SetVisibility(t.Enable, i);
                                                        break;
                                                    case "PhysicalActor":
                                                        if (u instanceof UE.BP_QiuQian_C) u.SetActorHiddenInGame(!t.Enable);
                                                        u.SetActorTickEnabled(t.Enable);
                                                        else if (u instanceof UE.KuroPhysicActor) t.Enable ? u.OpenPhysicsVisibility() : u.ClosePhysicsVisibility();
                                                        else if (u instanceof UE.BP_PhysicsActor_Parent_C)
                                                        {
                                                            u.SetActorHiddenInGame(!t.Enable);
                                                            u.SetActorTickEnabled(t.Enable);
                                                            var L = u.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                                                            for (let e = 0; e < L.Num(); e++)
                                                            {
                                                                var b = L.Get(e);
                                                                b.IsValid() && b.SetSimulatePhysics(t.Enable)
                                                            }
                                                        }
                                                        break;
                                                    case "WorldPartitionTriggerVolumeWrapper":
                                                        u instanceof UE.BP_TsTransitionWorldPartitionTriggerVolumeWrapper_C ? (f = u.TargetVolume)?.IsValid() && (f.FunctionEnable = t.Enable) : u instanceof UE.TsTransitionWorldPartitionTriggerVolume_C && u?.IsValid() && (u.FunctionEnable = t.Enable);
                                                        break;
                                                    case "SmartLightActor":
                                                        u instanceof UE.KuroSmartLightActor && (u.Enabled = t.Enable);
                                                        break;
                                                    case "MediaPlayer":
                                                        ResourceSystem_1.ResourceSystem.LoadTypeAsync("MediaPlayForModel_Special_C", () =>
                                                        {
                                                            u instanceof UE.MediaPlayForModel_Special_C && (t.Enable ? ControllerHolder_1.ControllerHolder.BpActorController.PendingPlayMedia_Special(u, U) : ControllerHolder_1.ControllerHolder.BpActorController.PendingStopMedia_Special(u, U))
                                                        });
                                                        break;
                                                    case "KuroAttachGroupActor":
                                                        u instanceof UE.KuroAttachGroupActor && u.SetGroupHidden(!t.Enable);
                                                        break;
                                                    case "LoopTeleportVolume":
                                                        u instanceof UE.KuroLoopTeleportVolume && ControllerHolder_1.ControllerHolder.LoopTeleportVolumeController.SetVolumeEnabled(u, t.Enable)
                                                }
                                            }
                                            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 7, "[SetActorVisible]目标actor不存在", ["RefPath", l])
                                        }
                                    }
                                }
                            }
                            else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "状态控制组件不存在")
                        }
                else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "状态控制actor不存在");
                else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "目标actor未配置", ["PbDataId";
a.GetComponent(0)?.GetPbDataId()]);
                else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "状态控制entity不存在", ["EntityId", e.EntityId])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "此LevelEvent只能配置在SceneActorRefComponent中")
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "参数类型错误")
    }
}(exports.LevelEventSetActorVisible = LevelEventSetActorVisible).fge = (e, o) =>
{
    e?.RootComponent?.IsValid() && e.RootComponent.IsA(UE.PrimitiveComponent.StaticClass()) && ModelManager_1.ModelManager.LevelGamePlayModel?.PreservedCollisionProfileMap?.delete(e.RootComponent)
};
//# sourceMappingURL=LevelEventSetActorVisible.js.map
