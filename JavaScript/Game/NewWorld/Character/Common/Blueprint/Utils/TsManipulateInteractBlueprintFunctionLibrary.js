"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent"),
    CharacterUnifiedStateTypes_1 = require("../../Component/Abilities/CharacterUnifiedStateTypes");
class TsManipulateInteractBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
    Constructor() {}
    static GetManipulateInteractComp(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
        return t?.Valid ? t : void 0
    }
    static GetMechascoutDragInteractType(t) {
        var t = TsManipulateInteractBlueprintFunctionLibrary.GetManipulateInteractComp(t);
        return (t = t && (t.SelectedTargetInternal ?? t.BestTargetInternal)) ? t.GetUeDragType() : 2
    }
    static StartMechascoutDragInteract(t) {
        var e = TsManipulateInteractBlueprintFunctionLibrary.GetManipulateInteractComp(t);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
            "[StartMechascoutDragInteract] 组件无效"), !1;
        var c = e.GetCurrentTarget;
        if (!c || c.Type !== IComponent_1.EExploreSkillInteractType.MechascoutDrag) return Log_1.Log
        .CheckError() && Log_1.Log.Error("SceneItem", 31, "[StartMechascoutDragInteract] 无有效交互点"), !1;
        const a = c.GetUeDragType();
        if (2 === a) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
            "[StartMechascoutDragInteract] 无效拉拽类型"), !1;
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        if (!r?.Valid) return !1;
        var n = c.FindNearestTriggerPoint(r.ActorLocationProxy);
        if (!n) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
            "[StartMechascoutDragInteract] 未找到有效触发点"), !1;
        const o = EntitySystem_1.EntitySystem.GetComponent(t, 32);
        if (!o?.Valid) return !1;
        const i = EntitySystem_1.EntitySystem.GetComponent(t, 189);
        if (!i?.Valid) return !1;
        e.StartMechascoutDragInteract();
        const u = c.Entity.GetComponent(1);
        e = Vector_1.Vector.Create(n);
        return e.Z += r.ScaledHalfHeight, o.AddCustomMoveToLocation(e, () => {
            u?.Valid ? o.AddCustomSetTurnToTarget(u, 0, 0, () => {
                i.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop),
                    TsManipulateInteractBlueprintFunctionLibrary.TryBeginDragSkill(t, a)
            }) : (i.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop),
                TsManipulateInteractBlueprintFunctionLibrary.TryBeginDragSkill(t, a))
        }), !0
    }
    static AttachMechascoutInteractActorToSocket(t) {
        var e, c = TsManipulateInteractBlueprintFunctionLibrary.GetManipulateInteractComp(t);
        return c ? (c = c.SelectedTargetInternal ?? c.BestTargetInternal)
            ?.Valid ? (t = EntitySystem_1.EntitySystem.GetComponent(t, 3))
            ?.Valid && t.Actor?.Mesh ? (e = c.Entity.GetComponent(1)
                ?.Owner)
            ?.IsValid() ? (e.K2_AttachToComponent(t.Actor.Mesh, TsManipulateInteractBlueprintFunctionLibrary
                .MechascoutAttachSocket, 1, 1, 1, !1), c.SaveAndDisableActorCollision(), !0) : (Log_1.Log
                .CheckError() && Log_1.Log.Error("SceneItem", 31,
                    "[AttachMechascoutInteractActorToSocket] 目标Actor无效"), !1) : (Log_1.Log.CheckError() && Log_1
                .Log.Error("SceneItem", 31, "[AttachMechascoutInteractActorToSocket] 角色Mesh无效"), !1) : (Log_1
                .Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
                    "[AttachMechascoutInteractActorToSocket] 无有效交互点"), !1) : (Log_1.Log.CheckError() && Log_1
                .Log.Error("SceneItem", 31, "[AttachMechascoutInteractActorToSocket] 组件无效"), !1)
    }
    static DetachMechascoutInteractActor(t) {
        var e, t = TsManipulateInteractBlueprintFunctionLibrary.GetManipulateInteractComp(t);
        return t ? (t = t.SelectedTargetInternal ?? t.BestTargetInternal)
            ?.Valid ? (e = t.Entity.GetComponent(1)
                ?.Owner)
            ?.IsValid() ? (e.K2_DetachFromActor(1, 1, 1), t.RestoreActorCollision(), !0) : (Log_1.Log
                .CheckError() && Log_1.Log.Error("SceneItem", 31, "[DetachMechascoutInteractActor] 目标Actor无效"),
                !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
                "[DetachMechascoutInteractActor] 无有效交互点"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "SceneItem", 31, "[DetachMechascoutInteractActor] 组件无效"), !1)
    }
    static AttachMechascoutManipulateActorToSocket(t) {
        var e, c = EntitySystem_1.EntitySystem.GetComponent(t, 72);
        return c ? (c = c.GetHoldingEntity())
            ?.Valid ? (e = c.GetComponent(170))
            ?.Valid ? (t = EntitySystem_1.EntitySystem.GetComponent(t, 3))
            ?.Valid && t.Actor?.Mesh ? (c = c.GetComponent(1)
                ?.Owner)
            ?.IsValid() ? (c.K2_AttachToComponent(t.Actor.Mesh, TsManipulateInteractBlueprintFunctionLibrary
                    .MechascoutManipulateAttachSocket, 2, 2, 2, !1), e.SetEnableTargetLocationCalculation(!1), !
                0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
                "[AttachMechascoutManipulateActorToSocket] 目标Actor无效"), !1) : (Log_1.Log.CheckError() && Log_1
                .Log.Error("SceneItem", 31, "[AttachMechascoutManipulateActorToSocket] 角色Mesh无效"), !1) : (Log_1
                .Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
                    "[AttachMechascoutManipulateActorToSocket] 控物组件无效"), !1) : (Log_1.Log.CheckError() && Log_1
                .Log.Error("SceneItem", 31, "[AttachMechascoutManipulateActorToSocket] 无有效交互点"), !1) : (Log_1
                .Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
                    "[AttachMechascoutManipulateActorToSocket] 组件无效"), !1)
    }
    static DetachMechascoutManipulateActor(t) {
        var e, t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
        return t ? (t = t.GetHoldingEntity())
            ?.Valid ? (e = t.GetComponent(170))
            ?.Valid ? (t = t.GetComponent(1)
                ?.Owner)
            ?.IsValid() ? (t.K2_DetachFromActor(1, 1, 1), e.SetEnableTargetLocationCalculation(!0), !0) : (Log_1
                .Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
                    "[DetachMechascoutInteractActor] 目标Actor无效"), !1) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("SceneItem", 31, "[DetachMechascoutManipulateActor] 控物组件无效"), !1) : (Log_1.Log
                .CheckError() && Log_1.Log.Error("SceneItem", 31, "[DetachMechascoutInteractActor] 无有效交互点"), !1
                ) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
                "[AttachMechascoutManipulateActorToSocket] 组件无效"), !1)
    }
    static TryBeginDragSkill(t, e) {
        e = TsManipulateInteractBlueprintFunctionLibrary.SkillIdMap.get(e);
        void 0 === e || e <= 0 || (t = EntitySystem_1.EntitySystem.GetComponent(t, 44))
            ?.Valid && t.BeginSkill(e, {
                Reason: "[StartMechascoutDragInteract]"
            })
    }
    static EndMechascoutDragInteract(t, e) {
        t = TsManipulateInteractBlueprintFunctionLibrary.GetManipulateInteractComp(t);
        t ? t.EndMechascoutDragInteract() : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
            "[EndMechascoutDragInteract] 组件无效")
    }
}
TsManipulateInteractBlueprintFunctionLibrary.SkillIdMap = new Map([
        [1, 5045003],
        [0, 5045004]
    ]), TsManipulateInteractBlueprintFunctionLibrary.MechascoutAttachSocket = FNameUtil_1.FNameUtil.GetDynamicFName(
        "WeaponProp04"), TsManipulateInteractBlueprintFunctionLibrary.MechascoutManipulateAttachSocket = FNameUtil_1
    .FNameUtil.GetDynamicFName("WeaponProp05"), exports.default = TsManipulateInteractBlueprintFunctionLibrary;
//# sourceMappingURL=TsManipulateInteractBlueprintFunctionLibrary.js.map
