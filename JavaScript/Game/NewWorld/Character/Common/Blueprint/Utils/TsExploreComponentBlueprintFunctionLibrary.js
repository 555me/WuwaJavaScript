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

        var o = EntitySystem_1.EntitySystem.GetComponent(t, 60);
        if (o?.Valid && o.InteractingTarget?.Valid) return o.InteractingTarget.HookLocation.ToUeVector();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 角色获取当前交互钩锁点坐标失败", ["CharacterEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.InteractingTarget?.EntityConfigId])
    }
    static MotorcycleGetHookLocation(t)
    {

        var o = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        if (o?.Valid && o.InteractingTarget?.Valid) return o.InteractingTarget.HookLocation.ToUeVector();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点坐标失败", ["MotorcycleEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.InteractingTarget?.EntityConfigId])
    }
    static CharacterGetInteractingHookEntityId(t)
    {

        var o = EntitySystem_1.EntitySystem.GetComponent(t, 60);
        return o?.Valid && o.InteractingTarget?.Valid ? o.InteractingTarget.Entity.Id : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点实体Id失败", ["CharacterEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.InteractingTarget?.EntityConfigId]), 0)
    }
    static MotorcycleGetInteractingHookEntityId(t)
    {

        var o = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return o?.Valid && o.InteractingTarget?.Valid ? o.InteractingTarget.Entity.Id : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点实体Id失败", ["MotorcycleEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.InteractingTarget?.EntityConfigId]), 0)
    }
    static MotorcyclePullCollection(t)
    {

        t = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return !!t?.Valid && t.TryPullCollection()
    }
    static IsMotorcyclePullingCollectionWithProgress(t)
    {

        t = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return !!t?.Valid && (t.PullingTarget?.PullCollectionWithProgress ?? !1)
    }
    static MotorcycleCheckPullCollectionFinished(t)
    {

        var o = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return o?.Valid ? !o.PullingTarget?.Valid || o.PullingTarget.MoveFinish : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 检查摩托车拉取采集物是否完成失败", ["MotorcycleEntityId", t], ["ExploreComponent", o?.Valid], ["EntityConfigId", o?.PullingTarget?.EntityConfigId]), !1)
    }
    static MotorcycleForceLockTarget(t, o)
    {

        var e = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        r = EntitySystem_1.EntitySystem.GetComponent(o, 92);
        return e?.Valid && r?.Valid ? e.ForceLockTarget(r, "MotorcycleForceLockTarget") : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车强制锁定目标失败", ["MotorcycleEntityId", t], ["TargetEntityId", o], ["TargetEntityConfigId", r?.EntityConfigId]), !1)
    }
    static CharacterForceLockTarget(t, o)
    {

        var e = EntitySystem_1.EntitySystem.GetComponent(t, 60);
        r = EntitySystem_1.EntitySystem.GetComponent(o, 92);
        return e?.Valid && r?.Valid ? e.ForceLockTarget(r, "CharacterForceLockTarget") : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 79, "[TsExploreComponentBlueprintFunctionLibrary] 角色强制锁定目标失败", ["CharacterEntityId", t], ["TargetEntityId", o], ["TargetEntityConfigId", r?.EntityConfigId]), !1)
    }
    static MotorcycleGetFixHookParams(t, o, e, r, n, i)
    {

        var c = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        y = c?.InteractingTarget;
        return c?.Valid && y?.Valid ? (y.GetMotorcycleFixHookParams(o, e, r, n, i), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 79, "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取钩锁配置失败", ["MotorcycleEntityId", t], ["TargetEntityConfigId", y?.EntityConfigId]), !1)
    }
    static SetExploreComponentSyncEnabled(t, o)
    {

        var e = EntitySystem_1.EntitySystem.GetComponent(t, 59);
        e?.Valid ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 探索组件同步开关", ["EntityId", t], ["SyncEnabled(Before)", e.SyncEnabled], ["SyncEnabled(After))", o]); e.SyncEnabled = o) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 探索组件同步开关设置失败", ["EntityId", t], ["ExploreComponent", e?.Valid])
    }
}
exports.default = TsExploreComponentBlueprintFunctionLibrary;
//# sourceMappingURL=TsExploreComponentBlueprintFunctionLibrary.js.map
