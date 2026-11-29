"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
class TsExploreComponentBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
{
    Constructor()
    {}
    static CharacterGetHookLocation(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        e = r?.InteractingTarget;
        if (r?.Valid && e) return e.HookLocation.ToUeVector();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取当前交互钩锁点坐标失败", ["CharacterEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", e?.EntityConfigId])
    }
    static MotorcycleGetHookLocation(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 63);
        e = r?.InteractingTarget;
        if (r?.Valid && e) return e.HookLocation.ToUeVector();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点坐标失败", ["MotorcycleEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", e?.EntityConfigId])
    }
    static CharacterGetInteractingHookEntityId(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        e = r?.InteractingTarget;
        return r?.Valid && e ? e.Entity.Id : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点实体Id失败", ["CharacterEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", e?.EntityConfigId]), 0)
    }
    static MotorcycleGetInteractingHookEntityId(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 63);
        e = r?.InteractingTarget;
        return r?.Valid && e ? e.Entity.Id : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点实体Id失败", ["MotorcycleEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", e?.EntityConfigId]), 0)
    }
    static CharacterGetInteractingHookType(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        e = r?.InteractingTarget;
        return r?.Valid && e ? e.GetHookInteractTypeBp() : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取当前交互物类型失败", ["CharacterEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", e?.EntityConfigId]), 0)
    }
    static MotorcycleGetInteractingHookType(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 63);
        e = r?.InteractingTarget;
        return r?.Valid && e ? e.GetHookInteractTypeBp() : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互物类型失败", ["MotorcycleEntityId", t], ["ExploreComponent", r?.Valid], ["EntityConfigId", e?.EntityConfigId]), 0)
    }
    static MotorcyclePullCollection(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 63);
        return !!t?.Valid && t.TryPullCollection()
    }
    static IsMotorcyclePullingCollectionWithProgress(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 63);
        return !!t?.Valid && (t.PullingTarget?.PullCollectionWithProgress ?? !1)
    }
    static MotorcycleCheckPullCollectionFinished(t)
    {
        var r;
        e = EntitySystem_1.EntitySystem.GetComponent(t, 63);
        return e?.Valid ? !(r = e.PullingTarget) || r.MoveFinish : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 检查摩托车拉取采集物是否完成失败", ["MotorcycleEntityId", t], ["ExploreComponent", e?.Valid], ["EntityConfigId", e?.PullingTarget?.EntityConfigId]), !1)
    }
    static MotorcycleForceLockTarget(t, r)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 63);
        o = EntitySystem_1.EntitySystem.GetComponent(r, 94);
        return e?.Valid && o?.Valid ? e.ForceLockTarget(o, "MotorcycleForceLockTarget") : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车强制锁定目标失败", ["MotorcycleEntityId", t], ["TargetEntityId", r], ["TargetEntityConfigId", o?.EntityConfigId]), !1)
    }
    static CharacterForceLockTarget(t, r)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        o = EntitySystem_1.EntitySystem.GetComponent(r, 94);
        return e?.Valid && o?.Valid ? e.ForceLockTarget(o, "CharacterForceLockTarget") : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 80, "[TsExploreComponentBlueprintFunctionLibrary] 角色强制锁定目标失败", ["CharacterEntityId", t], ["TargetEntityId", r], ["TargetEntityConfigId", o?.EntityConfigId]), !1)
    }
    static CharacterCancelLockTarget(t, r)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return e?.Valid ? (e.CancelLockTarget("CharacterCancelLockTarget", r), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 80, "[TsExploreComponentBlueprintFunctionLibrary] 角色取消锁定目标失败", ["CharacterEntityId", t]), !1)
    }
    static MotorcycleGetFixHookParams(t, r, e, o, n, i)
    {
        var a = EntitySystem_1.EntitySystem.GetComponent(t, 63);
        c = a?.InteractingTarget;
        return a?.Valid && c?.Valid ? (c.GetMotorcycleFixHookParams(r, e, o, n, i), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取钩锁配置失败", ["MotorcycleEntityId", t], ["TargetEntityConfigId", c?.EntityConfigId]), !1)
    }
    static SetExploreComponentSyncEnabled(t, r)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        e?.Valid ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 探索组件同步开关", ["EntityId", t], ["SyncEnabled(Before)", e.SyncEnabled], ["SyncEnabled(After))", r]); e.SyncEnabled = r) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 探索组件同步开关设置失败", ["EntityId", t], ["ExploreComponent", e?.Valid])
    }
    static TransferRoleInteractingTargetToVehicle(t, r)
    {
        var t = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        if (!t?.Valid) return !1;
        let e = t.InteractingTarget;
        return !!(e = e || t.FocusTarget) && !!(t = EntitySystem_1.EntitySystem.GetComponent(r, 63))?.Valid && (t.SetFocusTarget(e), !0)
    }
    static GetCharacterFixHookBuffIdByTarget(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        return r?.Valid ? BigInt(r.GetFixHookBuffIdByTarget()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取定点钩锁BuffId失败", ["CharacterEntityId", t], ["ExploreComponent", r?.Valid]), BigInt(0))
    }
    static CharacterGetInteractingFixHookExitDistance(t)
    {
        var r;
        e = EntitySystem_1.EntitySystem.GetComponent(t, 62);
        o = e?.InteractingTarget;
        return e?.Valid && o ? "FixedPointHook" !== (r = o.GetHookInteractConfig())?.Type ? 0 : r.ExitDistance ?? 0 : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取当前交互定点钩锁退出距离失败", ["CharacterEntityId", t], ["ExploreComponent", e?.Valid], ["EntityConfigId", o?.EntityConfigId]), 0)
    }
    static GetMotorcyclePullCollectionBuffIdByTarget(t)
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 63);
        return r?.Valid ? BigInt(r.GetPullCollectionBuffIdByTarget()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取拉取采集物BuffId失败", ["MotorcycleEntityId", t], ["ExploreComponent", r?.Valid]), BigInt(0))
    }
    static SetIsHookEndByInterrupt(t, r)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 63);
        e?.Valid && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车设置钩锁打断标志", ["MotorcycleEntityId", t], ["ExploreComponent", e?.Valid]); e.SetIsHookEndByInterruptProxy(r))
    }
    static GetManipulateInteractTargetLocation(t)
    {
        t = (EntitySystem_1.EntitySystem.GetComponent(t, 75)?.GetCurrentTarget)?.Entity.GetComponent(1);
        return t ? t.ActorLocation : Vector_1.Vector.ZeroVectorDouble
    }
}
exports.default = TsExploreComponentBlueprintFunctionLibrary;
//# sourceMappingURL=TsExploreComponentBlueprintFunctionLibrary.js.map
