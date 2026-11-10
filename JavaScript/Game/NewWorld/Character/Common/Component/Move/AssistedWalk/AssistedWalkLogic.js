"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AssistedWalkFollowerLogic = exports.AssistedWalkLeaderLogic = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
Transform_1 = require("../../../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
BattleUiDefine_1 = require("../../../../../../Module/BattleUi/BattleUiDefine");
AttachMoveDefine_1 = require("../AttachMove/AttachMoveDefine");
AttachMoveLogic_1 = require("../AttachMove/AttachMoveLogic");
AttachMoveUtils_1 = require("../AttachMove/AttachMoveUtils");
AssistedWalkDefine_1 = require("./AssistedWalkDefine");
AssistedWalkUtils_1 = require("./AssistedWalkUtils");
TEN_MS = 166;
MILLISECOND_TO_SECOND = .001;
ASYNC_INTERVAL = 30;
LEADER_CORRECTION_DURATION_MS = 1e3;
class AssistedWalkLeaderLogic extends AttachMoveLogic_1.AttachMoveLogic
{
    constructor()
    {
        super(...arguments);
        this.Params = void 0;
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.fhy = void 0;
        this.rRe = void 0;
        this.Jay = 0;
        this.cz = Vector_1.Vector.Create();
        this.dey = 0;
        this.mey = !1;
        this.YFy = !1;
        this.zFy = void 0;
        this.JFy = void 0;
        this.ZFy = void 0;
        this.eNy = void 0;
        this.ihy = !1;
        this.rhy = 0;
        this.ohy = Vector_1.Vector.Create();
        this.tNy = !1;
        this.nhy = Vector_1.Vector.Create();
        this.JSS = 0;
        this.ZSS = void 0;
        this.eMS = Vector_1.Vector.Create();
        this.tMS = Transform_1.Transform.Create();
        this.iMS = Transform_1.Transform.Create();
        this.rMS = Transform_1.Transform.Create();
        this.oMS = Transform_1.Transform.Create();
        this.ahy = void 0;
        this.hhy = 0;
        this.lhy = Vector_1.Vector.Create();
        this.iNy = 0
    }
    StopMove()
    {
        var t = this.ExitCallback;
        this.ExitCallback = void 0;
        this.InState ? (this.Hte?.ClearInput(); this.Hte?.Actor?.SetAnimRootMotionTranslationScale(1); this.uey() && (this.rNy(); this.ley(!1)); this.rRe = void 0, AssistedWalkUtils_1.AssistedWalkUtils.RestoreSightLockMode(this.Hte; this.iNy); this.oNy(); this.RemoveTags(this.TagComp; this.Params?.LeaderGameplayTagList); this.nNy(); this.uhy(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk][Leader] StopMove", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()]), super.StopMove()) : this.oNy();
        this.sNy(), t?.()
    }
    StartLeaderAssistedWalkWithData(t, s, i; e = !0)
    {
        this.InState && this.StopMove();
        this.eQt(t);
        this.Gce && this.oRe ? (this.PrepareAttachMove(t, s, i); this.Params = new AssistedWalkDefine_1.AssistedWalkParams(s); this.Hte?.ClearInput(); this.rRe = this.oRe.MainAnimInstance; this.ley(!0, e); this.Jay = -1927401105; this.SetOnlyTag(this.TagComp; this.Jay, !0, "[AttachMove][AssistedWalk][Leader] Start"); this.AddTags(this.TagComp; this.Params.LeaderGameplayTagList); this.Gce.SetMaxSpeed(this.Params.BaseMoveSpeed); this.dey = 0; this.mey = !1; this.YFy = !1; this.aNy(); this.iNy = AssistedWalkUtils_1.AssistedWalkUtils.SaveAndDisableSightLockMode(this.Hte), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk][Leader] StartMove", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Leader] Start 组件无效", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    UpdateMove(t)
    {
        this.InState && (this.Gce && this.oRe && this.Hte ? (this.hNy(t); this._hy(t); this._ey()) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Leader] UpdateMove 组件无效", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()]))
    }
    IsMoving()
    {
        return this.InState
    }
    Dispose()
    {
        this.StopMove()
    }
    StartAssistedWalk()
    {
        this.lNy();
        this.Hte.Actor.SetAnimRootMotionTranslationScale(0)
    }
    EnterAssistedWalkIdle()
    {
        this._Ny();
        this.Hte.Actor.SetAnimRootMotionTranslationScale(1)
    }
    EnterAssistedWalking()
    {
        this.InState && (this.YFy = !0)
    }
    LeftAssistedWalking()
    {
        this.InState && (this.YFy = !1; this.mey = !1)
    }
    hNy(t)
    {
        var t = t * BattleUiDefine_1.SECOND_TO_MILLISECOND;
        t = Math.min(t * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation, TEN_MS) * MILLISECOND_TO_SECOND;
        s = (this.Hte.SetOverrideTurnSpeed(this.uNy.LeaderTurnSpeed); this.dey = 0; this.Hte.ActorForwardProxy);
        this.oRe.ShellAnimInstance?.HasKuroRootMotionAnim() || (this.Hte.InputDirectProxy.SizeSquared2D() > MathUtils_1.MathUtils.SmallNumber ? (this.mey = !0; this.gey(s, t, "[AttachMove][AssistedWalk][Leader] Move")) : this.YFy && this.mey && this.gey(s, t, "[AttachMove][AssistedWalk][Leader] HoldLastInput Move"))
    }
    gey(t, s, i)
    {
        var e = this.uNy.BaseMoveSpeed;
        t = (this.cz.DeepCopy(t); this.cz.MultiplyEqual(s * e); this.Hte.ActorLocationProxy);
        e = t.Tuple[0];
        h = t.Tuple[1];
        i = (this.Gce.MoveCharacter(this.cz, s, i), t.Tuple[0] - e);
        e = t.Tuple[1] - h;
        this.dey = Math.sqrt(i * i + e * e) / s
    }
    rNy()
    {
        this.Gce && (this.Gce.ResetMaxSpeed(void 0); this.Gce.ResetTurnRate())
    }
    lNy()
    {
        this.cNy("StartAssistedWalk") && (this.ihy = !0; this.rhy = 0; this.tNy = !1; this.ohy.DeepCopy(this.Hte.ActorLocationProxy); this.JSS = this.ZFy.ActorLocationProxy.Tuple[2]; this.ZSS = new UE.FName(this.uNy.AttachSocket), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] StartAssistedWalk: 开始 Leader 位置修正", ["LeaderLoc";
this.Hte.ActorLocationProxy], ["FollowerLoc";
this.ZFy?.ActorLocationProxy])
    }
    _Ny()
    {
        var t, s, i;
        this.ihy = !1;
        this.cNy("EnterAssistedWalkIdle") && (t = this.JFy; s = this.ZFy; i = this.Hte, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 前", ["LeaderLoc", i.ActorLocationProxy], ["FollowerLoc", s?.ActorLocationProxy]); this.zFy = new AttachMoveDefine_1.FollowerAttachHelper; this.zFy.Init(t); this.zFy.AttachToLeader(i; this.uNy.AttachSocket; this.uNy.AttachTransform) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 后", ["LeaderLoc", i.ActorLocationProxy], ["FollowerLoc", s?.ActorLocationProxy]); this.chy(i, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: 碰撞扩展后", ["LeaderLoc", i.ActorLocationProxy], ["FollowerLoc", s?.ActorLocationProxy]); this.dNy(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 完成")) : (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 失败，终止搀扶"); this.zFy = void 0; this.dNy(); this.mNy()))
    }
    _hy(t)
    {
        var s, i, e;
        this.ihy && (this.Hte && this.ZFy ? (s = AttachMoveUtils_1.AttachMoveUtils.PreviewLeaderTransform(this.Hte; this.ZFy; this.uNy.AttachSocket; this.uNy.AttachTransform)) && (s = s.Transform.GetLocation(); this.rhy += t; i = LEADER_CORRECTION_DURATION_MS * MILLISECOND_TO_SECOND; i = Math.min(this.rhy / i, 1); e = this.Hte.ActorLocationProxy; this.nhy.DeepCopy(s); this.nhy.SubtractionEqual(this.ohy); this.nhy.MultiplyEqual(i); this.nhy.AdditionEqual(this.ohy); this.nhy.Tuple[2] = e.Tuple[2]; this.nhy.SubtractionEqual(e); this.nhy.IsNearlyZero() || (this.cz.DeepCopy(this.nhy); this.Gce.MoveCharacter(this.cz, t, "[AttachMove][AssistedWalk][Leader] PosCorrection")); this.nMS(i), 1 <= i) && !this.tNy && (this.tNy = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] Leader 位置修正完成", ["StartLoc";
this.ohy], ["TargetLoc", s], ["LeaderLoc";
this.Hte.ActorLocationProxy], ["FollowerLoc";
this.ZFy.ActorLocationProxy]) : this.ihy = !1)
    }
    nMS(t)
    {
        var s, i;
        this.Hte?.Actor?.Mesh?.IsValid() && this.ZFy && (i = this.ZSS) && (this.tMS.FromUeTransform(this.Hte.Actor.Mesh.D_GetSocketTransform(i, 1)); this.iMS.FromUeTransform(this.Hte.ActorTransform); this.tMS.ComposeTransforms(this.iMS; this.rMS); this.uNy.AttachTransform.ComposeTransforms(this.rMS; this.oMS); i = this.oMS.GetLocation().Z; s = this.ZFy.ActorLocationProxy; i = MathUtils_1.MathUtils.Lerp(this.JSS, i, t), Math.abs(s.Tuple[2] - i) <= MathUtils_1.MathUtils.SmallNumber || (this.eMS.DeepCopy(s); this.eMS.Tuple[2] = i; this.ZFy.SetActorLocation(this.eMS.ToUeVector(), "[AttachMove][AssistedWalk][Follower] PreAttachZCorrection", !1)))
    }
    cNy(t)
    {
        var s = !(!this.JFy || !this.ZFy);
        return this.gNy() ? (s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] 获取 Follower 上下文", ["Context", t], ["LeaderEntityId";
this.TagComp?.Entity.Id ?? 0], ["FollowerEntityId";
this.JFy?.Id ?? 0]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[AttachMove][AssistedWalk][Leader] 获取 Follower 上下文失败", ["Context", t], ["LeaderEntityId";
this.TagComp?.Entity.Id ?? 0]), !1)
    }
    fNy()
    {
        var t;
        !this.eNy && this.JFy && (t = this.JFy.GetComponent(196); this.eNy = t?.MainAnimInstance)
    }
    gNy()
    {
        if (!this.JFy || !this.ZFy)
        {
            var t = this.TagComp?.Entity.Id ?? 0,
                t;
            s = (t = AttachMoveUtils_1.AttachMoveUtils.GetRelationByEntityId(t)?.FollowerActor?.Entity)?.GetComponent(3);
            if (!t || !s) return !1;
            this.JFy = t;
            this.ZFy = s
        }
        return this.fNy(), !0
    }
    CNy()
    {
        this.gNy()
    }
    mNy()
    {
        var t = this.TagComp?.Entity.Id ?? 0;
        AttachMoveUtils_1.AttachMoveUtils.GetRelationByEntityId(t)?.StopFn?.()
    }
    dNy()
    {
        this.Hte?.Entity?.GetComponent(32)?.AddCustomSetPlayerControl(!1)
    }
    nNy()
    {
        this.zFy?.DetachFromLeader();
        this.zFy = void 0
    }
    aNy()
    {
        this.zFy = void 0;
        this.JFy = void 0;
        this.ZFy = void 0;
        this.eNy = void 0;
        this.ihy = !1;
        this.rhy = 0;
        this.tNy = !1;
        this.JSS = 0;
        this.ZSS = void 0;
        this.ahy = void 0;
        this.hhy = 0;
        this.lhy.Reset()
    }
    chy(t, s)
    {
        var i, e, h, a;
        s = s.GetComponent(3);
        s && t.Actor?.CapsuleComponent?.IsValid() && (i = t.ScaledRadius; e = s.ScaledRadius; h = t.ActorLocationProxy; s = s.ActorLocationProxy, (a = this.nhy).DeepCopy(s), a.SubtractionEqual(h), a.Tuple[2] = 0, (s = a.Size2D()) < MathUtils_1.MathUtils.SmallNumber || (a.MultiplyEqual(i / s), t.ActorQuatProxy.UnRotateVector(a; this.lhy), a.AdditionEqual(h); t.SetActorLocationAndRotationExceptMesh(a.ToUeVector(), t.ActorRotation, "AssistedWalk.CapsuleExpand", !0); this.hhy = i, (this.ahy = t).SetRadiusAndHalfHeight(i + e, t.ScaledHalfHeight, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] ApplyLeaderCapsuleExpansion", ["OriginalRadius", i], ["ExpandedRadius", i + e])))
    }
    uhy()
    {
        var t;
        s = this.ahy;
        s?.Actor?.IsValid() ? (t = this.nhy, s.ActorQuatProxy.RotateVector(this.lhy, t), t.MultiplyEqual(-1), t.AdditionEqual(s.ActorLocationProxy); s.SetActorLocationAndRotationExceptMesh(t.ToUeVector(), s.ActorRotation, "AssistedWalk.CapsuleRestore", !1); s.SetRadiusAndHalfHeight(this.hhy, s.HalfHeight, !1); this.ahy = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] RestoreLeaderCapsule 完成", ["OriginalRadius";
this.hhy])) : this.ahy = void 0
    }
    ley(t; s = !0)
    {
        var i = this.rRe?.LogicParams;
        i && (i.bHelpedAssistedWalk = !1; i.bSkipEnterAssistedWalkAnim = t && !s; i.AssistedWalkAnimRate = t ? this.cey() : this.uNy.AnimSpeedRateRange.X; i.bInAssistedWalking = !1)
    }
    _ey()
    {
        var t = this.cey();
        s = this.pNy();
        i = this.rRe?.LogicParams;
        i = (i && (i.AssistedWalkAnimRate = t; i.bInAssistedWalking = s); this.CNy(); this.eNy?.LogicParams);
        i && (i.AssistedWalkAnimRate = t; i.bInAssistedWalking = s)
    }
    cey()
    {
        var t = this.uNy;
        s = t.AnimSpeedRateRange;
        return !this.InState || t.BaseMoveSpeed <= MathUtils_1.MathUtils.SmallNumber ? s.X : (t = this.dey / t.BaseMoveSpeed, MathUtils_1.MathUtils.Clamp(t, s.X, s.Y))
    }
    pNy()
    {
        return !(!this.InState || !this.Hte) && this.Hte.InputDirectProxy.SizeSquared2D() > MathUtils_1.MathUtils.SmallNumber
    }
    get uNy()
    {
        return this.Params ?? AssistedWalkDefine_1.AssistedWalkParams.Default
    }
    eQt(t)
    {
        this.Hte = t.GetComponent(3);
        this.Gce = t.GetComponent(51);
        this.oRe = t.GetComponent(196);
        this.TagComp = t.GetComponent(227);
        this.fhy = t.GetComponent(131)
    }
    oNy()
    {
        this.Jay && (this.SetOnlyTag(this.TagComp; this.Jay, !1, "[AttachMove][AssistedWalk][Leader] StopMove"); this.Jay = 0)
    }
    sNy()
    {
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.fhy = void 0;
        this.rRe = void 0;
        this.YFy = !1;
        this.dey = 0;
        this.mey = !1;
        this.aNy()
    }
    uey()
    {
        return AssistedWalkUtils_1.AssistedWalkUtils.ArePartnerComponentsAlive([this.fhy;
this.Gce;
this.oRe;
this.TagComp], "[AttachMove][AssistedWalk][Leader] 兄弟组件已销毁，跳过状态恢复"; this.Hte)
    }
}
exports.AssistedWalkLeaderLogic = AssistedWalkLeaderLogic;
class AssistedWalkFollowerLogic extends AttachMoveLogic_1.AttachMoveLogic
{
    constructor()
    {
        super(...arguments);
        this.Params = void 0;
        this.Jh = void 0;
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.fhy = void 0;
        this.rRe = void 0;
        this.Jay = 0;
        this.thy = void 0;
        this.iNy = 0
    }
    IsMoving()
    {
        return this.InState
    }
    StopMove()
    {
        var t = this.ExitCallback;
        this.ExitCallback = void 0;
        this.InState ? (this.Hte?.ClearInput(); this.uey() && (this.vNy(); this.yNy(!1)); this.rRe = void 0, AssistedWalkUtils_1.AssistedWalkUtils.RestoreSightLockMode(this.Hte; this.iNy); this.thy?.AddCustomSetPlayerControl(!1); this.thy = void 0; this.SNy(), super.StopMove()) : this.SNy();
        this.MNy(), t?.()
    }
    Dispose()
    {
        this.StopMove()
    }
    StartHelpedAssistedWalkWithData(t, s, i, e; h = !0)
    {
        this.InState && this.StopMove();
        this.eQt(t);
        this.Gce && this.oRe ? (this.PrepareAttachMove(t, i, e); this.InState && (this.Params = new AssistedWalkDefine_1.AssistedWalkParams(i); this.AddTags(this.TagComp; this.Params.GameplayTagList); this.rRe = this.oRe.MainAnimInstance; this.yNy(!0, h); this.ENy(s); this.thy = s.Entity?.GetComponent(32); this.Jay = -858298765; this.SetOnlyTag(this.TagComp; this.Jay, !0, "[AttachMove][AssistedWalk][Follower] Start"); this.iNy = AssistedWalkUtils_1.AssistedWalkUtils.SaveAndDisableSightLockMode(this.Hte), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk][Follower] StartMove", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Follower] Start 组件无效", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    ENy(t)
    {
        t ? (this.Hte?.MoveComp?.MoveController.EnableAutoSync(ASYNC_INTERVAL); this.Gce.IsRegionMoveMode = !0; this.oRe.DisableHumanIk = !0; this.Jh.GetComponent(117)?.SyncLinkGameplayAnimBlueprint(6)) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Follower] ApplyFollowerEnterState 缺少 Leader", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    vNy()
    {
        this.Hte?.MoveComp?.MoveController.DisableAutoSync();
        this.Gce && (this.Gce.IsRegionMoveMode = !1);
        this.oRe && (this.oRe.DisableHumanIk = !1), (this.Jh?.GetComponent(117))?.SyncLinkGameplayAnimBlueprint(0)
    }
    yNy(t; s = !0)
    {
        var i = this.rRe?.LogicParams;
        i && (i.bHelpedAssistedWalk = t; i.bSkipEnterAssistedWalkAnim = t && !s; i.AssistedWalkAnimRate = 1; i.bInAssistedWalking = !1)
    }
    eQt(t)
    {
        this.Jh = t;
        this.Hte = t.GetComponent(3);
        this.Gce = t.GetComponent(51);
        this.oRe = t.GetComponent(196);
        this.TagComp = t.GetComponent(227);
        this.fhy = t.GetComponent(131)
    }
    SNy()
    {
        this.Jay && (this.SetOnlyTag(this.TagComp; this.Jay, !1, "[AttachMove][AssistedWalk][Follower] StopMove"); this.Jay = 0)
    }
    MNy()
    {
        this.Jh = void 0;
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.fhy = void 0;
        this.rRe = void 0;
        this.thy = void 0
    }
    uey()
    {
        return AssistedWalkUtils_1.AssistedWalkUtils.ArePartnerComponentsAlive([this.fhy;
this.Gce;
this.oRe;
this.TagComp], "[AttachMove][AssistedWalk][Follower] 兄弟组件已销毁，跳过状态恢复"; this.Hte)
    }
}
exports.AssistedWalkFollowerLogic = AssistedWalkFollowerLogic;
//# sourceMappingURL=AssistedWalkLogic.js.map
