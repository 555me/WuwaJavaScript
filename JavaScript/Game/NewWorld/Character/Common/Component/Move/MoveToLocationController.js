"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoveToLocationController = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    Queue_1 = require("../../../../../../Core/Container/Queue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    AiContollerLibrary_1 = require("../../../../../AI/Controller/AiContollerLibrary"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils"),
    CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes"),
    BaseMoveCharacter_1 = require("./BaseMoveCharacter"),
    KeepFollowingMoveLogic_1 = require("./KeepFollowingMoveLogic"),
    MoveToLocationLogic_1 = require("./MoveToLocationLogic");
class MoveToLocationController {
    constructor(t) {
        this.Y2l = new Queue_1.Queue, this.u6u = void 0, this.c6u = void 0, this.d6u = void 0, this.Jh = void 0,
            this.Hte = void 0, this.mBe = void 0, this.Re0 = 0, this.Le0 = 0, this.we0 = 0, this.PushMoveInfo =
        () => {
                var t = Protocol_1.Aki.Protocol.ecs.create(),
                    o = Protocol_1.Aki.Protocol.Zks.create();
                o.F4n = MathUtils_1.MathUtils.NumberToLong(this.Hte.CreatureData.GetCreatureDataId()), o.P5n = this
                    .Hte.ActorLocationProxy, o.g8n = void 0, t.iVn = [o], Net_1.Net.Send(27928, t), Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("AI", 42, "向服务器同步NPC位置", ["EntityId", this.Jh.Id], ["PbDataId",
                        this.Hte?.CreatureData.GetPbDataId()
                    ], ["X", o.P5n.X], ["Y", o.P5n.Y], ["Z", o.P5n.Z])
            }, this.Jh = t, this.Hte = t.GetComponent(3), this.mBe = t.GetComponent(114)
    }
    get oqn() {
        return this.c6u || (this.c6u = new BaseMoveCharacter_1.BaseMoveCharacter, this.c6u.Init(this.Hte.Entity)),
            this.c6u
    }
    get rqn() {
        return this.u6u || (this.u6u = new MoveToLocationLogic_1.MoveToLocation, this.u6u.Init(this.Hte.Entity)),
            this.u6u
    }
    get m6u() {
        return this.d6u || (this.d6u = new KeepFollowingMoveLogic_1.KeepFollowingMoveLogic, this.d6u.Init(this.Hte
            .Entity)), this.d6u
    }
    UpdateMove(t) {
        this.oqn?.IsRunning ? this.oqn?.UpdateMove(t) : void 0 !== this.rqn?.GetCurrentMoveToLocation() ? this.rqn
            ?.UpdateMove(t) : this.m6u.IsMoving() && this.m6u.UpdateMove(t)
    }
    IsMoving() {
        return this.m6u.IsMoving() || (this.oqn?.IsRunning ?? !1) || void 0 !== this.rqn?.GetCurrentMoveToLocation()
    }
    StopMoveWithCallback(t, o) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[MoveHandle] MoveEnd", ["PbDataId", this.Hte
                ?.CreatureData.GetPbDataId()
            ], ["EntityId", this.Jh?.Id], ["HandleId", this.Le0], ["MoveKind", this.be0(this.we0)], ["Result",
                t]), this.oqn?.IsRunning && this.oqn.MoveEnd(t), void 0 !== this.rqn?.GetCurrentMoveToLocation() &&
            this.rqn.MoveEnd(t), this.m6u.IsMoving() && this.m6u.MoveEnd(t), this.Pe0(o)
    }
    StopMove(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[MoveHandle] StopMove", ["PbDataId", this.Hte
                ?.CreatureData.GetPbDataId()
            ], ["EntityId", this.Jh?.Id], ["HandleId", this.Le0], ["MoveKind", this.be0(this.we0)], [
                "IsMovingAlongPath", this.oqn?.IsRunning ?? !1
            ], ["IsMovingToLocation", void 0 !== this.rqn?.GetCurrentMoveToLocation()], ["IsKeepFollowing", this
                .m6u.IsMoving()
            ]), this.oqn?.IsRunning && this.oqn.StopMove(), void 0 !== this.rqn?.GetCurrentMoveToLocation() && this
            .rqn.StopMove(), this.m6u.IsMoving() && this.m6u.StopMove(), this.Pe0(t)
    }
    Dispose() {
        this.oqn?.Dispose(), this.rqn?.Dispose(), this.m6u?.Dispose(), this.Pe0("Dispose")
    }
    GetCurrentToLocation() {
        return this.oqn?.IsRunning ? this.oqn.CurrentToLocation : void 0 !== this.rqn?.GetLastMoveToLocation() ?
            this.rqn.GetLastMoveToLocation() : void 0
    }
    GetFollowingPosition(t, o) {
        this.m6u?.GetTargetFollowingPosition(t, o)
    }
    Ae0(t, o) {
        var i = this.Le0,
            e = this.we0;
        return this.Re0 += 1, this.Le0 = this.Re0, this.we0 = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "Movement", 42, "[MoveHandle] CreateMoveHandle", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()],
            ["EntityId", this.Jh?.Id], ["Context", o], ["OldHandleId", i], ["oldMoveKind", this.be0(e)], [
                "HandleId", this.Le0
            ], ["MoveKind", this.be0(this.we0)]), this.Le0
    }
    GetCurrentMoveHandleId() {
        return this.Le0
    }
    StopMoveByHandleId(t, o) {
        return t <= 0 ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                "[MoveHandle] StopMoveByHandleId invalid", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], [
                    "EntityId", this.Jh?.Id
                ], ["InputHandleId", t], ["HandleId", this.Le0], ["MoveKind", this.be0(this.we0)]), !1) : this
            .Le0 !== t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                "[MoveHandle] StopMoveByHandleId ignored", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], [
                    "EntityId", this.Jh?.Id
                ], ["InputHandleId", t], ["HandleId", this.Le0], ["MoveKind", this.be0(this.we0)]), !1) : (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Movement", 42, "[MoveHandle] StopMoveByHandleId matched", [
                    "PbDataId", this.Hte?.CreatureData.GetPbDataId()
                ], ["EntityId", this.Jh?.Id], ["InputHandleId", t], ["HandleId", this.Le0], ["MoveKind", this
                    .be0(this.we0)
                ]), this.StopMove(o), !0)
    }
    Pe0(t) {
        0 !== this.Le0 && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                "[MoveHandle] ClearCurrentMoveHandle", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], [
                    "EntityId", this.Jh?.Id
                ], ["Reason", t], ["HandleId", this.Le0], ["MoveKind", this.be0(this.we0)]), this.Le0 = 0, this
            .we0 = 0)
    }
    StartKeepFollowingWithDataAsset(t, o, i, e = !1, s, n = void 0) {
        var r = this.Ae0(4);
        return this.m6u.StartKeepFollowingWithDataAsset(t, o, i, e, s, n), r
    }
    StartKeepFollowingWithDataAssetPath(t, o, i, e = !1, s, n = void 0) {
        var r = this.Ae0(4);
        return this.m6u.StartKeepFollowingWithDataAssetPath(t, o, i, e, s, n), r
    }
    StartSplineKeepFollowingWithDataAssetPath(t, o, i, e) {
        var s = this.Ae0(5);
        return this.m6u.StartKeepFollowingWithDataAssetPath(t, o, void 0, void 0, e), this.m6u
            .SetSplineDistanceParam(i), s
    }
    StopKeepHoldingHands() {
        this.m6u.StopMove(), 4 !== this.we0 && 5 !== this.we0 || this.Pe0("StopKeepHoldingHands")
    }
    MoveAlongPath(t, o) {
        this.IsMoving() && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 50,
                "[BaseMoveComponent.MoveAlongPath]正在移动中，停止当前移动", ["PbDataId", this.Hte?.CreatureData
                    .GetPbDataId()
                ], ["Actor", this.Hte?.Owner?.GetName()], ["IsRunning", this.IsMovingAlongPath()]), this
            .StopMove(o));
        o = this.Ae0(1, o);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[MoveHandle] MoveAlongPath started", [
            "PbDataId", this.Hte?.CreatureData.GetPbDataId()
        ], ["EntityId", this.Jh?.Id], ["HandleId", o], ["Target", this.Ue0(t.Points)]), this.oqn.MoveAlongPath(
            t), o
    }
    IsMovingAlongPath() {
        return this.oqn?.IsRunning ?? !1
    }
    StopMoveAlongPath() {
        this.oqn?.StopMove(), 1 === this.we0 && this.Pe0("StopMoveAlongPath")
    }
    IsMovingToLocation() {
        return void 0 !== this.rqn?.GetCurrentMoveToLocation()
    }
    StopMoveToLocation(t) {
        this.rqn.StopMove(t), 2 !== this.we0 && 3 !== this.we0 || this.Pe0(t)
    }
    GetMoveToLocationLogic() {
        if (this.rqn?.GetCurrentMoveToLocation()) return this.rqn
    }
    PullbackMoveToLocation() {
        void 0 !== this.rqn?.GetCurrentMoveToLocation() && this.rqn?.ResetPullbackLocation()
    }
    MoveToLocation(t, o = !0, i) {
        if (!this.rqn) return !1;
        var e = this.Hte.ActorLocationProxy,
            s = t.Distance ?? MoveToLocationLogic_1.MoveToPointConfig.DefaultDistance;
        if (GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, e, t.Position) < s * s) {
            if (t.CallbackList && 0 !== t.CallbackList.length)
                for (const n of t.CallbackList) n && n(1);
            return !0
        }
        o && this.nqn();
        e = this.rqn.SetMoveToLocation(t);
        return e && (s = this.Ae0(2, i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42,
            "[MoveHandle] MoveToLocation started", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], [
                "EntityId", this.Jh?.Id
            ], ["HandleId", s], ["Target", t.Position]), e
    }
    NavigateMoveToLocation(t, o, i = !0, e) {
        if (!this.rqn) return !1;
        2 === this.Hte?.WanderDirectionType && (t.MoveState = CharacterUnifiedStateTypes_1.ECharMoveState.Walk);
        var s = this.Hte.ActorLocationProxy,
            n = t.Distance ?? MoveToLocationLogic_1.MoveToPointConfig.DefaultDistance;
        if (GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, s, t.Position) < n * n) {
            if (t.CallbackList && 0 !== t.CallbackList.length)
                for (const r of t.CallbackList) r && r(1);
            return !0
        }
        this.mBe?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground ?
            MoveToLocationController.jye.DeepCopy(this.Hte.FloorLocation) : MoveToLocationController.jye.DeepCopy(
            s);
        s = MoveToLocationController.f6u(this.Hte, MoveToLocationController.jye, t.Position, this.Y2l, n);
        if (o && !s) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "寻路失败或起点终点不在NavMesh上。", ["PbDataId",
            this.Hte.CreatureData.GetPbDataId()
        ], ["EntityId", this.Hte.Entity.Id]), !1;
        i && this.nqn(), this.Y2l.Empty || (t.Position.DeepCopy(this.Y2l.Pop()), t.NextMovePointConfig = this.Y2l);
        n = this.rqn.SetMoveToLocation(t);
        return n && (s = this.Ae0(3, e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42,
            "[MoveHandle] NavigateMoveToLocation started", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], [
                "EntityId", this.Jh?.Id
            ], ["HandleId", s], ["Target", t.Position], ["NavFailReturn", o], ["Clear", i]), n
    }
    nqn() {
        this.rqn?.GetCurrentMoveToLocation() && (this.rqn.StopMove(), Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI",
            42, "正在移动中，停止移动。", ["PbDataId", this.Hte.CreatureData.GetPbDataId()], ["EntityId", this.Hte
                .Entity.Id
            ]), 2 !== this.we0 && 3 !== this.we0 || this.Pe0("ClearLastMove"))
    }
    be0(t) {
        switch (t) {
            case 0:
                return "无";
            case 1:
                return "MoveAlongPath";
            case 2:
                return "MoveToLocation";
            case 3:
                return "NavigateMoveToLocation";
            case 4:
                return "KeepFollowing";
            case 5:
                return "KeepFollowingSpline"
        }
        return ""
    }
    Ue0(t) {
        let o = void 0;
        return Array.isArray(t) ? 0 < t.length && (o = t[t.length - 1].Position) : o = t.Position, o?.ToString() ??
            ""
    }
    static f6u(t, o, i, e, s) {
        e.Clear(), MoveToLocationController.Zxl.length = 0;
        var n = t.ActorLocationProxy;
        if (!AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(t.Owner.GetWorld(), o.ToUeVector(), i
                .ToUeVector(), MoveToLocationController.Zxl, !0, !0) || 0 === MoveToLocationController.Zxl.length)
            return !1;
        if (0 < MoveToLocationController.Zxl.length) {
            Vector_1.Vector.Dist2D(MoveToLocationController.Zxl[0], n) > s && e.Push(MoveToLocationController.Zxl[
                0]);
            for (let t = 1; t < MoveToLocationController.Zxl.length; t++) e.Push(MoveToLocationController.Zxl[t])
        }
        return !0
    }
}(exports.MoveToLocationController = MoveToLocationController)
.DebugDraw = !1, MoveToLocationController.jye = Vector_1.Vector.Create(), MoveToLocationController.Zxl = [];
//# sourceMappingURL=MoveToLocationController.js.map
