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
    constructor(o) {
        this.Y2l = new Queue_1.Queue, this.u6u = void 0, this.c6u = void 0, this.d6u = void 0, this.Jh = void 0, this.Hte = void 0, this.mBe = void 0, this.PushMoveInfo = () => {
            var o = Protocol_1.Aki.Protocol.ecs.create(),
                t = Protocol_1.Aki.Protocol.Zks.create();
            t.F4n = MathUtils_1.MathUtils.NumberToLong(this.Hte.CreatureData.GetCreatureDataId()), t.P5n = this.Hte.ActorLocationProxy, t.g8n = void 0, o.iVn = [t], Net_1.Net.Send(25287, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "向服务器同步NPC位置", ["EntityId", this.Jh.Id], ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], ["X", t.P5n.X], ["Y", t.P5n.Y], ["Z", t.P5n.Z])
        }, this.Jh = o, this.Hte = o.GetComponent(3), this.mBe = o.GetComponent(113)
    }
    get oqn() {
        return this.c6u || (this.c6u = new BaseMoveCharacter_1.BaseMoveCharacter, this.c6u.Init(this.Hte.Entity)), this.c6u
    }
    get rqn() {
        return this.u6u || (this.u6u = new MoveToLocationLogic_1.MoveToLocation, this.u6u.Init(this.Hte.Entity)), this.u6u
    }
    get m6u() {
        return this.d6u || (this.d6u = new KeepFollowingMoveLogic_1.KeepFollowingMoveLogic, this.d6u.Init(this.Hte.Entity)), this.d6u
    }
    UpdateMove(o) {
        this.oqn?.IsRunning ? this.oqn?.UpdateMove(o) : void 0 !== this.rqn?.GetCurrentMoveToLocation() ? this.rqn?.UpdateMove(o) : this.m6u.IsMoving() && this.m6u.UpdateMove(o)
    }
    IsMoving() {
        return this.m6u.IsMoving() || (this.oqn?.IsRunning ?? !1) || void 0 !== this.rqn?.GetCurrentMoveToLocation()
    }
    MoveEnd(o) {
        this.oqn?.IsRunning && this.oqn.MoveEnd(o), void 0 !== this.rqn?.GetCurrentMoveToLocation() && this.rqn.MoveEnd(o), this.m6u.IsMoving() && this.m6u.MoveEnd(o)
    }
    StopMove() {
        this.oqn?.IsRunning && this.oqn.StopMove(), void 0 !== this.rqn?.GetCurrentMoveToLocation() && this.rqn.StopMove(), this.m6u.IsMoving() && this.m6u.StopMove()
    }
    Dispose() {
        this.oqn?.Dispose(), this.rqn?.Dispose(), this.m6u?.Dispose()
    }
    GetCurrentToLocation() {
        return this.oqn?.IsRunning ? this.oqn.CurrentToLocation : void 0 !== this.rqn?.GetLastMoveToLocation() ? this.rqn.GetLastMoveToLocation() : void 0
    }
    GetFollowingPosition(o, t) {
        this.m6u?.GetTargetFollowingPosition(o, t)
    }
    StartKeepFollowingWithDataAsset(o, t, i, e = !1, r, s = void 0) {
        this.m6u.StartKeepFollowingWithDataAsset(o, t, i, e, r, s)
    }
    StartKeepFollowingWithDataAssetPath(o, t, i, e = !1, r, s = void 0) {
        this.m6u.StartKeepFollowingWithDataAssetPath(o, t, i, e, r, s)
    }
    StartSplineKeepFollowingWithDataAssetPath(o, t, i, e) {
        this.m6u.StartKeepFollowingWithDataAssetPath(o, t, void 0, void 0, e), this.m6u.SetSplineDistanceParam(i)
    }
    StopKeepHoldingHands() {
        this.m6u.StopMove()
    }
    MoveAlongPath(o) {
        this.oqn.MoveAlongPath(o)
    }
    IsMovingAlongPath() {
        return this.oqn?.IsRunning ?? !1
    }
    StopMoveAlongPath() {
        this.oqn?.StopMove()
    }
    IsMovingToLocation() {
        return void 0 !== this.rqn?.GetCurrentMoveToLocation()
    }
    StopMoveToLocation() {
        this.rqn.StopMove()
    }
    GetMoveToLocationLogic() {
        if (this.rqn?.GetCurrentMoveToLocation()) return this.rqn
    }
    MoveToLocation(o, t = !0) {
        if (!this.rqn) return !1;
        var i = this.Hte.ActorLocationProxy,
            e = o.Distance ?? MoveToLocationLogic_1.MoveToPointConfig.DefaultDistance;
        if (GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, i, o.Position) < e * e) {
            if (o.CallbackList && 0 !== o.CallbackList.length)
                for (const r of o.CallbackList) r && r(1);
            return !0
        }
        return t && this.nqn(), this.rqn.SetMoveToLocation(o)
    }
    NavigateMoveToLocation(o, t, i = !0) {
        if (!this.rqn) return !1;
        2 === this.Hte?.WanderDirectionType && (o.MoveState = CharacterUnifiedStateTypes_1.ECharMoveState.Walk);
        var e = this.Hte.ActorLocationProxy,
            r = o.Distance ?? MoveToLocationLogic_1.MoveToPointConfig.DefaultDistance;
        if (GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, e, o.Position) < r * r) {
            if (o.CallbackList && 0 !== o.CallbackList.length)
                for (const s of o.CallbackList) s && s(1);
            return !0
        }
        this.mBe?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground ? MoveToLocationController.jye.DeepCopy(this.Hte.FloorLocation) : MoveToLocationController.jye.DeepCopy(e);
        e = MoveToLocationController.f6u(this.Hte, MoveToLocationController.jye, o.Position, this.Y2l, r);
        return t && !e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "寻路失败或起点终点不在NavMesh上。", ["PbDataId", this.Hte.CreatureData.GetPbDataId()], ["EntityId", this.Hte.Entity.Id]), !1) : (i && this.nqn(), this.Y2l.Empty || (o.Position.DeepCopy(this.Y2l.Pop()), o.NextMovePointConfig = this.Y2l), this.rqn.SetMoveToLocation(o))
    }
    nqn() {
        void 0 !== this.rqn?.GetCurrentMoveToLocation() && (this.rqn.StopMove(), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("AI", 42, "正在移动中，停止移动。", ["PbDataId", this.Hte.CreatureData.GetPbDataId()], ["EntityId", this.Hte.Entity.Id])
    }
    static f6u(o, t, i, e, r) {
        e.Clear(), MoveToLocationController.Zxl.length = 0;
        var s = o.ActorLocationProxy;
        if (!AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(o.Owner.GetWorld(), t.ToUeVector(), i.ToUeVector(), MoveToLocationController.Zxl, !0, !0) || 0 === MoveToLocationController.Zxl.length) return !1;
        if (0 < MoveToLocationController.Zxl.length) {
            Vector_1.Vector.Dist2D(MoveToLocationController.Zxl[0], s) > r && e.Push(MoveToLocationController.Zxl[0]);
            for (let o = 1; o < MoveToLocationController.Zxl.length; o++) e.Push(MoveToLocationController.Zxl[o])
        }
        return !0
    }
}(exports.MoveToLocationController = MoveToLocationController).DebugDraw = !1, MoveToLocationController.jye = Vector_1.Vector.Create(), MoveToLocationController.Zxl = [];
//# sourceMappingURL=MoveToLocationController.js.map