"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem");
class TsExploreComponentBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
    Constructor() {}
    static CharacterGetHookLocation(t) {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 60);
        if (e?.Valid && e.InteractingTarget?.Valid) return e.InteractingTarget.HookLocation.ToUeVector();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79,
            "[TsExploreComponentBlueprintFunctionLibrary] 角色获取当前交互钩锁点坐标失败", ["CharacterEntityId", t], [
                "ExploreComponent", e?.Valid
            ], ["EntityConfigId", e?.InteractingTarget?.EntityConfigId])
    }
    static MotorcycleGetHookLocation(t) {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        if (e?.Valid && e.InteractingTarget?.Valid) return e.InteractingTarget.HookLocation.ToUeVector();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79,
            "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点坐标失败", ["MotorcycleEntityId", t], [
                "ExploreComponent", e?.Valid
            ], ["EntityConfigId", e?.InteractingTarget?.EntityConfigId])
    }
    static CharacterGetInteractingHookEntityId(t) {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 60);
        return e?.Valid && e.InteractingTarget?.Valid ? e.InteractingTarget.Entity.Id : (Log_1.Log
        .CheckInfo() && Log_1.Log.Info("Character", 79,
                "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点实体Id失败", ["CharacterEntityId", t],
                ["ExploreComponent", e?.Valid], ["EntityConfigId", e?.InteractingTarget?.EntityConfigId]), 0
            )
    }
    static MotorcycleGetInteractingHookEntityId(t) {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return e?.Valid && e.InteractingTarget?.Valid ? e.InteractingTarget.Entity.Id : (Log_1.Log
        .CheckInfo() && Log_1.Log.Info("Character", 79,
                "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取当前交互钩锁点实体Id失败", ["MotorcycleEntityId",
                t], ["ExploreComponent", e?.Valid], ["EntityConfigId", e?.InteractingTarget?.EntityConfigId]
                ), 0)
    }
    static MotorcyclePullCollection(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return !!t?.Valid && t.TryPullCollection()
    }
    static IsMotorcyclePullingCollectionWithProgress(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return !!t?.Valid && (t.PullingTarget?.PullCollectionWithProgress ?? !1)
    }
    static MotorcycleCheckPullCollectionFinished(t) {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 61);
        return e?.Valid ? !e.PullingTarget?.Valid || e.PullingTarget.MoveFinish : (Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 检查摩托车拉取采集物是否完成失败",
                ["MotorcycleEntityId", t], ["ExploreComponent", e?.Valid], ["EntityConfigId", e
                    ?.PullingTarget?.EntityConfigId
                ]), !1)
    }
    static MotorcycleForceLockTarget(t, e) {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 61),
            r = EntitySystem_1.EntitySystem.GetComponent(e, 92);
        return o?.Valid && r?.Valid ? o.ForceLockTarget(r, "MotorcycleForceLockTarget") : (Log_1.Log
        .CheckError() && Log_1.Log.Error("LevelPlay", 79,
            "[TsExploreComponentBlueprintFunctionLibrary] 摩托车强制锁定目标失败", ["MotorcycleEntityId", t], [
                "TargetEntityId", e
            ], ["TargetEntityConfigId", r?.EntityConfigId]), !1)
    }
    static CharacterForceLockTarget(t, e) {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 60),
            r = EntitySystem_1.EntitySystem.GetComponent(e, 92);
        return o?.Valid && r?.Valid ? o.ForceLockTarget(r, "CharacterForceLockTarget") : (Log_1.Log
        .CheckError() && Log_1.Log.Error("LevelPlay", 79,
                "[TsExploreComponentBlueprintFunctionLibrary] 角色强制锁定目标失败", ["CharacterEntityId", t], [
                    "TargetEntityId", e
                ], ["TargetEntityConfigId", r?.EntityConfigId]), !1)
    }
    static MotorcycleGetFixHookParams(t, e, o, r, n, i) {
        var c = EntitySystem_1.EntitySystem.GetComponent(t, 61),
            a = c?.InteractingTarget;
        return c?.Valid && a?.Valid ? (a.GetMotorcycleFixHookParams(e, o, r, n, i), !0) : (Log_1.Log
        .CheckError() && Log_1.Log.Error("LevelPlay", 79,
            "[TsExploreComponentBlueprintFunctionLibrary] 摩托车获取钩锁配置失败", ["MotorcycleEntityId", t], [
                "TargetEntityConfigId", a?.EntityConfigId
            ]), !1)
    }
    static SetExploreComponentSyncEnabled(t, e) {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 59);
        o?.Valid ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79,
            "[TsExploreComponentBlueprintFunctionLibrary] 探索组件同步开关", ["EntityId", t], [
                "SyncEnabled(Before)", o.SyncEnabled
            ], ["SyncEnabled(After))", e]), o.SyncEnabled = e) : Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "Character", 79, "[TsExploreComponentBlueprintFunctionLibrary] 探索组件同步开关设置失败", ["EntityId", t], [
                "ExploreComponent", o?.Valid
            ])
    }
    static TransferRoleInteractingTargetToVehicle(t, e) {
        var t = EntitySystem_1.EntitySystem.GetComponent(t, 60);
        if (!t?.Valid) return !1;
        let o = t.InteractingTarget;
        return !!(o = o || t.FocusTarget) && !!(t = EntitySystem_1.EntitySystem.GetComponent(e, 61))
            ?.Valid && (t.SetFocusTarget(o), !0)
    }
}
exports.default = TsExploreComponentBlueprintFunctionLibrary;
//# sourceMappingURL=TsExploreComponentBlueprintFunctionLibrary.js.map
