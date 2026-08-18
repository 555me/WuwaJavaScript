"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CharacterUnifiedStateTypes_1 = require("../../Component/Abilities/CharacterUnifiedStateTypes");
class TsManipulateInteractBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
{
    Constructor()
    {}
    static GetManipulateInteractComp(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 74);
        return t?.Valid ? t : void 0
    }
    static GetMechascoutDragInteractType(t)
    {
        var t = TsManipulateInteractBlueprintFunctionLibrary.GetManipulateInteractComp(t);
        return (t = t && (t.SelectedTargetInternal ?? t.BestTargetInternal)) ? t.GetUeDragType() : 2
    }
    static StartMechascoutDragInteract(t)
    {
        var e = TsManipulateInteractBlueprintFunctionLibrary.GetManipulateInteractComp(t);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[StartMechascoutDragInteract] 组件无效"), !1;
        var a = e.GetCurrentTarget;
        if (!a || a.Type !== IComponent_1.EExploreSkillInteractType.MechascoutDrag) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[StartMechascoutDragInteract] 无有效交互点"), !1;
        const c = a.GetUeDragType();
        if (2 === c) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[StartMechascoutDragInteract] 无效拉拽类型"), !1;
        var r = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        if (!r?.Valid) return !1;
        var n = a.FindNearestTriggerPoint(r.ActorLocationProxy);
        if (!n) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[StartMechascoutDragInteract] 未找到有效触发点"), !1;
        const o = EntitySystem_1.EntitySystem.GetComponent(t, 32);
        if (!o?.Valid) return !1;
        const i = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        if (!i?.Valid) return !1;
        e.StartMechascoutDragInteract();
        const u = a.Entity.GetComponent(1);
        e = Vector_1.Vector.Create(n);
        return e.Z += r.ScaledHalfHeight, ModelManager_1.ModelManager.BattleInputModel.SetAllInputEnable(!1, 2), o.AddCustomMoveToLocation(e, () =>
        {
            u?.Valid ? o.AddCustomSetTurnToTarget(u, 0, 0, () =>
            {
                i.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop), ModelManager_1.ModelManager.BattleInputModel.SetAllInputEnable(!0, 2), TsManipulateInteractBlueprintFunctionLibrary.TryBeginDragSkill(t, c)
            }) : (i.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop), ModelManager_1.ModelManager.BattleInputModel.SetAllInputEnable(!0, 2), TsManipulateInteractBlueprintFunctionLibrary.TryBeginDragSkill(t, c))
        }), !0
    }
    static AttachMechascoutInteractActorToSocket(t)
    {
        var e;
        a = TsManipulateInteractBlueprintFunctionLibrary.GetManipulateInteractComp(t);
        return a ? (a = a.SelectedTargetInternal ?? a.BestTargetInternal)?.Valid ? (t = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid && t.Actor?.Mesh ? (e = a.Entity.GetComponent(1)?.Owner)?.IsValid() ? (e.K2_AttachToComponent(t.Actor.Mesh, TsManipulateInteractBlueprintFunctionLibrary.MechascoutAttachSocket, 1, 1, 1, !1), a.SaveAndDisableActorCollision(), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[AttachMechascoutInteractActorToSocket] 目标Actor无效"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[AttachMechascoutInteractActorToSocket] 角色Mesh无效"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[AttachMechascoutInteractActorToSocket] 无有效交互点"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[AttachMechascoutInteractActorToSocket] 组件无效"), !1)
    }
    static DetachMechascoutInteractActor(t)
    {
        var e;
        t = TsManipulateInteractBlueprintFunctionLibrary.GetManipulateInteractComp(t);
        return t ? (t = t.SelectedTargetInternal ?? t.BestTargetInternal)?.Valid ? (e = t.Entity.GetComponent(1)?.Owner)?.IsValid() ? (e.K2_DetachFromActor(1, 1, 1), t.RestoreActorCollision(), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[DetachMechascoutInteractActor] 目标Actor无效"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[DetachMechascoutInteractActor] 无有效交互点"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[DetachMechascoutInteractActor] 组件无效"), !1)
    }
    static AttachMechascoutManipulateActorToSocket(t)
    {
        var e, a;
        c = EntitySystem_1.EntitySystem.GetComponent(t, 73);
        return c ? (a = c.GetHoldingEntity())?.Valid ? (e = a.GetComponent(171))?.Valid ? (t = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid && t.Actor?.Mesh ? (a = a.GetComponent(1)?.Owner)?.IsValid() ? (a.K2_AttachToComponent(t.Actor.Mesh, TsManipulateInteractBlueprintFunctionLibrary.MechascoutManipulateAttachSocket, 2, 2, 2, !1); e.SetEnableTargetLocationCalculation(!1), e.ActorComp?.Valid && (e.ActorComp.PhysicsMode = 0), c.MarkCastOnDetach(), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[AttachMechascoutManipulateActorToSocket] 目标Actor无效"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[AttachMechascoutManipulateActorToSocket] 角色Mesh无效"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[AttachMechascoutManipulateActorToSocket] 控物组件无效"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[AttachMechascoutManipulateActorToSocket] 无有效交互点"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[AttachMechascoutManipulateActorToSocket] 组件无效"), !1)
    }
    static DetachMechascoutManipulateActor(t)
    {
        var e, a;
        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
        return t ? (a = t.GetHoldingEntity())?.Valid ? (e = a.GetComponent(171))?.Valid ? (a = a.GetComponent(1)?.Owner)?.IsValid() ? (a.K2_DetachFromActor(1, 1, 1); e.SetEnableTargetLocationCalculation(!0), t.TryCastOnDetach(), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[DetachMechascoutInteractActor] 目标Actor无效"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[DetachMechascoutManipulateActor] 控物组件无效"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[DetachMechascoutInteractActor] 无有效交互点"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[AttachMechascoutManipulateActorToSocket] 组件无效"), !1)
    }
    static TryBeginDragSkill(t, e)
    {
        e = TsManipulateInteractBlueprintFunctionLibrary.SkillIdMap.get(e);
        void 0 === e || e <= 0 || (t = EntitySystem_1.EntitySystem.GetComponent(t, 44))?.Valid && t.BeginSkill(e,
        {
            Reason: "[StartMechascoutDragInteract]"
        })
    }
    static EndMechascoutDragInteract(t, e)
    {
        t = TsManipulateInteractBlueprintFunctionLibrary.GetManipulateInteractComp(t);
        t ? t.EndMechascoutDragInteract() : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[EndMechascoutDragInteract] 组件无效")
    }
}
TsManipulateInteractBlueprintFunctionLibrary.SkillIdMap = new Map([[1, 5045003], [0, 5045004]]);
TsManipulateInteractBlueprintFunctionLibrary.MechascoutAttachSocket = FNameUtil_1.FNameUtil.GetDynamicFName("WeaponProp04");
TsManipulateInteractBlueprintFunctionLibrary.MechascoutManipulateAttachSocket = FNameUtil_1.FNameUtil.GetDynamicFName("WeaponProp05");
exports.default = TsManipulateInteractBlueprintFunctionLibrary;
//# sourceMappingURL=TsManipulateInteractBlueprintFunctionLibrary.js.map
