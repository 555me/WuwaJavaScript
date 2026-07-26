"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AssistedWalkLogic = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
AttachMoveLogic_1 = require("../AttachMove/AttachMoveLogic");
AttachMoveUtils_1 = require("../AttachMove/AttachMoveUtils");
AssistedWalkDefine_1 = require("./AssistedWalkDefine");
MILLISECOND_TO_SECOND = .001;
LEADER_CORRECTION_DURATION_MS = 1e3;
class AssistedWalkLogic extends AttachMoveLogic_1.AttachMoveLogic
{
    constructor()
    {
        super(...arguments);
        this.lbi = void 0;
        this.V9v = 0;
        this.H9v = void 0;
        this.j9v = void 0;
        this.$9v = void 0;
        this.W9v = !1;
        this.K9v = 0;
        this.Q9v = Vector_1.Vector.Create();
        this.X9v = Vector_1.Vector.Create();
        this.Y9v = void 0;
        this.z9v = 0;
        this.J9v = Vector_1.Vector.Create()
    }
    UpdateMove(t)
    {
        this.lbi?.UpdateMove(t);
        this.Z9v(t)
    }
    IsMoving()
    {
        return this.lbi?.IsMoving() ?? !1
    }
    StopMove()
    {
        var t, s;
        this.lbi ? (t = this.lbi.TakeExitCallback(); s = this.ExitCallback; this.ExitCallback = void 0; this.lbi.ExitMove(); this.lbi = void 0; this.H9v && (this.$9v?.AddCustomSetPlayerControl(!1); this.H9v = void 0; this.j9v = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk] StopMove: DeferredAttach 中断，解禁输入"); this.$9v = void 0; this.W9v = !1; this.V9v && (this.SetOnlyTag(this.TagComp; this.V9v, !1, "[AttachMove][AssistedWalk] StopMove"); this.V9v = 0), super.StopMove(); this.eHv(), (t ?? s)?.()) : (this.V9v && (this.SetOnlyTag(this.TagComp; this.V9v, !1, "[AttachMove][AssistedWalk] StopMove(!Logic)"); this.V9v = 0), super.StopMove())
    }
    Dispose()
    {
        this.StopMove()
    }
    StartHelpedAssistedWalkWithData(t, s, i, e; h = !0)
    {
        this.lbi && this.StopMove();
        this.PrepareAttachMove(t, i, e);
        this.InState && (this.H9v = t; this.j9v = s; this.$9v = s.Entity?.GetComponent(32); this.V9v = -858298765; this.SetOnlyTag(this.TagComp; this.V9v, !0, "[AttachMove][AssistedWalk][Follower] Start"); this.lbi = new AssistedWalkDefine_1.FollowerAssistedWalkLogic; this.lbi.Init(t); this.lbi.StartMove(i, s, void 0, h))
    }
    StartLeaderAssistedWalkWithData(t, s, i; e = !0)
    {
        this.lbi && this.StopMove();
        this.TagComp = t.GetComponent(222);
        this.V9v = -1927401105;
        this.SetOnlyTag(this.TagComp; this.V9v, !0, "[AttachMove][AssistedWalk][Leader] Start");
        this.lbi = new AssistedWalkDefine_1.LeaderAssistedWalkLogic;
        this.lbi.Init(t);
        this.lbi.StartMove(s, void 0, i, e);
        this.InState = !0
    }
    get AssistedWalkParams()
    {
        return this.lbi?.AssistedWalkParams ?? AssistedWalkDefine_1.AssistedWalkParams.Default
    }
    StartAssistedWalk()
    {
        this.j9v && this.H9v && this.Params && (this.W9v = !0; this.K9v = 0; this.Q9v.DeepCopy(this.j9v.ActorLocationProxy), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk] StartAssistedWalk: 开始 Leader 位置修正")
    }
    EnterAssistedWalkIdle()
    {
        if (this.W9v = !1; this.H9v && this.j9v)
        {
            var t = this.H9v;
            s = this.j9v;
            i = (this.H9v = void 0; this.j9v = void 0; this.ExecuteAttach(t, s));
            if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk] EnterAssistedWalkIdle: Attach 失败，终止搀扶");
            this.V9v && (i = t.GetComponent(222); this.SetOnlyTag(i; this.V9v, !1, "[AttachMove][AssistedWalk] EnterAssistedWalkIdle: Attach失败清理"); this.V9v = 0);
            this.$9v?.AddCustomSetPlayerControl(!1);
            this.$9v = void 0, void this.StopMove();
            this.tHv(s, t);
            this.$9v?.AddCustomSetPlayerControl(!1);
            this.$9v = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk] EnterAssistedWalkIdle: Attach 完成")
        }
        this.lbi?.StartAssistedWalk()
    }
    EnterAssistedWalking()
    {
        this.lbi?.EnterAssistedWalking()
    }
    LeftAssistedWalking()
    {
        this.lbi?.LeftAssistedWalking()
    }
    Z9v(t)
    {
        var s;
        this.W9v && (this.j9v && this.H9v && this.Params ? (s = this.H9v.GetComponent(3)) && (s = AttachMoveUtils_1.AttachMoveUtils.PreviewLeaderTransform(this.j9v, s; this.Params.AttachSocket; this.Params.AttachTransform)) && (s = s.Transform.GetLocation(); this.K9v += t; t = LEADER_CORRECTION_DURATION_MS * MILLISECOND_TO_SECOND; t = (t = Math.min(this.K9v / t, 1)) * t * (3 - 2 * t); this.X9v.DeepCopy(s); this.X9v.SubtractionEqual(this.Q9v); this.X9v.MultiplyEqual(t); this.X9v.AdditionEqual(this.Q9v); this.j9v.SetActorLocation(this.X9v.ToUeVector(), "AssistedWalk.LeaderPosCorrection", !1)) : this.W9v = !1)
    }
    tHv(t, s)
    {
        var i, e, h, a;
        s = s.GetComponent(3);
        s && t.Actor?.CapsuleComponent?.IsValid() && (i = t.ScaledRadius; e = s.ScaledRadius; h = t.ActorLocationProxy; s = s.ActorLocationProxy, (a = this.X9v).DeepCopy(s), a.SubtractionEqual(h), a.Tuple[2] = 0, (s = a.Size2D()) < MathUtils_1.MathUtils.SmallNumber || (a.MultiplyEqual(i / s), t.ActorQuatProxy.UnRotateVector(a; this.J9v), a.AdditionEqual(h); t.SetActorLocationAndRotationExceptMesh(a.ToUeVector(), t.ActorRotation, "AssistedWalk.CapsuleExpand", !1); this.z9v = i, (this.Y9v = t).SetRadiusAndHalfHeight(i + e, t.HalfHeight, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk] ApplyLeaderCapsuleExpansion", ["OriginalRadius", i], ["ExpandedRadius", i + e])))
    }
    eHv()
    {
        var t;
        s = this.Y9v;
        s?.Actor?.IsValid() ? (t = this.X9v, s.ActorQuatProxy.RotateVector(this.J9v, t), t.MultiplyEqual(-1), t.AdditionEqual(s.ActorLocationProxy); s.SetActorLocationAndRotationExceptMesh(t.ToUeVector(), s.ActorRotation, "AssistedWalk.CapsuleRestore", !1); s.SetRadiusAndHalfHeight(this.z9v, s.HalfHeight, !1); this.Y9v = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk] RestoreLeaderCapsule 完成", ["OriginalRadius";
this.z9v])) : this.Y9v = void 0
    }
}
exports.AssistedWalkLogic = AssistedWalkLogic;
//# sourceMappingURL=AssistedWalkLogic.js.map
