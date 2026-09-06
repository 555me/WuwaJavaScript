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
        this.gsy = void 0;
        this.rRe = void 0;
        this.Jny = 0;
        this.cz = Vector_1.Vector.Create();
        this.YZv = 0;
        this.zZv = !1;
        this.mxy = !1;
        this.gxy = void 0;
        this.fxy = void 0;
        this.Cxy = void 0;
        this.pxy = void 0;
        this.isy = !1;
        this.rsy = 0;
        this.osy = Vector_1.Vector.Create();
        this.vxy = !1;
        this.nsy = Vector_1.Vector.Create();
        this.PuS = 0;
        this.AuS = void 0;
        this.DuS = Vector_1.Vector.Create();
        this.UuS = Transform_1.Transform.Create();
        this.xuS = Transform_1.Transform.Create();
        this.BuS = Transform_1.Transform.Create();
        this.kuS = Transform_1.Transform.Create();
        this.ssy = void 0;
        this.asy = 0;
        this.hsy = Vector_1.Vector.Create();
        this.yxy = 0
    }
    StopMove()
    {
        var t = this.ExitCallback;
        this.ExitCallback = void 0;
        this.InState ? (this.Hte?.ClearInput(); this.Hte?.Actor?.SetAnimRootMotionTranslationScale(1); this.QZv() && (this.Sxy(); this.WZv(!1)); this.rRe = void 0, AssistedWalkUtils_1.AssistedWalkUtils.RestoreSightLockMode(this.Hte; this.yxy); this.Mxy(); this.RemoveTags(this.TagComp; this.Params?.LeaderGameplayTagList); this.Exy(); this._sy(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk][Leader] StopMove", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()]), super.StopMove()) : this.Mxy();
        this.Ixy(), t?.()
    }
    StartLeaderAssistedWalkWithData(t, s, i; e = !0)
    {
        this.InState && this.StopMove();
        this.eQt(t);
        this.Gce && this.oRe ? (this.PrepareAttachMove(t, s, i); this.Params = new AssistedWalkDefine_1.AssistedWalkParams(s); this.Hte?.ClearInput(); this.rRe = this.oRe.MainAnimInstance; this.WZv(!0, e); this.Jny = -1927401105; this.SetOnlyTag(this.TagComp; this.Jny, !0, "[AttachMove][AssistedWalk][Leader] Start"); this.AddTags(this.TagComp; this.Params.LeaderGameplayTagList); this.Gce.SetMaxSpeed(this.Params.BaseMoveSpeed); this.YZv = 0; this.zZv = !1; this.mxy = !1; this.Txy(); this.yxy = AssistedWalkUtils_1.AssistedWalkUtils.SaveAndDisableSightLockMode(this.Hte), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk][Leader] StartMove", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Leader] Start 组件无效", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    UpdateMove(t)
    {
        this.InState && (this.Gce && this.oRe && this.Hte ? (this.Rxy(t); this.lsy(t); this.KZv()) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Leader] UpdateMove 组件无效", ["PbDataId";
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
        this.wxy();
        this.Hte.Actor.SetAnimRootMotionTranslationScale(0)
    }
    EnterAssistedWalkIdle()
    {
        this.Lxy();
        this.Hte.Actor.SetAnimRootMotionTranslationScale(1)
    }
    EnterAssistedWalking()
    {
        this.InState && (this.mxy = !0)
    }
    LeftAssistedWalking()
    {
        this.InState && (this.mxy = !1; this.zZv = !1)
    }
    Rxy(t)
    {
        var t = t * BattleUiDefine_1.SECOND_TO_MILLISECOND;
        t = Math.min(t * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation, TEN_MS) * MILLISECOND_TO_SECOND;
        s = (this.Hte.SetOverrideTurnSpeed(this.bxy.LeaderTurnSpeed); this.YZv = 0; this.Hte.ActorForwardProxy);
        this.oRe.ShellAnimInstance?.HasKuroRootMotionAnim() || (this.Hte.InputDirectProxy.SizeSquared2D() > MathUtils_1.MathUtils.SmallNumber ? (this.zZv = !0; this.JZv(s, t, "[AttachMove][AssistedWalk][Leader] Move")) : this.mxy && this.zZv && this.JZv(s, t, "[AttachMove][AssistedWalk][Leader] HoldLastInput Move"))
    }
    JZv(t, s, i)
    {
        var e = this.bxy.BaseMoveSpeed;
        t = (this.cz.DeepCopy(t); this.cz.MultiplyEqual(s * e); this.Hte.ActorLocationProxy);
        e = t.Tuple[0];
        h = t.Tuple[1];
        i = (this.Gce.MoveCharacter(this.cz, s, i), t.Tuple[0] - e);
        e = t.Tuple[1] - h;
        this.YZv = Math.sqrt(i * i + e * e) / s
    }
    Sxy()
    {
        this.Gce && (this.Gce.ResetMaxSpeed(void 0); this.Gce.ResetTurnRate())
    }
    wxy()
    {
        this.Pxy("StartAssistedWalk") && (this.isy = !0; this.rsy = 0; this.vxy = !1; this.osy.DeepCopy(this.Hte.ActorLocationProxy); this.PuS = this.Cxy.ActorLocationProxy.Tuple[2]; this.AuS = new UE.FName(this.bxy.AttachSocket), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] StartAssistedWalk: 开始 Leader 位置修正", ["LeaderLoc";
this.Hte.ActorLocationProxy], ["FollowerLoc";
this.Cxy?.ActorLocationProxy])
    }
    Lxy()
    {
        var t, s, i;
        this.isy = !1;
        this.Pxy("EnterAssistedWalkIdle") && (t = this.fxy; s = this.Cxy; i = this.Hte, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 前", ["LeaderLoc", i.ActorLocationProxy], ["FollowerLoc", s?.ActorLocationProxy]); this.gxy = new AttachMoveDefine_1.FollowerAttachHelper; this.gxy.Init(t); this.gxy.AttachToLeader(i; this.bxy.AttachSocket; this.bxy.AttachTransform) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 后", ["LeaderLoc", i.ActorLocationProxy], ["FollowerLoc", s?.ActorLocationProxy]); this.usy(i, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: 碰撞扩展后", ["LeaderLoc", i.ActorLocationProxy], ["FollowerLoc", s?.ActorLocationProxy]); this.Dxy(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 完成")) : (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Leader] EnterAssistedWalkIdle: Attach 失败，终止搀扶"); this.gxy = void 0; this.Dxy(); this.Axy()))
    }
    lsy(t)
    {
        var s, i, e;
        this.isy && (this.Hte && this.Cxy ? (s = AttachMoveUtils_1.AttachMoveUtils.PreviewLeaderTransform(this.Hte; this.Cxy; this.bxy.AttachSocket; this.bxy.AttachTransform)) && (s = s.Transform.GetLocation(); this.rsy += t; i = LEADER_CORRECTION_DURATION_MS * MILLISECOND_TO_SECOND; i = Math.min(this.rsy / i, 1); e = this.Hte.ActorLocationProxy; this.nsy.DeepCopy(s); this.nsy.SubtractionEqual(this.osy); this.nsy.MultiplyEqual(i); this.nsy.AdditionEqual(this.osy); this.nsy.Tuple[2] = e.Tuple[2]; this.nsy.SubtractionEqual(e); this.nsy.IsNearlyZero() || (this.cz.DeepCopy(this.nsy); this.Gce.MoveCharacter(this.cz, t, "[AttachMove][AssistedWalk][Leader] PosCorrection")); this.GuS(i), 1 <= i) && !this.vxy && (this.vxy = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] Leader 位置修正完成", ["StartLoc";
this.osy], ["TargetLoc", s], ["LeaderLoc";
this.Hte.ActorLocationProxy], ["FollowerLoc";
this.Cxy.ActorLocationProxy]) : this.isy = !1)
    }
    GuS(t)
    {
        var s, i;
        this.Hte?.Actor?.Mesh?.IsValid() && this.Cxy && (i = this.AuS) && (this.UuS.FromUeTransform(this.Hte.Actor.Mesh.D_GetSocketTransform(i, 1)); this.xuS.FromUeTransform(this.Hte.ActorTransform); this.UuS.ComposeTransforms(this.xuS; this.BuS); this.bxy.AttachTransform.ComposeTransforms(this.BuS; this.kuS); i = this.kuS.GetLocation().Z; s = this.Cxy.ActorLocationProxy; i = MathUtils_1.MathUtils.Lerp(this.PuS, i, t), Math.abs(s.Tuple[2] - i) <= MathUtils_1.MathUtils.SmallNumber || (this.DuS.DeepCopy(s); this.DuS.Tuple[2] = i; this.Cxy.SetActorLocation(this.DuS.ToUeVector(), "[AttachMove][AssistedWalk][Follower] PreAttachZCorrection", !1)))
    }
    Pxy(t)
    {
        var s = !(!this.fxy || !this.Cxy);
        return this.Uxy() ? (s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] 获取 Follower 上下文", ["Context", t], ["LeaderEntityId";
this.TagComp?.Entity.Id ?? 0], ["FollowerEntityId";
this.fxy?.Id ?? 0]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[AttachMove][AssistedWalk][Leader] 获取 Follower 上下文失败", ["Context", t], ["LeaderEntityId";
this.TagComp?.Entity.Id ?? 0]), !1)
    }
    xxy()
    {
        var t;
        !this.pxy && this.fxy && (t = this.fxy.GetComponent(195); this.pxy = t?.MainAnimInstance)
    }
    Uxy()
    {
        if (!this.fxy || !this.Cxy)
        {
            var t = this.TagComp?.Entity.Id ?? 0,
                t;
            s = (t = AttachMoveUtils_1.AttachMoveUtils.GetRelationByEntityId(t)?.FollowerActor?.Entity)?.GetComponent(3);
            if (!t || !s) return !1;
            this.fxy = t;
            this.Cxy = s
        }
        return this.xxy(), !0
    }
    Bxy()
    {
        this.Uxy()
    }
    Axy()
    {
        var t = this.TagComp?.Entity.Id ?? 0;
        AttachMoveUtils_1.AttachMoveUtils.GetRelationByEntityId(t)?.StopFn?.()
    }
    Dxy()
    {
        this.Hte?.Entity?.GetComponent(32)?.AddCustomSetPlayerControl(!1)
    }
    Exy()
    {
        this.gxy?.DetachFromLeader();
        this.gxy = void 0
    }
    Txy()
    {
        this.gxy = void 0;
        this.fxy = void 0;
        this.Cxy = void 0;
        this.pxy = void 0;
        this.isy = !1;
        this.rsy = 0;
        this.vxy = !1;
        this.PuS = 0;
        this.AuS = void 0;
        this.ssy = void 0;
        this.asy = 0;
        this.hsy.Reset()
    }
    usy(t, s)
    {
        var i, e, h, a;
        s = s.GetComponent(3);
        s && t.Actor?.CapsuleComponent?.IsValid() && (i = t.ScaledRadius; e = s.ScaledRadius; h = t.ActorLocationProxy; s = s.ActorLocationProxy, (a = this.nsy).DeepCopy(s), a.SubtractionEqual(h), a.Tuple[2] = 0, (s = a.Size2D()) < MathUtils_1.MathUtils.SmallNumber || (a.MultiplyEqual(i / s), t.ActorQuatProxy.UnRotateVector(a; this.hsy), a.AdditionEqual(h); t.SetActorLocationAndRotationExceptMesh(a.ToUeVector(), t.ActorRotation, "AssistedWalk.CapsuleExpand", !0); this.asy = i, (this.ssy = t).SetRadiusAndHalfHeight(i + e, t.ScaledHalfHeight, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] ApplyLeaderCapsuleExpansion", ["OriginalRadius", i], ["ExpandedRadius", i + e])))
    }
    _sy()
    {
        var t;
        s = this.ssy;
        s?.Actor?.IsValid() ? (t = this.nsy, s.ActorQuatProxy.RotateVector(this.hsy, t), t.MultiplyEqual(-1), t.AdditionEqual(s.ActorLocationProxy); s.SetActorLocationAndRotationExceptMesh(t.ToUeVector(), s.ActorRotation, "AssistedWalk.CapsuleRestore", !1); s.SetRadiusAndHalfHeight(this.asy, s.HalfHeight, !1); this.ssy = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk][Leader] RestoreLeaderCapsule 完成", ["OriginalRadius";
this.asy])) : this.ssy = void 0
    }
    WZv(t; s = !0)
    {
        var i = this.rRe?.LogicParams;
        i && (i.bHelpedAssistedWalk = !1; i.bSkipEnterAssistedWalkAnim = t && !s; i.AssistedWalkAnimRate = t ? this.XZv() : this.bxy.AnimSpeedRateRange.X; i.bInAssistedWalking = !1)
    }
    KZv()
    {
        var t = this.XZv();
        s = this.kxy();
        i = this.rRe?.LogicParams;
        i = (i && (i.AssistedWalkAnimRate = t; i.bInAssistedWalking = s); this.Bxy(); this.pxy?.LogicParams);
        i && (i.AssistedWalkAnimRate = t; i.bInAssistedWalking = s)
    }
    XZv()
    {
        var t = this.bxy;
        s = t.AnimSpeedRateRange;
        return !this.InState || t.BaseMoveSpeed <= MathUtils_1.MathUtils.SmallNumber ? s.X : (t = this.YZv / t.BaseMoveSpeed, MathUtils_1.MathUtils.Clamp(t, s.X, s.Y))
    }
    kxy()
    {
        return !(!this.InState || !this.Hte) && this.Hte.InputDirectProxy.SizeSquared2D() > MathUtils_1.MathUtils.SmallNumber
    }
    get bxy()
    {
        return this.Params ?? AssistedWalkDefine_1.AssistedWalkParams.Default
    }
    eQt(t)
    {
        this.Hte = t.GetComponent(3);
        this.Gce = t.GetComponent(50);
        this.oRe = t.GetComponent(195);
        this.TagComp = t.GetComponent(225);
        this.gsy = t.GetComponent(130)
    }
    Mxy()
    {
        this.Jny && (this.SetOnlyTag(this.TagComp; this.Jny, !1, "[AttachMove][AssistedWalk][Leader] StopMove"); this.Jny = 0)
    }
    Ixy()
    {
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.gsy = void 0;
        this.rRe = void 0;
        this.mxy = !1;
        this.YZv = 0;
        this.zZv = !1;
        this.Txy()
    }
    QZv()
    {
        return AssistedWalkUtils_1.AssistedWalkUtils.ArePartnerComponentsAlive([this.gsy;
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
        this.gsy = void 0;
        this.rRe = void 0;
        this.Jny = 0;
        this.tsy = void 0;
        this.yxy = 0
    }
    IsMoving()
    {
        return this.InState
    }
    StopMove()
    {
        var t = this.ExitCallback;
        this.ExitCallback = void 0;
        this.InState ? (this.Hte?.ClearInput(); this.QZv() && (this.Gxy(); this.qxy(!1)); this.rRe = void 0, AssistedWalkUtils_1.AssistedWalkUtils.RestoreSightLockMode(this.Hte; this.yxy); this.tsy?.AddCustomSetPlayerControl(!1); this.tsy = void 0; this.Oxy(), super.StopMove()) : this.Oxy();
        this.Fxy(), t?.()
    }
    Dispose()
    {
        this.StopMove()
    }
    StartHelpedAssistedWalkWithData(t, s, i, e; h = !0)
    {
        this.InState && this.StopMove();
        this.eQt(t);
        this.Gce && this.oRe ? (this.PrepareAttachMove(t, i, e); this.InState && (this.Params = new AssistedWalkDefine_1.AssistedWalkParams(i); this.AddTags(this.TagComp; this.Params.GameplayTagList); this.rRe = this.oRe.MainAnimInstance; this.qxy(!0, h); this.Nxy(s); this.tsy = s.Entity?.GetComponent(32); this.Jny = -858298765; this.SetOnlyTag(this.TagComp; this.Jny, !0, "[AttachMove][AssistedWalk][Follower] Start"); this.yxy = AssistedWalkUtils_1.AssistedWalkUtils.SaveAndDisableSightLockMode(this.Hte), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk][Follower] StartMove", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Follower] Start 组件无效", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    Nxy(t)
    {
        t ? (this.Hte?.MoveComp?.MoveController.EnableAutoSync(ASYNC_INTERVAL); this.Gce.IsRegionMoveMode = !0; this.oRe.DisableHumanIk = !0; this.Jh.GetComponent(116)?.SyncLinkGameplayAnimBlueprint(6)) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk][Follower] ApplyFollowerEnterState 缺少 Leader", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    Gxy()
    {
        this.Hte?.MoveComp?.MoveController.DisableAutoSync();
        this.Gce && (this.Gce.IsRegionMoveMode = !1);
        this.oRe && (this.oRe.DisableHumanIk = !1), (this.Jh?.GetComponent(116))?.SyncLinkGameplayAnimBlueprint(0)
    }
    qxy(t; s = !0)
    {
        var i = this.rRe?.LogicParams;
        i && (i.bHelpedAssistedWalk = t; i.bSkipEnterAssistedWalkAnim = t && !s; i.AssistedWalkAnimRate = 1; i.bInAssistedWalking = !1)
    }
    eQt(t)
    {
        this.Jh = t;
        this.Hte = t.GetComponent(3);
        this.Gce = t.GetComponent(50);
        this.oRe = t.GetComponent(195);
        this.TagComp = t.GetComponent(225);
        this.gsy = t.GetComponent(130)
    }
    Oxy()
    {
        this.Jny && (this.SetOnlyTag(this.TagComp; this.Jny, !1, "[AttachMove][AssistedWalk][Follower] StopMove"); this.Jny = 0)
    }
    Fxy()
    {
        this.Jh = void 0;
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.gsy = void 0;
        this.rRe = void 0;
        this.tsy = void 0
    }
    QZv()
    {
        return AssistedWalkUtils_1.AssistedWalkUtils.ArePartnerComponentsAlive([this.gsy;
this.Gce;
this.oRe;
this.TagComp], "[AttachMove][AssistedWalk][Follower] 兄弟组件已销毁，跳过状态恢复"; this.Hte)
    }
}
exports.AssistedWalkFollowerLogic = AssistedWalkFollowerLogic;
//# sourceMappingURL=AssistedWalkLogic.js.map
