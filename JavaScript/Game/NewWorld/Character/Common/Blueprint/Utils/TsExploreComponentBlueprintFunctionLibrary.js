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
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        if (r?.Valid && r.InteractingTarget?.Valid) return r.InteractingTarget.HookLocation.ToUeVector();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取当前交互钩锁点坐标失败", ["CharacterEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", r?.InteractingTarget?.EntityConfigId])
    }
    static MotorcycleGetHookLocation(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        if (r?.Valid && r.InteractingTarget?.Valid) return r.InteractingTarget.HookLocation.ToUeVector();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点坐标失败", ["MotorcycleEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", r?.InteractingTarget?.EntityConfigId])
    }
    static CharacterGetInteractingHookEntityId(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return r?.Valid && r.InteractingTarget?.Valid ? r.InteractingTarget.Entity.Id : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点实体Id失败", ["CharacterEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", r?.InteractingTarget?.EntityConfigId]), 0)
    }
    static MotorcycleGetInteractingHookEntityId(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return r?.Valid && r.InteractingTarget?.Valid ? r.InteractingTarget.Entity.Id : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点实体Id失败", ["MotorcycleEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", r?.InteractingTarget?.EntityConfigId]), 0)
    }
    static CharacterGetInteractingHookType(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return r?.Valid && r.InteractingTarget?.Valid ? r.InteractingTarget.GetHookInteractTypeBp() : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取当前交互物类型失败", ["CharacterEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", r?.InteractingTarget?.EntityConfigId]), 0)
    }
    static MotorcycleGetInteractingHookType(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return r?.Valid && r.InteractingTarget?.Valid ? r.InteractingTarget.GetHookInteractTypeBp() : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互物类型失败", ["MotorcycleEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", r?.InteractingTarget?.EntityConfigId]), 0)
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
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return r?.Valid ? !r.PullingTarget?.Valid || r.PullingTarget.MoveFinish : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 检查摩托车拉取采集物是否完成失败", ["MotorcycleEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", r?.PullingTarget?.EntityConfigId]), !1)
    }
    static MotorcycleForceLockTarget(t, r)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        o = EntitySystem_1.EntitySystem.GetComponent(r, 93);
        return e?.Valid && o?.Valid ? e.ForceLockTarget(o, "MotorcycleForceLockTarget") : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车强制锁定目标失败", ["MotorcycleEntityId", t], ["TargetEntityId", r], ["TargetEntityConfigId", o?.EntityConfigId]), !1)
    }
    static CharacterForceLockTarget(t, r)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        o = EntitySystem_1.EntitySystem.GetComponent(r, 93);
        return e?.Valid && o?.Valid ? e.ForceLockTarget(o, "CharacterForceLockTarget") : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 79, "[TsExploreComponentBlueprintFunctionLibrary] 角色强制锁定目标失败", ["CharacterEntityId", t], ["TargetEntityId", r], ["TargetEntityConfigId", o?.EntityConfigId]), !1)
    }
    static CharacterCancelLockTarget(t, r)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return e?.Valid ? (e.CancelLockTarget("CharacterCancelLockTarget", r), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 79, "[TsExploreComponentBlueprintFunctionLibrary] 角色取消锁定目标失败", ["CharacterEntityId", t]), !1)
    }
    static MotorcycleGetFixHookParams(t, r, e, o, n, i)
    {
        var a = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        c = a?.InteractingTarget;
        return a?.Valid && c?.Valid ? (c.GetMotorcycleFixHookParams(r, e, o, n, i), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取钩锁配置失败", ["MotorcycleEntityId", t], ["TargetEntityConfigId", c?.EntityConfigId]), !1)
    }
    static SetExploreComponentSyncEnabled(t, r)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 60);
        e?.Valid ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 探索组件同步开关", ["EntityId", t], ["SyncEnabled(Before)", e.SyncEnabled], ["SyncEnabled(After))", r]); e.SyncEnabled = r) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 探索组件同步开关设置失败", ["EntityId", t], ["ExploreComponent", e?.Valid])
    }
    static TransferRoleInteractingTargetToVehicle(t, r)
    {
        var t = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        if (!t?.Valid) return !1;
        let e = t.InteractingTarget;
        return !!(e = e || t.FocusTarget) && !!(t = EntitySystem_1.EntitySystem.GetComponent(r, 62))?.Valid && (t.SetFocusTarget(e), !0)
    }
    static GetCharacterFixHookBuffIdByTarget(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return r?.Valid ? BigInt(r.GetFixHookBuffIdByTarget()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取定点钩锁BuffId失败", ["CharacterEntityId", t], ["ExploreComponent", r?.Valid]), BigInt(0))
    }
    static GetMotorcyclePullCollectionBuffIdByTarget(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return r?.Valid ? BigInt(r.GetPullCollectionBuffIdByTarget()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取拉取采集物BuffId失败", ["MotorcycleEntityId", t], ["ExploreComponent", r?.Valid]), BigInt(0))
    }
    static SetIsHookEndByInterrupt(t, r)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        e?.Valid && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车设置钩锁打断标志", ["MotorcycleEntityId", t], ["ExploreComponent", e?.Valid]); e.SetIsHookEndByInterruptProxy(r))
    }
}
exports.default = TsExploreComponentBlueprintFunctionLibrary;
//# sourceMappingURL=TsExploreComponentBlueprintFunctionLibrary.js.map
