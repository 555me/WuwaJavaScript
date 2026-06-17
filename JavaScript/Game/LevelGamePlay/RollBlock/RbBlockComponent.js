"use strict";
var __decorate = this && this.__decorate || function (t, e, o, i) {
    var s, r = arguments.length,
        h = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, o, i);
    else
        for (var n = t.length - 1; 0 <= n; n--)(s = t[n]) && (h = (r < 3 ? s(h) : 3 < r ? s(e, o, h) : s(e, o)) ||
            h);
    return 3 < r && h && Object.defineProperty(e, o, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RbBlockComponent = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Stack_1 = require("../../../Core/Container/Stack"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    SceneItemJigsawBaseComponent_1 = require("../../NewWorld/SceneItem/Jigsaw/SceneItemJigsawBaseComponent"),
    RbBaseComponent_1 = require("./RbBaseComponent"),
    RbIdleState_1 = require("./States/RbIdleState"),
    RbJumpState_1 = require("./States/RbJumpState"),
    RbRollState_1 = require("./States/RbRollState");
let RbBlockComponent = class RbBlockComponent extends RbBaseComponent_1.RbBaseComponent {
    constructor() {
        super(...arguments), this.Hte = void 0, this.EIe = void 0, this.SizeX = 1, this.SizeY = 1, this.SizeZ =
            1, this._Sm = void 0, this.OIm = void 0, this.Xtn = void 0, this.GIm = void 0, this.l_l = !1, this
            .AvailableInputDirs = [], this.Rne = -1, this.IsVisionBlock = !1, this.mRm = new Stack_1.Stack
    }
    OnStart() {
        if (this.Hte = this.Entity.GetComponent(218), void 0 === this.Hte) return Log_1.Log.CheckError() &&
            Log_1.Log.Error("RollBlock", 31, "[RbBlockComponent] OnStart ActorComp is undefined"), !1;
        if (this.EIe = this.Entity.GetComponent(0), void 0 === this.EIe) return !1;
        this.dSm();
        var t = this.EIe.RbBlockInfo;
        if (void 0 === t) return !1;
        this.SizeX = t.rtm, this.SizeY = t.otm, this.SizeZ = t.ntm, this.IsVisionBlock = void 0 !== t.VIm, this
            .IsVisionBlock || void 0 === t.NIm || (this.IsMainController = t.NIm.htm), void 0 !== this.IncId ? (
                this.ChangeMoveState(t.Y4n, !0), 0 < this.mRm.Size && this._Sm?.IsFinished() && this
                .ChangeMoveState(this.mRm.Pop(), !0)) : this.I3f(t.Y4n);
        t = this.Entity.GetComponent(218), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31,
            "[RbBlockComponent] OnStart", ["SizeX", this.SizeX], ["SizeY", this.SizeY], ["location", t
                ?.ActorLocation
            ]), t = this.EIe?.RbBlockInfo?.gff;
        if (t)
            for (const e of t) this.OccupiedCellIndex.push(new SceneItemJigsawBaseComponent_1.JigsawIndex(e.iPs,
                e.rPs));
        return !0
    }
    RegisterToGameplay(t) {
        super.RegisterToGameplay(t), this.IsVisionBlock && ControllerHolder_1.ControllerHolder
            .RollBlockController.RegisterVisionRollBlockToGameplay(this.IncId), ControllerHolder_1
            .ControllerHolder.RollBlockController.RegisterRollBlockToGameplay(this, this.IncId), 0 < this.mRm
            .Size && void 0 !== this.IncId && this._Sm?.IsFinished() && this.ChangeMoveState(this.mRm.Pop(), !0)
    }
    OnTick(t) {
        return this.l_l ? !(this.l_l = !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31,
                "[OnTick] CurMoveState", ["State", this._Sm?.StateName], ["IsFinished", this._Sm
                    ?.IsFinished()
                ], ["CacheStateInfo.Size", this.mRm.Size]), (void 0 === this._Sm || this._Sm
        ?.IsFinished()) && 0 < this.mRm.Size && (Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31,
                "[OnTick] CurMoveState is finished, pop state", ["CacheStateInfo.Size", this.mRm.Size],
                ["State", this.mRm.Peek()]), this.ChangeMoveState(this.mRm.Pop(), !0)), this._Sm
            ?.NeedUpdate && this._Sm?.Update(t), this._Sm?.NeedUpdate || 0 !== this.mRm.Size || -1 !== this
            .Rne || (this.Rne = this.Disable("[RollBlock] CurMoveState no need update")), !0)
    }
    OnEnd() {
        return this.IsVisionBlock && ControllerHolder_1.ControllerHolder.RollBlockController
            .UnRegisterVisionRollBlockToGameplay(this.IncId), !0
    }
    dSm() {
        this.Xtn = new RbIdleState_1.RbIdleState(this), this.OIm = new RbRollState_1.RbRollState(this), this
            .GIm = new RbJumpState_1.RbJumpState(this)
    }
    CalculateRotationCenter(t, e) {
        var o = this.Hte.ActorTransform,
            i = Vector_1.Vector.Create(),
            s = Vector_1.Vector.Create(),
            r = (s.FromUeVector(o.GetLocation()), Vector_1.Vector.Create(o.GetRotation()
                .GetAxisZ())),
            h = Vector_1.Vector.Create(o.GetRotation()
                .GetAxisX()),
            o = Vector_1.Vector.Create(o.GetRotation()
                .GetAxisY()),
            n = .9 < Math.abs(Vector_1.Vector.DotProduct(r, Vector_1.Vector.UpVectorProxy)),
            a = Vector_1.Vector.DotProduct(h, e),
            l = Vector_1.Vector.DotProduct(o, e),
            c = Vector_1.Vector.DotProduct(r, e),
            _ = .9 < Math.abs(a),
            d = .9 < Math.abs(c);
        return n ? (s.SubtractionEqual(Vector_1.Vector.Create(0, 0, t * this.SizeZ)), n = _ ? Math.sign(a) :
            Math.sign(l), s.AdditionEqual((_ ? h : o)
                .MultiplyEqual(t * (_ ? this.SizeX : this.SizeY) * n))) : (a = .9 < Math.abs(Vector_1.Vector
            .DotProduct(h, this.OriginRight)), s.SubtractionEqual(Vector_1.Vector.Create(0, 0, t * (a ?
            this.SizeX : this.SizeY))), d ? (l = Math.sign(c), s.AdditionEqual(r.MultiplyEqual(t * this
            .SizeZ * l))) : (Vector_1.Vector.CrossProduct(r, e, i), s.AdditionEqual(e.MultiplyEqual(t *
            (a ? this.SizeY : this.SizeX))))), s
    }
    UpdateAvailableMovement() {}
    PbDirToVector(t) {
        if (void 0 !== this.Hte) {
            var e = Vector_1.Vector.Create();
            switch (t) {
                case Protocol_1.Aki.Protocol.KIm.Proto_RbForward:
                    e.DeepCopy(this.OriginForward);
                    break;
                case Protocol_1.Aki.Protocol.KIm.Proto_RbBackward:
                    e.DeepCopy(this.OriginForward), e.MultiplyEqual(-1);
                    break;
                case Protocol_1.Aki.Protocol.KIm.Proto_RbLeft:
                    e.DeepCopy(this.OriginRight), e.MultiplyEqual(-1);
                    break;
                case Protocol_1.Aki.Protocol.KIm.Proto_RbRight:
                    e.DeepCopy(this.OriginRight);
                    break;
                default:
                    return void(Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
                        "[PbDirToVector] 未知的方向", ["Dir", t]))
            }
            return e
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[PbDirToVector] ActorComp is undefined")
    }
    ChangeMoveState(t, e = !1) {
        void 0 === this.OIm || void 0 === this.Xtn ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31,
                "[ChangeMoveState] MoveStates are undefined"), this.Entity.IsStart || this.I3f(t)) : e ||
            ControllerHolder_1.ControllerHolder.RollBlockController.IsCurrentIncId(this.IncId) || this._Sm
            ?.IsFinished() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[ChangeMoveState]", [
                    "State", t
                ]), void 0 !== t.NSm ? this.mSm(this.Xtn, t.NSm) : void 0 !== t.FSm ? void 0 !== t.FSm.SL_
                ?.XDs ? this.mSm(this.OIm, t.FSm.SL_.XDs) : void 0 !== t.FSm.SL_?.jIm && this.mSm(this.GIm, t
                    .FSm.SL_.jIm) : Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
                    "[ChangeMoveState] 未知的状态", ["State", t])) : (this.I3f(t), Log_1.Log.CheckInfo() && Log_1.Log
                .Info("RollBlock", 31, "[ChangeMoveState] 当前IncId不是当前IncId，不改变状态, 缓存起来", ["IncId", this.IncId],
                    ["Active", this.Active], ["CacheStateInfo.Size", this.mRm.Size]), -1 !== this.Rne && (this
                    .Enable(this.Rne, "[RollBlock] CurMoveState need update"), this.Rne = -1))
    }
    mSm(t, e) {
        void 0 !== t && this._Sm !== t && (this._Sm?.Exit(), this._Sm = t, this._Sm?.Enter(e), this._Sm
            ?.NeedUpdate && -1 !== this.Rne ? (this.Enable(this.Rne,
                "[RollBlock] CurMoveState need update"), this.Rne = -1, this.l_l = !0) : this._Sm
            ?.NeedUpdate || -1 !== this.Rne || 0 !== this.mRm.Size || (this.Rne = this.Disable(
                "[RollBlock] CurMoveState no need update")))
    }
    I3f(t) {
        void 0 !== this.IncId && ControllerHolder_1.ControllerHolder.RollBlockController.IsCurrentIncId(this
            .IncId) || (void 0 !== t.NSm && this.mRm.Clear(), Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "RollBlock", 31, "[CacheNewMoveState] RemoveCacheStateInfo")), this.mRm.Push(t)
    }
    get Transform() {
        return this.Hte.ActorTransform
    }
    get CreatureDataId() {
        return this.EIe.GetCreatureDataId()
    }
    SetActorTransform(t) {
        var e = this.Hte;
        void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
            "[SetActorLocationAndRotation] ActorComp is undefined") : e.SetActorTransform(t,
            "RollBlockController")
    }
    GetActor() {
        return this.Hte?.Owner
    }
    get CurState() {
        return this._Sm?.StateName ?? 1
    }
    IsMoving() {
        return !this.IsVisionBlock && 1 !== this.CurState
    }
    SetActorLocationAndRotation(t, e) {
        var o = this.Hte;
        void 0 === o ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
            "[SetActorLocation] ActorComp is undefined") : o.SetActorLocationAndRotation(t.ToUeVector(), e
            .ToUeRotator(), "RollBlockController")
    }
};
RbBlockComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(340)], RbBlockComponent), exports
    .RbBlockComponent = RbBlockComponent;
//# sourceMappingURL=RbBlockComponent.js.map
