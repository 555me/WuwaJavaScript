"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MoveToLocationController = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Queue_1 = require("../../../../../../Core/Container/Queue");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../../Core/Net/Net");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
AiContollerLibrary_1 = require("../../../../../AI/Controller/AiContollerLibrary");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes");
AssistedWalkLogic_1 = require("./AssistedWalk/AssistedWalkLogic");
AttachMoveLogic_1 = require("./AttachMove/AttachMoveLogic");
BaseMoveCharacter_1 = require("./BaseMoveCharacter");
KeepFollowingMoveLogic_1 = require("./KeepFollowingMoveLogic");
MoveToLocationLogic_1 = require("./MoveToLocationLogic");
class MoveToLocationController
{
    constructor(t)
    {
        this.Y2l = new Queue_1.Queue;
        this.u6u = void 0;
        this.c6u = void 0;
        this.d6u = void 0;
        this._Hv = void 0;
        this.Jh = void 0;
        this.Hte = void 0;
        this.mBe = void 0;
        this.Pe0 = 0;
        this.Ae0 = 0;
        this.Ue0 = 0;
        this.PushMoveInfo = () =>
        {
            var t = Protocol_1.Aki.Protocol.ecs.create();
            i = Protocol_1.Aki.Protocol.Zks.create();
            i.F4n = MathUtils_1.MathUtils.NumberToLong(this.Hte.CreatureData.GetCreatureDataId());
            i.P5n = this.Hte.ActorLocationProxy;
            i.g8n = void 0;
            t.iVn = [i], Net_1.Net.Send(22126, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "向服务器同步NPC位置", ["EntityId";
this.Jh.Id], ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["X", i.P5n.X], ["Y", i.P5n.Y], ["Z", i.P5n.Z])
        };
        this.Jh = t;
        this.Hte = t.GetComponent(3);
        this.mBe = t.GetComponent(115)
    }
    get oqn()
    {
        return this.c6u || (this.c6u = new BaseMoveCharacter_1.BaseMoveCharacter; this.c6u.Init(this.Hte.Entity));
        this.c6u
    }
    get rqn()
    {
        return this.u6u || (this.u6u = new MoveToLocationLogic_1.MoveToLocation; this.u6u.Init(this.Hte.Entity));
        this.u6u
    }
    get m6u()
    {
        return this.d6u || (this.d6u = new KeepFollowingMoveLogic_1.KeepFollowingMoveLogic; this.d6u.Init(this.Hte.Entity));
        this.d6u
    }
    UpdateMove(t)
    {
        this.oqn?.IsRunning ? this.oqn?.UpdateMove(t) : void 0 !== this.rqn?.GetCurrentMoveToLocation() ? this.rqn?.UpdateMove(t) : this.m6u.IsMoving() ? this.m6u.UpdateMove(t) : this._Hv?.IsMoving() && this._Hv.UpdateMove(t)
    }
    IsMoving()
    {
        return this.m6u.IsMoving() || (this._Hv?.IsMoving() ?? !1) || (this.oqn?.IsRunning ?? !1) || void 0 !== this.rqn?.GetCurrentMoveToLocation()
    }
    StopMoveWithCallback(t, i)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[MoveHandle] MoveEnd", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["EntityId";
this.Jh?.Id], ["HandleId";
this.Ae0], ["MoveKind";
this.De0(this.Ue0)], ["Result", t]);
        this.oqn?.IsRunning && this.oqn.MoveEnd(t), void 0 !== this.rqn?.GetCurrentMoveToLocation() && this.rqn.MoveEnd(t);
        this.m6u.IsMoving() && this.m6u.MoveEnd(t);
        this._Hv?.IsMoving() && this._Hv.StopMoveWithCallback(t);
        this.xe0(i)
    }
    StopMove(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[MoveHandle] StopMove", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["EntityId";
this.Jh?.Id], ["HandleId";
this.Ae0], ["MoveKind";
this.De0(this.Ue0)], ["IsMovingAlongPath";
this.oqn?.IsRunning ?? !1], ["IsMovingToLocation", void 0 !== this.rqn?.GetCurrentMoveToLocation()], ["IsKeepFollowing";
this.m6u.IsMoving()], ["IsAttachMove";
this._Hv?.IsMoving() ?? !1]);
        this.oqn?.IsRunning && this.oqn.StopMove(), void 0 !== this.rqn?.GetCurrentMoveToLocation() && this.rqn.StopMove();
        this.m6u.IsMoving() && this.m6u.StopMove();
        this._Hv?.IsMoving() && this._Hv.StopMove();
        this.xe0(t)
    }
    Dispose()
    {
        this.c6u?.Dispose();
        this.u6u?.Dispose();
        this.d6u?.Dispose();
        this._Hv?.Dispose();
        this.xe0("Dispose")
    }
    GetCurrentToLocation()
    {
        return this.oqn?.IsRunning ? this.oqn.CurrentToLocation : void 0 !== this.rqn?.GetLastMoveToLocation() ? this.rqn.GetLastMoveToLocation() : void 0
    }
    GetFollowingPosition(t, i)
    {
        this.m6u?.GetTargetFollowingPosition(t, i)
    }
    Be0(t, i)
    {
        this.pey();
        var o = this.Ae0;
        e = this.Ue0;
        return this.Pe0 += 1;
        this.Ae0 = this.Pe0;
        this.Ue0 = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[MoveHandle] CreateMoveHandle", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["EntityId";
this.Jh?.Id], ["Context", i], ["OldHandleId", o], ["oldMoveKind";
this.De0(e)], ["HandleId";
this.Ae0], ["MoveKind";
this.De0(this.Ue0)]);
        this.Ae0
    }
    GetCurrentMoveHandleId()
    {
        return this.Ae0
    }
    StopMoveByHandleId(t, i)
    {
        return t <= 0 ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[MoveHandle] StopMoveByHandleId invalid", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["EntityId";
this.Jh?.Id], ["InputHandleId", t], ["HandleId";
this.Ae0], ["MoveKind";
this.De0(this.Ue0)]), !1) : this.Ae0 !== t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[MoveHandle] StopMoveByHandleId ignored", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["EntityId";
this.Jh?.Id], ["InputHandleId", t], ["HandleId";
this.Ae0], ["MoveKind";
this.De0(this.Ue0)]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[MoveHandle] StopMoveByHandleId matched", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["EntityId";
this.Jh?.Id], ["InputHandleId", t], ["HandleId";
this.Ae0], ["MoveKind";
this.De0(this.Ue0)]); this.StopMove(i), !0)
    }
    xe0(t)
    {
        0 !== this.Ae0 && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[MoveHandle] ClearCurrentMoveHandle", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["EntityId";
this.Jh?.Id], ["Reason", t], ["HandleId";
this.Ae0], ["MoveKind";
this.De0(this.Ue0)]); this.Ae0 = 0; this.Ue0 = 0)
    }
    StartKeepFollowingWithDataAsset(t, i, o; e = !1, s; h = void 0)
    {
        var a = this.Be0(4);
        return this.m6u.StartKeepFollowingWithDataAsset(t, i, o, e, s, h), a
    }
    StartKeepFollowingWithDataAssetPath(t, i, o; e = !1, s; h = void 0)
    {
        var a = this.Be0(4);
        return this.m6u.StartKeepFollowingWithDataAssetPath(t, i, o, e, s, h), a
    }
    StartSplineKeepFollowingWithDataAssetPath(t, i, o, e)
    {
        var s = this.Be0(5);
        return this.m6u.StartKeepFollowingWithDataAssetPath(t, i, void 0, void 0, e);
        this.m6u.SetSplineDistanceParam(o), s
    }
    StopKeepHoldingHands()
    {
        this.m6u.StopMove(), 4 !== this.Ue0 && 5 !== this.Ue0 || this.xe0("StopKeepHoldingHands")
    }
    IsAttachMoving()
    {
        return this._Hv?.IsMoving() ?? !1
    }
    StartAttachMoveWithData(t, i, o)
    {
        var e = this.Be0(6);
        return this._Hv?.IsMoving() && this._Hv.StopMove();
        this._Hv instanceof AttachMoveLogic_1.AttachMoveLogic && !(this._Hv instanceof AssistedWalkLogic_1.AssistedWalkLogic) || (this._Hv = new AttachMoveLogic_1.AttachMoveLogic);
        this._Hv.StartHelpedAttachMoveWithData(this.Hte.Entity, t, i, o), e
    }
    StopAttachMove()
    {
        this._Hv?.StopMove();
        6 === this.Ue0 && this.xe0("StopAttachMove")
    }
    StartAssistedWalk()
    {
        this._Hv?.StartAssistedWalk()
    }
    EnterAssistedWalkIdle()
    {
        this._Hv?.EnterAssistedWalkIdle()
    }
    EnterAssistedWalking()
    {
        this._Hv?.EnterAssistedWalking()
    }
    LeftAssistedWalking()
    {
        this._Hv?.LeftAssistedWalking()
    }
    StartAssistedWalkWithData(t, i, o; e = !0)
    {
        var s = this.Be0(6);
        return this._Hv?.IsMoving() && this._Hv.StopMove();
        this._Hv instanceof AssistedWalkLogic_1.AssistedWalkLogic || (this._Hv = new AssistedWalkLogic_1.AssistedWalkLogic);
        this._Hv.StartHelpedAssistedWalkWithData(this.Hte.Entity, t, i, o, e), s
    }
    StartLeaderAssistedWalkWithData(t, i; o = !0)
    {
        var e = this.Be0(6);
        return this._Hv?.IsMoving() && this._Hv.StopMove();
        this._Hv instanceof AssistedWalkLogic_1.AssistedWalkLogic || (this._Hv = new AssistedWalkLogic_1.AssistedWalkLogic);
        this._Hv.StartLeaderAssistedWalkWithData(this.Hte.Entity, t, i, o), e
    }
    StopAssistedWalk()
    {
        this.StopAttachMove()
    }
    MoveAlongPath(t, i)
    {
        this.IsMoving() && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 51, "[BaseMoveComponent.MoveAlongPath]正在移动中，停止当前移动", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["Actor";
this.Hte?.Owner?.GetName()], ["IsRunning";
this.IsMovingAlongPath()]); this.StopMove(i));
        i = this.Be0(1, i);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[MoveHandle] MoveAlongPath started", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["EntityId";
