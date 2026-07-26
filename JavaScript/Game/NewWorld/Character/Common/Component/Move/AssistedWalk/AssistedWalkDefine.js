"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FollowerAssistedWalkLogic = exports.LeaderAssistedWalkLogic = exports.BaseAssistedWalk = exports.AssistedWalkParams = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Transform_1 = require("../../../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
BattleUiDefine_1 = require("../../../../../../Module/BattleUi/BattleUiDefine");
AttachMoveDefine_1 = require("../AttachMove/AttachMoveDefine");
TEN_MS = 166;
MILLISECOND_TO_SECOND = .001;
class AssistedWalkParams extends AttachMoveDefine_1.AttachMoveParams
{
    constructor(t)
    {
        super(t);
        this.BaseMoveSpeed = 45;
        this.LeaderTurnSpeed = 30;
        this.AnimSpeedRateRange = new Vector2D_1.Vector2D(1, 1);
        this.StartTransform = Transform_1.Transform.Create(), void 0 !== t && (this.BaseMoveSpeed = t.BaseMoveSpeed; this.LeaderTurnSpeed = t.LeaderTurnSpeed; this.AnimSpeedRateRange.Set(t.AnimSpeedRateRange.X, t.AnimSpeedRateRange.Y); this.StartTransform.FromUeTransform(t.StartTransform))
    }
}(exports.AssistedWalkParams = AssistedWalkParams).Default = new AssistedWalkParams;
class BaseAssistedWalk
{
    constructor()
    {
        this.Entity = void 0;
        this.ActorComp = void 0;
        this.MoveComp = void 0;
        this.AnimComp = void 0;
        this.TagComp = void 0;
        this.UeMovementComp = void 0;
        this.AnimInstance = void 0;
        this.Params = void 0;
        this.Z9f = void 0;
        this.InAssistedWalkState = !1;
        this.AnimInAssistedWalking = !1
    }
    Init(t)
    {
        this.Entity = t;
        this.ActorComp = t.GetComponent(3);
        this.MoveComp = t.GetComponent(50);
        this.AnimComp = t.GetComponent(192);
        this.TagComp = t.GetComponent(222);
        this.UeMovementComp = t.GetComponent(128)
    }
    IsMoving()
    {
        return this.InAssistedWalkState
    }
    TakeExitCallback()
    {
        var t = this.Z9f;
        return this.Z9f = void 0, t
    }
    get AssistedWalkParams()
    {
        return this.Params ?? AssistedWalkParams.Default
    }
    StartMove(t, s, i; e = !0)
    {
        this.MoveComp && this.AnimComp ? (this.ActorComp?.ClearInput(); this.Params = new AssistedWalkParams(t); this.InAssistedWalkState = !0; this.Z9f = i; this.AnimInstance = this.AnimComp.MainAnimInstance; this.hVv(!0, e); this.ApplyEnterState(s), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk] StartMove", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["IsHelped";
this.IsHelped])) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk] StartMove 组件无效", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()])
    }
    UpdateMove(t)
    {
        this.InAssistedWalkState && (this.MoveComp && this.AnimComp && this.ActorComp ? (this.OnUpdateMove(t); this.lVv()) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk] UpdateMove 组件无效", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()]))
    }
    ExitMove()
    {
        var t;
        this.InAssistedWalkState && (this.ActorComp?.ClearInput(); this._Vv() && (this.ResetExitState(); this.hVv(!1)); this.AnimInstance = void 0; this.InAssistedWalkState = !1; this.AnimInAssistedWalking = !1; this.Params = void 0; t = this.Z9f; this.Z9f = void 0, t?.(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk] ExitMove", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["IsHelped";
this.IsHelped])
    }
    _Vv()
    {
        var t = this.UeMovementComp?.Valid ?? !0;
        s = this.MoveComp?.Valid ?? !0;
        i = this.AnimComp?.Valid ?? !0;
        e = this.TagComp?.Valid ?? !0;
        return !!(t && s && i && e) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk] 兄弟组件已销毁，跳过 ResetExitState", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()]), !1)
    }
    hVv(t; s = !0)
    {
        var i = this.AnimInstance?.LogicParams;
        i && (i.bHelpedAssistedWalk = t && this.IsHelped; i.AssistedWalkAnimRate = t ? this.GetAnimRate() : this.AssistedWalkParams.AnimSpeedRateRange.X; i.bInAssistedWalking = !1; i.bSkipEnterAssistedWalkAnim = t && !s)
    }
    lVv()
    {
        var t = this.AnimInstance?.LogicParams;
        t && (t.AssistedWalkAnimRate = this.GetAnimRate(); t.bInAssistedWalking = this.IsActivelyAssistedWalking())
    }
    StartAssistedWalk()
    {}
    EnterAssistedWalking()
    {
        this.InAssistedWalkState && (this.AnimInAssistedWalking = !0; this.OnEnterAssistedWalking())
    }
    LeftAssistedWalking()
    {
        this.InAssistedWalkState && (this.AnimInAssistedWalking = !1; this.OnLeftAssistedWalking())
    }
    OnEnterAssistedWalking()
    {}
    OnLeftAssistedWalking()
    {}
    GetAnimRate()
    {
        var t = this.AssistedWalkParams;
        s = t.AnimSpeedRateRange;
        return !this.InAssistedWalkState || t.BaseMoveSpeed <= MathUtils_1.MathUtils.SmallNumber ? s.X : (t = this.GetCurrentSpeed2D() / t.BaseMoveSpeed, MathUtils_1.MathUtils.Clamp(t, s.X, s.Y))
    }
}
class LeaderAssistedWalkLogic extends(exports.BaseAssistedWalk = BaseAssistedWalk)
{
    constructor()
    {
        super(...arguments);
        this.IsHelped = !1;
        this.cz = Vector_1.Vector.Create();
        this.cVv = 0;
        this.dVv = !1
    }
    ApplyEnterState()
    {
        this.MoveComp.SetMaxSpeed(this.AssistedWalkParams.BaseMoveSpeed);
        this.cVv = 0;
        this.dVv = !1
    }
    OnUpdateMove(t)
    {
        var s;
        t = t * BattleUiDefine_1.SECOND_TO_MILLISECOND;
        t = Math.min(t * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation, TEN_MS);
        i = t * MILLISECOND_TO_SECOND;
        e = (this.ActorComp.SetOverrideTurnSpeed(this.AssistedWalkParams.LeaderTurnSpeed); this.cVv = 0; this.ActorComp.ActorForwardProxy);
        this.AnimComp.ShellAnimInstance?.HasKuroRootMotionAnim() ? (s = this.MoveComp.CharacterMovement.AnimRootMotionVelocity.Size2D(); this.cVv = s; this.cz.DeepCopy(e); this.cz.MultiplyEqual(i * s); this.cz.IsNearlyZero() || this.MoveComp.MoveCharacter(this.cz, t, "[AttachMove][AssistedWalk][Leader] RootMotion Move")) : this.ActorComp.InputDirectProxy.SizeSquared2D() > MathUtils_1.MathUtils.SmallNumber ? (this.dVv = !0; this.mVv(e, t, i, "[AttachMove][AssistedWalk][Leader] Move")) : this.AnimInAssistedWalking && this.dVv && this.mVv(e, t, i, "[AttachMove][AssistedWalk][Leader] HoldLastInput Move")
    }
    mVv(t, s, i, e)
    {
        var h = this.AssistedWalkParams.BaseMoveSpeed;
        this.cz.DeepCopy(t);
        this.cz.MultiplyEqual(i * h);
        this.MoveComp.MoveCharacter(this.cz, s, e);
        this.cVv = h
    }
    OnLeftAssistedWalking()
    {
        this.dVv = !1
    }
    ResetExitState()
    {
        this.MoveComp && (this.MoveComp.ResetMaxSpeed(void 0); this.MoveComp.ResetTurnRate());
        this.cVv = 0;
        this.dVv = !1
    }
    GetCurrentSpeed2D()
    {
        return this.InAssistedWalkState ? this.cVv : 0
    }
    IsActivelyAssistedWalking()
    {
        return !(!this.InAssistedWalkState || !this.ActorComp) && this.ActorComp.InputDirectProxy.SizeSquared2D() > MathUtils_1.MathUtils.SmallNumber
    }
}
exports.LeaderAssistedWalkLogic = LeaderAssistedWalkLogic;
class FollowerAssistedWalkLogic extends BaseAssistedWalk
{
    constructor()
    {
        super(...arguments);
        this.IsHelped = !0;
        this.gVv = void 0;
        this.CVv = Vector_1.Vector.Create();
        this.pVv = Vector_1.Vector.Create()
    }
    ApplyEnterState(t)
    {
        t ? (this.gVv = t; this.CVv.DeepCopy(this.ActorComp.ActorLocationProxy); this.MoveComp.IsRegionMoveMode = !0; this.Entity.GetComponent(114)?.SyncLinkGameplayAnimBlueprint(6); this.pVv.Set(0, 0, 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Follower] ApplyEnterState 缺少 Leader", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()])
    }
    OnEnterAssistedWalking()
    {
        this.CVv.DeepCopy(this.ActorComp.ActorLocationProxy)
    }
    OnUpdateMove(t)
    {
        var s;
        !this.AnimInAssistedWalking || t <= MathUtils_1.MathUtils.SmallNumber || (s = this.ActorComp.ActorLocationProxy; this.pVv.DeepCopy(s); this.pVv.SubtractionEqual(this.CVv); this.pVv.DivisionEqual(t); this.CVv.DeepCopy(s))
    }
    ResetExitState()
    {
        this.pVv.Set(0, 0, 0);
        this.MoveComp && (this.MoveComp.IsRegionMoveMode = !1), (this.Entity?.GetComponent(114))?.SyncLinkGameplayAnimBlueprint(0);
        this.gVv = void 0
    }
    GetCurrentSpeed2D()
    {
        return this.InAssistedWalkState ? this.pVv.Size2D() : 0
    }
    IsActivelyAssistedWalking()
    {
        return !!this.InAssistedWalkState && (this.gVv?.InputDirectProxy.SizeSquared2D() ?? 0) > MathUtils_1.MathUtils.SmallNumber
    }
}
exports.FollowerAssistedWalkLogic = FollowerAssistedWalkLogic;
//# sourceMappingURL=AssistedWalkDefine.js.map
