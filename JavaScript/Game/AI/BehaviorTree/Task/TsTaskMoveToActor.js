"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const puerts_1 = require("puerts"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    CharacterUnifiedStateTypes_1 = require(
        "../../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    AiContollerLibrary_1 = require("../../Controller/AiContollerLibrary"),
    TsAiController_1 = require("../../Controller/TsAiController"),
    TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase"),
    NAVIGATION_COMPLETE_DISTANCE = 10,
    DEFAULT_MAX_EXECUTION_TIME = 1e4,
    CURRENT_PLAYER = "_currentPlayer";
class TsTaskMoveToActor extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.MoveState = 0, this.NavigationOn = !1, this.BlackboardKeyActor = "", this
            .EndDistance = 0, this.TurnSpeed = 0, this.FixPeriod = 0, this.WalkOff = !1, this.UseBounds = !1,
            this.EndDistanceAllPoints = !1, this.MaxExecuteTime = DEFAULT_MAX_EXECUTION_TIME, this
            .FixFacingWhenEnableRVO = !1, this.IsInitTsVariables = !1, this.TsMoveState = 0, this
            .TsNavigationOn = !1, this.TsBlackboardKeyActor = "", this.TsEndDistance = 0, this.TsTurnSpeed = 0,
            this.TsFixPeriod = 0, this.TsWalkOff = !1, this.TsUseBounds = !1, this.TsFixFacingWhenEnableRVO = !
            1, this.SelectedTargetLocation = void 0, this.FoundPath = !1, this.NavigationPath = void 0, this
            .CurrentNavigationIndex = 0, this.NextCheckTime = -0, this.CacheVector = void 0, this.CacheVector2 =
            void 0, this.ExecuteTimeStamp = 0
    }
    Constructor() {
        super.Constructor(), this.IsInitTsVariables = !1, this.TsMoveState = 0, this.TsNavigationOn = !1, this
            .TsBlackboardKeyActor = "", this.TsEndDistance = 0, this.TsTurnSpeed = 0, this.TsFixPeriod = 0, this
            .TsWalkOff = !1, this.TsUseBounds = !1, this.TsFixFacingWhenEnableRVO = !1, this
            .SelectedTargetLocation = void 0, this.FoundPath = !1, this.NavigationPath = void 0, this
            .CurrentNavigationIndex = 0, this.NextCheckTime = -0, this.CacheVector = void 0, this.CacheVector2 =
            void 0, this.ExecuteTimeStamp = 0
    }
    InitTsVariables() {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0, this
            .TsMoveState = this.MoveState, this.TsNavigationOn = this.NavigationOn, this
            .TsBlackboardKeyActor = this.BlackboardKeyActor, this.TsEndDistance = this.EndDistance, this
            .TsTurnSpeed = this.TurnSpeed, this.TsFixPeriod = this.FixPeriod, this.TsWalkOff = this.WalkOff,
            this.TsUseBounds = this.UseBounds, this.TsFixFacingWhenEnableRVO = this.FixFacingWhenEnableRVO,
            this.SelectedTargetLocation = Vector_1.Vector.Create(), this.CacheVector = Vector_1.Vector
            .Create(), this.CacheVector2 = Vector_1.Vector.Create())
    }
    ReceiveExecuteAI(i, t) {
        this.InitTsVariables();
        var s = i.AiController;
        if (s) {
            this.ExecuteTimeStamp = Time_1.Time.WorldTime;
            var e = s.CharActorComp;
            this.TsWalkOff || e.Entity.GetComponent(50)
                ?.SetWalkOffLedgeRecord(!1);
            let t = 0;
            t = this.TsBlackboardKeyActor === CURRENT_PLAYER ? Global_1.Global.BaseCharacter
                ?.CharacterActorComponent?.Entity.Id ?? 0 : ControllerHolder_1.ControllerHolder
                .BlackboardController.GetEntityIdByEntity(s.CharAiDesignComp.Entity.Id, this
                    .TsBlackboardKeyActor) ?? 0;
            var h = EntitySystem_1.EntitySystem.Get(t);
            if (t && h?.Valid) {
                this.SelectedTargetLocation.DeepCopy(AiContollerLibrary_1.AiControllerLibrary
                        .GetLocationFromEntity(h)), this.TsUseBounds ? (h = h?.GetComponent(1))
                    ?.Valid && (h = h.Owner) && h?.IsValid() && (r = (0, puerts_1.$ref)(void 0), h
                        .D_GetActorBounds(!0, void 0, r, !0), h = (0, puerts_1.$unref)(r)
                        .Size(), this.TsEndDistance = h) : this.TsEndDistance = this.EndDistance + e
                    .ScaledRadius;
                var r, o = s.CharAiDesignComp?.Entity.GetComponent(189);
                if (o?.Valid && o.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground)
                    switch (this.TsMoveState) {
                        case 1:
                            o.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Walk);
                            break;
                        case 2:
                            o.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Run);
                            break;
                        case 3:
                            o.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Sprint)
                    }
                this.NextCheckTime = Time_1.Time.WorldTime + this.TsFixPeriod, this.CacheVector.DeepCopy(e
                        .ActorLocation), e.Entity.GetComponent(114)
                    ?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && (this
                        .CacheVector.Z -= e.HalfHeight), this.FindNewPath(i, this.CacheVector.ToUeVector())
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 6,
                "TsTaskMoveToEntity没有获取到目标EntityId", ["BehaviorTree", this.TreeAsset.GetName()], [
                    "TargetKey", this.TsBlackboardKeyActor
                ]), this.FoundPath = !1
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 6, "错误的Controller类型", ["Type", i
            .GetClass()
            .GetName()
        ]), this.FinishExecute(!1)
    }
    ReceiveTickAI(i, t, s) {
        if (i instanceof TsAiController_1.default)
            if (Time_1.Time.WorldTime > this.ExecuteTimeStamp + this.MaxExecuteTime) this.Finish(!1);
            else {
                var e = i.AiController,
                    h = e.CharActorComp,
                    r = h.ActorLocationProxy;
                if (Time_1.Time.WorldTime > this.NextCheckTime) {
                    var o = ControllerHolder_1.ControllerHolder.BlackboardController.GetEntityIdByEntity(e
                            .CharAiDesignComp.Entity.Id, this.TsBlackboardKeyActor),
                        a = EntitySystem_1.EntitySystem.Get(o);
                    if (!o || !a?.Valid) return void this.Finish(!1);
                    o = AiContollerLibrary_1.AiControllerLibrary.GetLocationFromEntity(a);
                    this.NextCheckTime = Time_1.Time.WorldTime + this.TsFixPeriod, Vector_1.Vector.Dist(o, this
                        .SelectedTargetLocation) > NAVIGATION_COMPLETE_DISTANCE && (this
                        .SelectedTargetLocation.DeepCopy(o), this.CacheVector.DeepCopy(r), h.Entity
                        .GetComponent(114)
                        ?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && (this
                            .CacheVector.Z -= h.HalfHeight), this.FindNewPath(i, this.CacheVector
                            .ToUeVector()))
                }
                if (this.FoundPath) {
                    this.CacheVector.DeepCopy(this.SelectedTargetLocation), this.CacheVector.Subtraction(r, this
                        .CacheVector2);
                    a = this.CacheVector2.Size();
                    let t = this.SelectedTargetLocation;
                    this.TsNavigationOn && this.NavigationPath && this.CurrentNavigationIndex < this
                        .NavigationPath.length && (this.CacheVector.DeepCopy(this.NavigationPath[this
                            .CurrentNavigationIndex]), t = this.CacheVector), this.CacheVector2.DeepCopy(t);
                    o = this.CacheVector2, i = (o.Subtraction(r, o), o.Z = 0, o.Size());
                    if ((!this.TsNavigationOn || this.CurrentNavigationIndex === this.NavigationPath.length -
                            1 || this.EndDistanceAllPoints) && a < this.TsEndDistance) this.Finish(!0);
                    else {
                        i < NAVIGATION_COMPLETE_DISTANCE + h.ScaledRadius && this.CurrentNavigationIndex++, this
                            .TsFixFacingWhenEnableRVO && h.MoveComp?.CharacterMovement?.bUseRVOAvoidance ? h
                            .Entity.GetComponent(127)
                            ?.EnableFixFacingForVelocityOneFrame(!0, this.TsTurnSpeed) : AiContollerLibrary_1
                            .AiControllerLibrary.TurnToTarget(h, t, this.TsTurnSpeed), o.DivisionEqual(i), h
                            .SetInputDirect(o, !0);
                        var l = e.CharAiDesignComp?.Entity.GetComponent(189);
                        if (l?.Valid) switch (this.TsMoveState) {
                            case 1:
                                l.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Walk);
                                break;
                            case 2:
                                l.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Run);
                                break;
                            case 3:
                                l.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Sprint)
                        }
                    }
                } else this.Finish(!1)
            }
        else this.Finish(!1)
    }
    FindNewPath(t, i) {
        this.TsNavigationOn ? (this.NavigationPath || (this.NavigationPath = new Array), this.FoundPath =
            AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(t, i, this.SelectedTargetLocation
                .ToUeVector(), this.NavigationPath), this.CurrentNavigationIndex = 1) : this.FoundPath = !0
    }
    OnClear() {
        this.AIOwner instanceof TsAiController_1.default && (AiContollerLibrary_1.AiControllerLibrary
            .ClearInput(this.AIOwner), this.TsWalkOff || this.AIOwner.AiController.CharActorComp.Entity
            .GetComponent(50)
            ?.SetWalkOffLedgeRecord(!0))
    }
}
exports.default = TsTaskMoveToActor;
//# sourceMappingURL=TsTaskMoveToActor.js.map