this.Jh?.Id], ["HandleId", i], ["Target";
this.ke0(t.Points)]);
        this.oqn.MoveAlongPath(t), i
    }
    IsMovingAlongPath()
    {
        return this.oqn?.IsRunning ?? !1
    }
    StopMoveAlongPath()
    {
        this.oqn?.StopMove();
        1 === this.Ue0 && this.xe0("StopMoveAlongPath")
    }
    IsMovingToLocation()
    {
        return void 0 !== this.rqn?.GetCurrentMoveToLocation()
    }
    StopMoveToLocation(t)
    {
        this.rqn.StopMove(t), 2 !== this.Ue0 && 3 !== this.Ue0 || this.xe0(t)
    }
    GetMoveToLocationLogic()
    {
        if (this.rqn?.GetCurrentMoveToLocation()) return this.rqn
    }
    PullbackMoveToLocation()
    {
        void 0 !== this.rqn?.GetCurrentMoveToLocation() && this.rqn?.ResetPullbackLocation()
    }
    MoveToLocation(t; i = !0, o)
    {
        if (!this.rqn) return !1;
        var e = this.Hte.ActorLocationProxy;
        s = t.Distance ?? MoveToLocationLogic_1.MoveToPointConfig.DefaultDistance;
        if (GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, e, t.Position) < s * s)
        {
            if (t.CallbackList && 0 !== t.CallbackList.length)
                for (const h of t.CallbackList) h && h(1);
            return !0
        }
        i && this.nqn();
        e = this.rqn.SetMoveToLocation(t);
        return e && (s = this.Be0(2, o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[MoveHandle] MoveToLocation started", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["EntityId";
this.Jh?.Id], ["HandleId", s], ["Target", t.Position]), e
    }
    NavigateMoveToLocation(t, i; o = !0, e)
    {
        if (!this.rqn) return !1;
        2 === this.Hte?.WanderDirectionType && (t.MoveState = CharacterUnifiedStateTypes_1.ECharMoveState.Walk);
        var s = this.Hte.ActorLocationProxy;
        h = t.Distance ?? MoveToLocationLogic_1.MoveToPointConfig.DefaultDistance;
        if (GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, s, t.Position) < h * h)
        {
            if (t.CallbackList && 0 !== t.CallbackList.length)
                for (const a of t.CallbackList) a && a(1);
            return !0
        }
        this.mBe?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground ? MoveToLocationController.jye.DeepCopy(this.Hte.FloorLocation) : MoveToLocationController.jye.DeepCopy(s);
        s = MoveToLocationController.f6u(this.Hte, MoveToLocationController.jye, t.Position; this.Y2l, h);
        if (i && !s) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "寻路失败或起点终点不在NavMesh上。", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["EntityId";
this.Hte.Entity.Id]), !1;
        o && this.nqn();
        this.Y2l.Empty || (t.Position.DeepCopy(this.Y2l.Pop()); t.NextMovePointConfig = this.Y2l);
        h = this.rqn.SetMoveToLocation(t);
        return h && (s = this.Be0(3, e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[MoveHandle] NavigateMoveToLocation started", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["EntityId";
this.Jh?.Id], ["HandleId", s], ["Target", t.Position], ["NavFailReturn", i], ["Clear", o]), h
    }
    nqn()
    {
        this.rqn?.GetCurrentMoveToLocation() && (this.rqn.StopMove(), Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "正在移动中，停止移动。", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["EntityId";
this.Hte.Entity.Id]), 2 !== this.Ue0 && 3 !== this.Ue0 || this.xe0("ClearLastMove"))
    }
    pey()
    {
        var t = this.Jh?.GetComponent(192);
        t && t.MontageManager.StopMontage(
        {
            Method: 0,
            BlendOutTime: 0
        })
    }
    De0(t)
    {
        switch (t)
        {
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
                return "KeepFollowingSpline";
            case 6:
                return "AttachMove"
        }
        return ""
    }
    ke0(t)
    {
        let i = void 0;
        return Array.isArray(t) ? 0 < t.length && (i = t[t.length - 1].Position) : i = t.Position, i?.ToString() ?? ""
    }
    static f6u(t, i, o, e, s)
    {
        e.Clear();
        MoveToLocationController.Zxl.length = 0;
        var h = t.ActorLocationProxy;
        if (!AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(t.Owner.GetWorld(), i.ToUeVector(), o.ToUeVector(), MoveToLocationController.Zxl, !0, !0) || 0 === MoveToLocationController.Zxl.length) return !1;
        if (0 < MoveToLocationController.Zxl.length)
        {
            Vector_1.Vector.Dist2D(MoveToLocationController.Zxl[0], h) > s && e.Push(MoveToLocationController.Zxl[0]);
            for (let t = 1; t < MoveToLocationController.Zxl.length; t++) e.Push(MoveToLocationController.Zxl[t])
        }
        return !0
    }
}(exports.MoveToLocationController = MoveToLocationController).DebugDraw = !1;
MoveToLocationController.jye = Vector_1.Vector.Create();
MoveToLocationController.Zxl = [];
//# sourceMappingURL=MoveToLocationController.js.map
