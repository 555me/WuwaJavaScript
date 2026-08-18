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
        this.nHv = void 0;
        this.rRe = void 0;
        this.V9v = 0;
        this.cz = Vector_1.Vector.Create();
        this.cVv = 0;
        this.dVv = !1;
        this.ehy = !1;
        this.thy = void 0;
        this.ihy = void 0;
        this.rhy = void 0;
        this.ohy = void 0;
        this.W9v = !1;
        this.K9v = 0;
        this.Q9v = Vector_1.Vector.Create();
        this.nhy = !1;
        this.X9v = Vector_1.Vector.Create();
        this.$yy = 0;
        this.Wyy = void 0;
        this.Kyy = Vector_1.Vector.Create();
        this.Qyy = Transform_1.Transform.Create();
        this.Xyy = Transform_1.Transform.Create();
        this.Yyy = Transform_1.Transform.Create();
        this.zyy = Transform_1.Transform.Create();
        this.Y9v = void 0;
        this.z9v = 0;
        this.J9v = Vector_1.Vector.Create();
        this.ahy = 0
    }
    StopMove()
    {
        var t = this.ExitCallback;
        this.ExitCallback = void 0;
        this.InState ? (this.Hte?.ClearInput(); this.Hte?.Actor?.SetAnimRootMotionTranslationScale(1); this._Vv() && (this.hhy(); this.hVv(!1)); this.rRe = void 0, AssistedWalkUtils_1.AssistedWalkUtils.RestoreSightLockMode(this.Hte; this.ahy); this.lhy(); this.RemoveTags(this.TagComp; this.Params?.LeaderGameplayTagList); this._hy(); this.eHv(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk][Leader] StopMove", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()]), super.StopMove()) : this.lhy();
        this.uhy(), t?.()
    }
    StartLeaderAssistedWalkWithData(t, s, i; e = !0)
    {
        this.InState && this.StopMove();
        this.eQt(t);
        this.Gce && this.oRe ? (this.PrepareAttachMove(t, s, i); this.Params = new AssistedWalkDefine_1.AssistedWalkParams(s); this.Hte?.ClearInput(); this.rRe = this.oRe.MainAnimInstance; this.hVv(!0, e); this.V9v = -1927401105; this.SetOnlyTag(this.TagComp; this.V9v, !0, "[AttachMove][AssistedWalk][Leader] Start"); this.AddTags(this.TagComp; this.Params.LeaderGameplayTagList); this.Gce.SetMaxSpeed(this.Params.BaseMoveSpeed); this.cVv = 0; this.dVv = !1; this.ehy = !1; this.chy(); this.ahy = AssistedWalkUtils_1.AssistedWalkUtils.SaveAndDisableSightLockMode(this.Hte), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk][Leader] StartMove", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Leader] Start 组件无效", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    UpdateMove(t)
    {
        this.InState && (this.Gce && this.oRe && this.Hte ? (this.dhy(t); this.Z9v(t); this.lVv()) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Leader] UpdateMove 组件无效", ["PbDataId";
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
        this.mhy();
        this.Hte.Actor.SetAnimRootMotionTranslationScale(0)
    }
    EnterAssistedWalkIdle()
    {
        this.ghy();
        this.Hte.Actor.SetAnimRootMotionTranslationScale(1)
    }
    EnterAssistedWalking()
    {
        this.InState && (this.ehy = !0)
    }
    LeftAssistedWalking()
    {
        this.InState && (this.ehy = !1; this.dVv = !1)
    }
    dhy(t)
    {
        var t = t * BattleUiDefine_1.SECOND_TO_MILLISECOND;
        t = Math.min(t * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation, TEN_MS) * MILLISECOND_TO_SECOND;
        s = (this.Hte.SetOverrideTurnSpeed(this.fhy.LeaderTurnSpeed); this.cVv = 0; this.Hte.ActorForwardProxy);
        this.oRe.ShellAnimInstance?.HasKuroRootMotionAnim() || (this.Hte.InputDirectProxy.SizeSquared2D() > MathUtils_1.MathUtils.SmallNumber ? (this.dVv = !0; this.mVv(s, t, "[AttachMove][AssistedWalk][Leader] Move")) : this.ehy && this.dVv && this.mVv(s, t, "[AttachMove][AssistedWalk][Leader] HoldLastInput Move"))
    }
    mVv(t, s, i)
    {
        var e = this.fhy.BaseMoveSpeed;
        t = (this.cz.DeepCopy(t); this.cz.MultiplyEqual(s * e); this.Hte.ActorLocationProxy);
        e = t.Tuple[0];
        h = t.Tuple[1];
        i = (this.Gce.MoveCharacter(this.cz, s, i), t.Tuple[0] - e);
        e = t.Tuple[1] - h;
        this.cVv = Math.sqrt(i * i + e * e) / s
    }
    hhy()
    {
        this.Gce && (this.Gce.ResetMaxSpeed(void 0); this.Gce.ResetTurnRate())
    }
    mhy()
    {
        this.Chy("StartAssistedWalk") && (this.W9v = !0; this.K9v = 0; this.nhy = !1; this.Q9v.DeepCopy(this.Hte.ActorLocationProxy); this.$yy = this.rhy.ActorLocationProxy.Tuple[2]; this.Wyy = new UE.FName(this.fhy.AttachSocket), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] StartAssistedWalk: 开始 Leader 位置修正", ["LeaderLoc";
this.Hte.ActorLocationProxy], ["FollowerLoc";
this.rhy?.ActorLocationProxy])
    }
    ghy()
    {
        var t, s, i;
        this.W9v = !1;
        this.Chy("EnterAssistedWalkIdle") && (t = this.ihy; s = this.rhy; i = this.Hte, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 前", ["LeaderLoc", i.ActorLocationProxy], ["FollowerLoc", s?.ActorLocationProxy]); this.thy = new AttachMoveDefine_1.FollowerAttachHelper; this.thy.Init(t); this.thy.AttachToLeader(i; this.fhy.AttachSocket; this.fhy.AttachTransform) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 后", ["LeaderLoc", i.ActorLocationProxy], ["FollowerLoc", s?.ActorLocationProxy]); this.tHv(i, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: 碰撞扩展后", ["LeaderLoc", i.ActorLocationProxy], ["FollowerLoc", s?.ActorLocationProxy]); this.phy(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 完成")) : (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 失败，终止搀扶"); this.thy = void 0; this.phy(); this.vhy()))
    }
    Z9v(t)
    {
        var s, i, e;
        this.W9v && (this.Hte && this.rhy ? (s = AttachMoveUtils_1.AttachMoveUtils.PreviewLeaderTransform(this.Hte; this.rhy; this.fhy.AttachSocket; this.fhy.AttachTransform)) && (s = s.Transform.GetLocation(); this.K9v += t; i = LEADER_CORRECTION_DURATION_MS * MILLISECOND_TO_SECOND; i = Math.min(this.K9v / i, 1); e = this.Hte.ActorLocationProxy; this.X9v.DeepCopy(s); this.X9v.SubtractionEqual(this.Q9v); this.X9v.MultiplyEqual(i); this.X9v.AdditionEqual(this.Q9v); this.X9v.Tuple[2] = e.Tuple[2]; this.X9v.SubtractionEqual(e); this.X9v.IsNearlyZero() || (this.cz.DeepCopy(this.X9v); this.Gce.MoveCharacter(this.cz, t, "[AttachMove][AssistedWalk][Leader] PosCorrection")); this.Jyy(i), 1 <= i) && !this.nhy && (this.nhy = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] Leader 位置修正完成", ["StartLoc";
this.Q9v], ["TargetLoc", s], ["LeaderLoc";
this.Hte.ActorLocationProxy], ["FollowerLoc";
this.rhy.ActorLocationProxy]) : this.W9v = !1)
    }
    Jyy(t)
    {
        var s, i;
        this.Hte?.Actor?.Mesh?.IsValid() && this.rhy && (i = this.Wyy) && (this.Qyy.FromUeTransform(this.Hte.Actor.Mesh.D_GetSocketTransform(i, 1)); this.Xyy.FromUeTransform(this.Hte.ActorTransform); this.Qyy.ComposeTransforms(this.Xyy; this.Yyy); this.fhy.AttachTransform.ComposeTransforms(this.Yyy; this.zyy); i = this.zyy.GetLocation().Z; s = this.rhy.ActorLocationProxy; i = MathUtils_1.MathUtils.Lerp(this.$yy, i, t), Math.abs(s.Tuple[2] - i) <= MathUtils_1.MathUtils.SmallNumber || (this.Kyy.DeepCopy(s); this.Kyy.Tuple[2] = i; this.rhy.SetActorLocation(this.Kyy.ToUeVector(), "[AttachMove][AssistedWalk][Follower] PreAttachZCorrection", !1)))
    }
    Chy(t)
    {
        var s = !(!this.ihy || !this.rhy);
        return this.yhy() ? (s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] 获取 Follower 上下文", ["Context", t], ["LeaderEntityId";
this.TagComp?.Entity.Id ?? 0], ["FollowerEntityId";
this.ihy?.Id ?? 0]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[AttachMove][AssistedWalk][Leader] 获取 Follower 上下文失败", ["Context", t], ["LeaderEntityId";
this.TagComp?.Entity.Id ?? 0]), !1)
    }
    Shy()
    {
        var t;
        !this.ohy && this.ihy && (t = this.ihy.GetComponent(192); this.ohy = t?.MainAnimInstance)
    }
    yhy()
    {
        if (!this.ihy || !this.rhy)
        {
            var t = this.TagComp?.Entity.Id ?? 0,
                t;
            s = (t = AttachMoveUtils_1.AttachMoveUtils.GetRelationByEntityId(t)?.FollowerActor?.Entity)?.GetComponent(3);
            if (!t || !s) return !1;
            this.ihy = t;
            this.rhy = s
        }
        return this.Shy(), !0
    }
    Mhy()
    {
        this.yhy()
    }
    vhy()
    {
        var t = this.TagComp?.Entity.Id ?? 0;
        AttachMoveUtils_1.AttachMoveUtils.GetRelationByEntityId(t)?.StopFn?.()
    }
    phy()
    {
        this.Hte?.Entity?.GetComponent(32)?.AddCustomSetPlayerControl(!1)
    }
    _hy()
    {
        this.thy?.DetachFromLeader();
        this.thy = void 0
    }
    chy()
    {
        this.thy = void 0;
        this.ihy = void 0;
        this.rhy = void 0;
        this.ohy = void 0;
        this.W9v = !1;
        this.K9v = 0;
        this.nhy = !1;
        this.$yy = 0;
        this.Wyy = void 0;
        this.Y9v = void 0;
        this.z9v = 0;
        this.J9v.Reset()
    }
    tHv(t, s)
    {
        var i, e, h, a;
        s = s.GetComponent(3);
        s && t.Actor?.CapsuleComponent?.IsValid() && (i = t.ScaledRadius; e = s.ScaledRadius; h = t.ActorLocationProxy; s = s.ActorLocationProxy, (a = this.X9v).DeepCopy(s), a.SubtractionEqual(h), a.Tuple[2] = 0, (s = a.Size2D()) < MathUtils_1.MathUtils.SmallNumber || (a.MultiplyEqual(i / s), t.ActorQuatProxy.UnRotateVector(a; this.J9v), a.AdditionEqual(h); t.SetActorLocationAndRotationExceptMesh(a.ToUeVector(), t.ActorRotation, "AssistedWalk.CapsuleExpand", !0); this.z9v = i, (this.Y9v = t).SetRadiusAndHalfHeight(i + e, t.ScaledHalfHeight, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] ApplyLeaderCapsuleExpansion", ["OriginalRadius", i], ["ExpandedRadius", i + e])))
    }
    eHv()
    {
        var t;
        s = this.Y9v;
        s?.Actor?.IsValid() ? (t = this.X9v, s.ActorQuatProxy.RotateVector(this.J9v, t), t.MultiplyEqual(-1), t.AdditionEqual(s.ActorLocationProxy); s.SetActorLocationAndRotationExceptMesh(t.ToUeVector(), s.ActorRotation, "AssistedWalk.CapsuleRestore", !1); s.SetRadiusAndHalfHeight(this.z9v, s.HalfHeight, !1); this.Y9v = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] RestoreLeaderCapsule 完成", ["OriginalRadius";
this.z9v])) : this.Y9v = void 0
    }
    hVv(t; s = !0)
    {
        var i = this.rRe?.LogicParams;
        i && (i.bHelpedAssistedWalk = !1; i.bSkipEnterAssistedWalkAnim = t && !s; i.AssistedWalkAnimRate = t ? this.uVv() : this.fhy.AnimSpeedRateRange.X; i.bInAssistedWalking = !1)
    }
    lVv()
    {
        var t = this.uVv();
        s = this.Ehy();
        i = this.rRe?.LogicParams;
        i = (i && (i.AssistedWalkAnimRate = t; i.bInAssistedWalking = s); this.Mhy(); this.ohy?.LogicParams);
        i && (i.AssistedWalkAnimRate = t; i.bInAssistedWalking = s)
    }
    uVv()
    {
        var t = this.fhy;
        s = t.AnimSpeedRateRange;
        return !this.InState || t.BaseMoveSpeed <= MathUtils_1.MathUtils.SmallNumber ? s.X : (t = this.cVv / t.BaseMoveSpeed, MathUtils_1.MathUtils.Clamp(t, s.X, s.Y))
    }
    Ehy()
    {
        return !(!this.InState || !this.Hte) && this.Hte.InputDirectProxy.SizeSquared2D() > MathUtils_1.MathUtils.SmallNumber
    }
    get fhy()
    {
        return this.Params ?? AssistedWalkDefine_1.AssistedWalkParams.Default
    }
    eQt(t)
    {
        this.Hte = t.GetComponent(3);
        this.Gce = t.GetComponent(50);
        this.oRe = t.GetComponent(192);
        this.TagComp = t.GetComponent(222);
        this.nHv = t.GetComponent(128)
    }
    lhy()
    {
        this.V9v && (this.SetOnlyTag(this.TagComp; this.V9v, !1, "[AttachMove][AssistedWalk][Leader] StopMove"); this.V9v = 0)
    }
    uhy()
    {
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.nHv = void 0;
        this.rRe = void 0;
        this.ehy = !1;
        this.cVv = 0;
        this.dVv = !1;
        this.chy()
    }
    _Vv()
    {
        return AssistedWalkUtils_1.AssistedWalkUtils.ArePartnerComponentsAlive([this.nHv;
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
        this.nHv = void 0;
        this.rRe = void 0;
        this.V9v = 0;
        this.$9v = void 0;
        this.ahy = 0
    }
    IsMoving()
    {
        return this.InState
    }
    StopMove()
    {
        var t = this.ExitCallback;
        this.ExitCallback = void 0;
        this.InState ? (this.Hte?.ClearInput(); this._Vv() && (this.Ihy(); this.Thy(!1)); this.rRe = void 0, AssistedWalkUtils_1.AssistedWalkUtils.RestoreSightLockMode(this.Hte; this.ahy); this.$9v?.AddCustomSetPlayerControl(!1); this.$9v = void 0; this.Rhy(), super.StopMove()) : this.Rhy();
        this.Lhy(), t?.()
    }
    Dispose()
    {
        this.StopMove()
    }
    StartHelpedAssistedWalkWithData(t, s, i, e; h = !0)
    {
        this.InState && this.StopMove();
        this.eQt(t);
        this.Gce && this.oRe ? (this.PrepareAttachMove(t, i, e); this.InState && (this.Params = new AssistedWalkDefine_1.AssistedWalkParams(i); this.AddTags(this.TagComp; this.Params.GameplayTagList); this.rRe = this.oRe.MainAnimInstance; this.Thy(!0, h); this.why(s); this.$9v = s.Entity?.GetComponent(32); this.V9v = -858298765; this.SetOnlyTag(this.TagComp; this.V9v, !0, "[AttachMove][AssistedWalk][Follower] Start"); this.ahy = AssistedWalkUtils_1.AssistedWalkUtils.SaveAndDisableSightLockMode(this.Hte), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk][Follower] StartMove", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Follower] Start 组件无效", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    why(t)
    {
        t ? (this.Hte?.MoveComp?.MoveController.EnableAutoSync(ASYNC_INTERVAL); this.Gce.IsRegionMoveMode = !0; this.oRe.DisableHumanIk = !0; this.Jh.GetComponent(114)?.SyncLinkGameplayAnimBlueprint(6)) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Follower] ApplyFollowerEnterState 缺少 Leader", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    Ihy()
    {
        this.Hte?.MoveComp?.MoveController.DisableAutoSync();
        this.Gce && (this.Gce.IsRegionMoveMode = !1);
        this.oRe && (this.oRe.DisableHumanIk = !1), (this.Jh?.GetComponent(114))?.SyncLinkGameplayAnimBlueprint(0)
    }
    Thy(t; s = !0)
    {
        var i = this.rRe?.LogicParams;
        i && (i.bHelpedAssistedWalk = t; i.bSkipEnterAssistedWalkAnim = t && !s; i.AssistedWalkAnimRate = 1; i.bInAssistedWalking = !1)
    }
    eQt(t)
    {
        this.Jh = t;
        this.Hte = t.GetComponent(3);
        this.Gce = t.GetComponent(50);
        this.oRe = t.GetComponent(192);
        this.TagComp = t.GetComponent(222);
        this.nHv = t.GetComponent(128)
    }
    Rhy()
    {
        this.V9v && (this.SetOnlyTag(this.TagComp; this.V9v, !1, "[AttachMove][AssistedWalk][Follower] StopMove"); this.V9v = 0)
    }
    Lhy()
    {
        this.Jh = void 0;
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.nHv = void 0;
        this.rRe = void 0;
        this.$9v = void 0
    }
    _Vv()
    {
        return AssistedWalkUtils_1.AssistedWalkUtils.ArePartnerComponentsAlive([this.nHv;
this.Gce;
this.oRe;
this.TagComp], "[AttachMove][AssistedWalk][Follower] 兄弟组件已销毁，跳过状态恢复"; this.Hte)
    }
}
exports.AssistedWalkFollowerLogic = AssistedWalkFollowerLogic;
//# sourceMappingURL=AssistedWalkLogic.js.map
