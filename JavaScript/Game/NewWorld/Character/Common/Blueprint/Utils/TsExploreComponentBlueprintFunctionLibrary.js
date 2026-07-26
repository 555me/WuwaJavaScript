"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem");
class TsExploreComponentBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
{
    Constructor()
    {}
    static CharacterGetHookLocation(t)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        if (o?.Valid && o.InteractingTarget?.Valid) return o.InteractingTarget.HookLocation.ToUeVector();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取当前交互钩锁点坐标失败", ["CharacterEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.InteractingTarget?.EntityConfigId])
    }
    static MotorcycleGetHookLocation(t)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        if (o?.Valid && o.InteractingTarget?.Valid) return o.InteractingTarget.HookLocation.ToUeVector();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点坐标失败", ["MotorcycleEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.InteractingTarget?.EntityConfigId])
    }
    static CharacterGetInteractingHookEntityId(t)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return o?.Valid && o.InteractingTarget?.Valid ? o.InteractingTarget.Entity.Id : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点实体Id失败", ["CharacterEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.InteractingTarget?.EntityConfigId]), 0)
    }
    static MotorcycleGetInteractingHookEntityId(t)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return o?.Valid && o.InteractingTarget?.Valid ? o.InteractingTarget.Entity.Id : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点实体Id失败", ["MotorcycleEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.InteractingTarget?.EntityConfigId]), 0)
    }
    static CharacterGetInteractingHookType(t)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return o?.Valid && o.InteractingTarget?.Valid ? o.InteractingTarget.GetHookInteractTypeBp() : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取当前交互物类型失败", ["CharacterEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.InteractingTarget?.EntityConfigId]), 0)
    }
    static MotorcycleGetInteractingHookType(t)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return o?.Valid && o.InteractingTarget?.Valid ? o.InteractingTarget.GetHookInteractTypeBp() : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互物类型失败", ["MotorcycleEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.InteractingTarget?.EntityConfigId]), 0)
    }
    static MotorcyclePullCollection(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return !!t?.Valid && t.TryPullCollection()
    }
    static IsMotorcyclePullingCollectionWithProgress(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return !!t?.Valid && (t.PullingTarget?.PullCollectionWithProgress ?? !1)
    }
    static MotorcycleCheckPullCollectionFinished(t)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return o?.Valid ? !o.PullingTarget?.Valid || o.PullingTarget.MoveFinish : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 检查摩托车拉取采集物是否完成失败", ["MotorcycleEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.PullingTarget?.EntityConfigId]), !1)
    }
    static MotorcycleForceLockTarget(t, o)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        e = EntitySystem_1.EntitySystem.GetComponent(o, 93);
        return r?.Valid && e?.Valid ? r.ForceLockTarget(e, "MotorcycleForceLockTarget") : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车强制锁定目标失败", ["MotorcycleEntityId", t], ["TargetEntityId", o], ["TargetEntityConfigId", e?.EntityConfigId]), !1)
    }
    static CharacterForceLockTarget(t, o)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        e = EntitySystem_1.EntitySystem.GetComponent(o, 93);
        return r?.Valid && e?.Valid ? r.ForceLockTarget(e, "CharacterForceLockTarget") : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 80, "[TsExploreComponentBlueprintFunctionLibrary] 角色强制锁定目标失败", ["CharacterEntityId", t], ["TargetEntityId", o], ["TargetEntityConfigId", e?.EntityConfigId]), !1)
    }
    static MotorcycleGetFixHookParams(t, o, r, e, n, i)
    {
        var a = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        c = a?.InteractingTarget;
        return a?.Valid && c?.Valid ? (c.GetMotorcycleFixHookParams(o, r, e, n, i), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取钩锁配置失败", ["MotorcycleEntityId", t], ["TargetEntityConfigId", c?.EntityConfigId]), !1)
    }
    static SetExploreComponentSyncEnabled(t, o)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 60);
        r?.Valid ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 探索组件同步开关", ["EntityId", t], ["SyncEnabled(Before)", r.SyncEnabled], ["SyncEnabled(After))", o]); r.SyncEnabled = o) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 探索组件同步开关设置失败", ["EntityId", t], ["ExploreComponent", r?.Valid])
    }
    static TransferRoleInteractingTargetToVehicle(t, o)
    {
        var t = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        if (!t?.Valid) return !1;
        let r = t.InteractingTarget;
        return !!(r = r || t.FocusTarget) && !!(t = EntitySystem_1.EntitySystem.GetComponent(o, 62))?.Valid && (t.SetFocusTarget(r), !0)
    }
    static GetCharacterFixHookBuffIdByTarget(t)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return o?.Valid ? BigInt(o.GetFixHookBuffIdByTarget()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取定点钩锁BuffId失败", ["CharacterEntityId", t], ["ExploreComponent", o?.Valid]), BigInt(0))
    }
    static GetMotorcyclePullCollectionBuffIdByTarget(t)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return o?.Valid ? BigInt(o.GetPullCollectionBuffIdByTarget()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取拉取采集物BuffId失败", ["MotorcycleEntityId", t], ["ExploreComponent", o?.Valid]), BigInt(0))
    }
    static SetIsHookEndByInterrupt(t, o)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        r?.Valid && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车设置钩锁打断标志", ["MotorcycleEntityId", t], ["ExploreComponent", r?.Valid]); r.SetIsHookEndByInterruptProxy(o))
    }
}
exports.default = TsExploreComponentBlueprintFunctionLibrary;
//# sourceMappingURL=TsExploreComponentBlueprintFunctionLibrary.js.map
