"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../../../../Camera/CameraController"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    Global_1 = require("../../../../../Global"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils"),
    MotorcycleMoveComponent_1 = require("../../../../Vehicle/Motorcycle/MotorcycleMoveComponent"),
    CharacterUtils_1 = require("../../../CharacterUtils"),
    CharacterGasDebugComponent_1 = require("../../Component/Abilities/CharacterGasDebugComponent"),
    CharacterStatisticsComponent_1 = require("../../Component/Abilities/CharacterStatisticsComponent"),
    CharacterUnifiedStateTypes_1 = require("../../Component/Abilities/CharacterUnifiedStateTypes"),
    SAVE_PATH = "Statistics/FightDataRecord/";
class CharacterBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
    Constructor() {}
    static SetPartCollisionSwitch(t, e, r, a, i, n) {
        t?.IsValid() && t.CharacterActorComponent?.Valid ? t.CharacterActorComponent.SetPartCollisionSwitch(e,
            r, a, i, n) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "传入的character为空1")
    }
    static ResetPartCollisionSwitch(t, e) {
        var t = t.CharacterActorComponent,
            r = t.GetPartConf(e);
        r && t.SetPartCollisionSwitch(e, r.IsBlockPawn, r.IsBulletDetect, r.IsBlockCamera, r
            .IsActiveOcclusionDither)
    }
    static GetCharacterActorByEntityId(t) {
        t = EntitySystem_1.EntitySystem.Get(t);
        if (t?.Valid) return t.GetComponent(3)
            ?.Owner
    }
    static CharacterOperationRecord(t) {
        CharacterStatisticsComponent_1.CharacterStatisticsComponent.OperationRecord(t), t ?
            CharacterGasDebugComponent_1.CharacterGasDebugComponent.BeginRecord() : CharacterGasDebugComponent_1
            .CharacterGasDebugComponent.EndRecord()
    }
    static GetStatisticsOpen() {
        return CharacterStatisticsComponent_1.CharacterStatisticsComponent.OpenOperationRecord
    }
    static SaveCharacterOperationRecord() {
        CharacterGasDebugComponent_1.CharacterGasDebugComponent.EndRecord();
        var t = CharacterStatisticsComponent_1.CharacterStatisticsComponent.ExportRecord();
        if (t) {
            if (UE.KuroStaticLibrary.SaveStringToFile(t, UE.BlueprintPathsLibrary.ProjectSavedDir() +
                    SAVE_PATH + "OperationRecord.csv", !0) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test",
                        20, "OperationRecord写入完成"), CharacterBlueprintFunctionLibrary
                    .SaveCharacterStatisticsData())) return !0;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 20, "OperationRecord写入失败")
        }
        return !1
    }
    static SaveCharacterStatisticsData() {
        var t = CharacterStatisticsComponent_1.CharacterStatisticsComponent.ExportStatisticsByAttackType(),
            e = CharacterStatisticsComponent_1.CharacterStatisticsComponent.ExportStatisticsBySkillType(),
            r = !t,
            a = !e;
        if (r || a) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 20, "读取数据为空", ["A表为空", a], ["B表为空", r]);
        else {
            a = UE.BlueprintPathsLibrary.ProjectSavedDir(), r = UE.KuroStaticLibrary.SaveStringToFile(t, a +
                SAVE_PATH + "DamageStatisticsRecord_B.csv", !0), t = UE.KuroStaticLibrary.SaveStringToFile(
                e, a + SAVE_PATH + "DamageStatisticsRecord_A.csv", !0);
            if (r && t) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 20, "DamageRecord_B写入完成"), !0;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 20, "DamageRecord_B写入失败", ["A", t], ["B", r])
        }
        return !1
    }
    static GetOperationRecordCount() {
        return CharacterStatisticsComponent_1.CharacterStatisticsComponent.OperationRecordCount()
    }
    static CleanupOperationRecord() {
        CharacterStatisticsComponent_1.CharacterStatisticsComponent.CleanupOperationRecord(),
            CharacterStatisticsComponent_1.CharacterStatisticsComponent.CleanupRecordData(),
            CharacterGasDebugComponent_1.CharacterGasDebugComponent.CleanupRecord()
    }
    static SetHalfLengthRecord(t) {
        CharacterStatisticsComponent_1.CharacterStatisticsComponent.HalfLengthRecordSquared = Math.pow(t, 2)
    }
    static SetCombatStarted(t, e, r, a, i, n, o, c, s) {
        var l = new Array;
        a && l.push(0), i && l.push(1), n && l.push(2), o && l.push(3), c && l.push(4), s && l.push(5),
            CharacterStatisticsComponent_1.CharacterStatisticsComponent.SetCombatStarted(t, l, e, r)
    }
    static SetTypeOpen(t, e, r, a, i, n) {
        var o = new Array;
        t && o.push(0), e && o.push(1), r && o.push(2), a && o.push(3), i && o.push(4), n && o.push(5),
            CharacterStatisticsComponent_1.CharacterStatisticsComponent.SetTypeOpen(o)
    }
    static GetAttackerCombatEntities() {
        return CharacterStatisticsComponent_1.CharacterStatisticsComponent.GetAttackerCombatEntities()
    }
    static GetTargetCombatEntities() {
        return CharacterStatisticsComponent_1.CharacterStatisticsComponent.GetTargetCombatEntities()
    }
    static SetCurrentAttacker(t) {
        CharacterStatisticsComponent_1.CharacterStatisticsComponent.SetCurrentAttacker(t)
    }
    static SetCurrentTarget(t) {
        CharacterStatisticsComponent_1.CharacterStatisticsComponent.SetCurrentTarget(t)
    }
    static GetItemsReset() {
        return CharacterStatisticsComponent_1.CharacterStatisticsComponent.ItemReset
    }
    static OnItemsResetFinished() {
        CharacterStatisticsComponent_1.CharacterStatisticsComponent.OnItemsResetFinished()
    }
    static GetSubItemsListView(t, e) {
        return CharacterStatisticsComponent_1.CharacterStatisticsComponent.GetSubItemsListView(t, e)
    }
    static GetItemListViewCount() {
        return CharacterStatisticsComponent_1.CharacterStatisticsComponent.GetItemListViewCount()
    }
    static TestLeaveSplineMove(t) {
        t.GetEntityNoBlueprint()
            .GetComponent(121)
            .EndSplineMove(1), CameraController_1.CameraController.MainModel.FightCamera.LogicComponent
            .ExitCameraSpline()
    }
    static GetBaseCharacterTransform() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return t ? t.ActorTransform : MathUtils_1.MathUtils.DefaultTransformDouble
    }
    static SetActorExtraSkeletalMeshComponent(t, e) {
        var t = ModelManager_1.ModelManager.CharacterModel.GetHandle(t);
        t && (t = t.Entity?.GetComponent(3)) && t.AddExtraSkeletalMeshComponent(e)
    }
    static CanCharacterMonsterOrSummonedDisplayEffect(t) {
        return !t || !(t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t.EntityId))
            ?.Valid || !!CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(t)
    }
    static DetachFromHost(t, e, r) {
        var t = EntitySystem_1.EntitySystem.Get(t);
        t?.Valid && (t = t.GetComponent(194))
            ?.Valid && t.DetachFromHost(e, r, !0)
    }
    static GetCharacterGravityDirect() {
        return GravityUtils_1.GravityUtils.GetGravityDirectForActor(Global_1.Global.BaseCharacter
                ?.CharacterActorComponent)
            .ToUeVector()
    }
    static GetCharacterGravityUp() {
        return GravityUtils_1.GravityUtils.GetGravityUpForActor(Global_1.Global.BaseCharacter
                ?.CharacterActorComponent)
            .ToUeVector()
    }
    static SetGravityDirect(t, e) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t);
        t?.Valid && (t = t.Entity.GetComponent(192))
            ?.Valid && t.SetGravityDirectByNumber(e.X, e.Y, e.Z)
    }
    static EnableSelfCentered(t, e, r) {
        CharacterBlueprintFunctionLibrary.ResumeTimeHandle?.Valid() && (CharacterBlueprintFunctionLibrary
            .ResumeTimeHandle.Remove(), CharacterBlueprintFunctionLibrary.ResumeTimeHandle = void 0);
        const a = r * TimeUtil_1.TimeUtil.InverseMillisecond * e;
        ControllerHolder_1.ControllerHolder.CharacterController.EnterSelfCenteredMode(t, e, r), 0 < a && (
            CharacterBlueprintFunctionLibrary.ResumeTimeHandle = TimerSystem_1.TimerSystem.Delay(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TimeDilation", 57,
                        "EnableSelfCentered StopTimerSystem", ["selfCenteredMode", t], ["timeDilation",
                            e
                        ], ["interval(ms)", a], ["timerHandle.Id", CharacterBlueprintFunctionLibrary
                            .ResumeTimeHandle?.Id
                        ]), 5 === t ? ControllerHolder_1.ControllerHolder.CharacterController
                    .ExitSkillSelfCenteredMode() : ControllerHolder_1.ControllerHolder
                    .CharacterController.ExitSelfCenteredMode(t), CharacterBlueprintFunctionLibrary
                    .ResumeTimeHandle?.Valid() && (CharacterBlueprintFunctionLibrary.ResumeTimeHandle
                        .Remove(), CharacterBlueprintFunctionLibrary.ResumeTimeHandle = void 0)
            }, a), Log_1.Log.CheckInfo()) && Log_1.Log.Info("TimeDilation", 57,
            "EnableSelfCentered EnableTimerSystem", ["timeDilation", e], ["selfCenteredMode", t], [
                "interval(ms)", a
            ], ["timerHandle.Id", CharacterBlueprintFunctionLibrary.ResumeTimeHandle?.Id])
    }
    static DisableSelfCentered(t) {
        ControllerHolder_1.ControllerHolder.CharacterController.ExitSelfCenteredMode(t), Log_1.Log
        .CheckInfo() && Log_1.Log.Info("TimeDilation", 57, "DisableSelfCentered", ["selfCenteredMode", t])
    }
    static IsAnySelfCenteredModeEnabled() {
        return ModelManager_1.ModelManager.CharacterModel?.EnabledSelfCentered ?? !1
    }
    static IsSelfCenteredModeEnabled(t) {
        return ControllerHolder_1.ControllerHolder.CharacterController.IsSelfCenteredModeEnabled(t)
    }
    static GetEntityForeverTimeDilation(t) {
        CharacterBlueprintFunctionLibrary.EntityTimeDilation || (CharacterBlueprintFunctionLibrary
                .EntityTimeDilation = new UE.SEntityTimeDilation), CharacterBlueprintFunctionLibrary
            .EntityTimeDilation.SourceType = -1;
        var t = EntitySystem_1.EntitySystem.GetComponent(t, 136);
        return t?.Valid && (t = t.GetTopForeverTimeScaleConfig()) && (CharacterBlueprintFunctionLibrary
                .EntityTimeDilation.SourceType = t.SourceType, CharacterBlueprintFunctionLibrary
                .EntityTimeDilation.TimeDilation = t.TimeDilation), CharacterBlueprintFunctionLibrary
            .EntityTimeDilation
    }
    static GetSelfCenteredMode() {
        return ModelManager_1.ModelManager.CharacterModel.SelfCenteredMode
    }
    static GetSelfCenteredTimeDilation() {
        return ModelManager_1.ModelManager.CharacterModel.SelfCenteredTimeDilation
    }
    static GetInverseSelfCenteredTimeDilation() {
        return ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation
    }
    static SetPlanarReflectionShowPlayers(t) {
        for (const r of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems()) {
            var e = r.EntityHandle?.Entity?.GetComponent(3)
                ?.Owner;
            e && t.ShowOnlyActors.Add(e)
        }
    }
    static SetCharacterDirectlySightLockEnableState(t, e) {
        t = EntitySystem_1.EntitySystem.Get(t);
        t?.Valid && t.GetComponent(191)
            ?.SetDirectlySightEnableState(e, "通过蓝图接口设置")
    }
    static SetCharacterSightLockBoneLimit(t, e = -23, r = 23, a = -10, i = 13, n = 5, o = new UE.Vector(.3, -1, 0),
        c = new UE.Vector(.3, -1, 0)) {
        t = EntitySystem_1.EntitySystem.Get(t);
        t?.Valid && t.GetComponent(191)
            ?.SetSightBoneLimit(e, r, a, i, n, o, c)
    }
    static RestoreSightLockBoneLimit(t) {
        t = EntitySystem_1.EntitySystem.Get(t);
        t?.Valid && t.GetComponent(191)
            ?.RestoreSightBoneLimit()
    }
    static GetCharacterMovementModeInfo(t) {
        var e, t = EntitySystem_1.EntitySystem.Get(t);
        return t?.Valid && (e = t.GetComponent(192)
                ?.CharacterMovement)
            ?.IsValid() && t.GetComponent(189)
            ?.Valid ? "Mode: " + CharacterUtils_1.CharacterUtils.GetMovementModeName(e.MovementMode) +
            ", CustomMode: " + CharacterUtils_1.CharacterUtils.GetCustomMovementModeName(e.CustomMovementMode) :
            ""
    }
    static GetCharacterMovementStateInfo(t) {
        var t = EntitySystem_1.EntitySystem.Get(t);
        return t?.Valid && (t.GetComponent(192)
                ?.CharacterMovement)
            ?.IsValid() && (t = t.GetComponent(189))
            ?.Valid ? "PositionState: " + CharacterUnifiedStateTypes_1.ECharPositionState[t.PositionState] +
            ", MoveState: " + CharacterUnifiedStateTypes_1.ECharMoveState[t.MoveState] : ""
    }
    static GetVehicleMovementModeInfo(t) {
        var e, t = EntitySystem_1.EntitySystem.Get(t);
        return t?.Valid && (e = (t = t.GetComponent(253))
                ?.VehicleMovement, t?.Valid) && e?.IsValid() ? "Mode: " + CharacterUtils_1.CharacterUtils
            .GetVehicleMovementModeName(e.MovementMode) + ", " : ""
    }
    static GetVehicleMovementStateInfo(t) {
        t = EntitySystem_1.EntitySystem.Get(t);
        if (!t?.Valid) return "";
        t = t.GetComponent(253);
        if (!t?.Valid || !t.VehicleMovement?.IsValid()) return "";
        let e = "";
        return t instanceof MotorcycleMoveComponent_1.MotorcycleMoveComponent && (e = ", Drifting: " + (t
                .DriftingState ? "true" : "false")), "IsMoving: " + (t.IsMoving ? "true" : "false") +
            ", IsStandardGravity: " + (t.IsStandardGravity ? "true" : "false") + e
    }
}
CharacterBlueprintFunctionLibrary.ResumeTimeHandle = void 0, CharacterBlueprintFunctionLibrary.EntityTimeDilation =
    void 0, exports.default = CharacterBlueprintFunctionLibrary;
//# sourceMappingURL=CharacterBlueprintFunctionLibrary.js.map
