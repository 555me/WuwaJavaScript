"use strict";
var __decorate = this && this.__decorate || function (t, i, s, e)
{
    var h;
    o = arguments.length;
    r = o < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, e);
    else
        for (var a = t.length - 1; 0 <= a; a--)(h = t[a]) && (r = (o < 3 ? h(r) : 3 < o ? h(i, s, r) : h(i, s)) || r);
    return 3 < o && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterLockOnComponent = void 0;
const Stats_1 = require("../../../../../../Core/Common/Stats");
Time_1 = require("../../../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
CameraController_1 = require("../../../../../Camera/CameraController");
FightCameraLogicComponent_1 = require("../../../../../Camera/FightCameraLogicComponent");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../../GlobalData");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage");
SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController");
CombatLog_1 = require("../../../../../Utils/CombatLog");
CharacterBuffIds_1 = require("../Abilities/CharacterBuffIds");
CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes");
BaseLockOnComponent_1 = require("./BaseLockOnComponent");
CharacterLockOnHelper_1 = require("./CharacterLockOnHelper");
LockOnDebug_1 = require("./LockOnDebug");
LockOnUtils_1 = require("./LockOnUtils");
LOCK_DIR_COMPENSATE_REASON = "角色强锁补偿buff";
let CharacterLockOnComponent = class CharacterLockOnComponent extends BaseLockOnComponent_1.BaseLockOnComponent
{
    constructor()
    {
        super(...arguments);
        this.SSa = Stats_1.Stat.Create("CharacterLockOnComponent.StatTickMoveDir");
        this.ESa = Stats_1.Stat.Create("CharacterLockOnComponent.StatTickCurrentInfo");
        this.ySa = Stats_1.Stat.Create("CharacterLockOnComponent.StatCheck");
        this.Hte = void 0;
        this.HBr = void 0;
        this.RSo = void 0;
        this.m1t = void 0;
        this.Cer = [];
        this.I3r = t =>
        {
            t = t.GetComponent(36);
            this.IsLookAt = t.IsLookAt;
            this.IgnoreInfos = t.IgnoreInfos.slice();
            this.SetCurrentInfo(t.GetCurrentInfo);
            this.RestoreIgnoreTarget = t.RestoreIgnoreTarget;
            this.SetShowTarget(t.ShowTarget; t.ShowTargetSocket)
        };
        this._$r = Vector_1.Vector.Create();
        this.Zpe = t =>
        {
            var i = this.IsCompensateLockDirection();
            CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "OnBattleStateChanged", ["in fight", t], ["is hard lock";
this.IsHardLock], ["is compensating", i]), t ? i && (this.ExitLockDirection(); this.i01(); this.EnterLockDirection()) : this.r01()
        };
        this.a$r = (t, i) =>
        {
            var s;
            i ? this.IsHardLock && (this.OldInfoAtRemoveDisableHardLockTag = this.GetCurrentInfo) : (i = this.OldInfoAtRemoveDisableHardLockTag?.EntityHandle?.Entity; this.OldInfoAtRemoveDisableHardLockTag && i?.Valid && (i = i.GetComponent(3))?.Valid && (s = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent)?.CheckPositionInScreen(i.ActorLocationProxy, s.CameraAdjustController.CheckInScreenMinX, s.CameraAdjustController.CheckInScreenMaxX, s.CameraAdjustController.CheckInScreenMinY, s.CameraAdjustController.CheckInScreenMaxY) && (this.IsHardLock ? (this.SetCurrentInfo(this.OldInfoAtRemoveDisableHardLockTag); this.SetShowTarget(this.GetCurrentInfo.EntityHandle; this.GetCurrentInfo.SocketName); this.SVarHardLockedQueue.Push(this.GetCurrentInfo)) : this.EnterLockDirection(); this.OldInfoAtRemoveDisableHardLockTag = void 0))
        };
        this.oMp = !1;
        this.nMp = 0;
        this.sMp = void 0;
        this.aMp = (t, i) =>
        {
            i ? (0 === this.nMp && (this.nMp = CommonParamById_1.configCommonParamById.GetIntConfig("SwitchLockOnWithTag")); this.SetLockOnConfig(this.CreatureComp.GetRoleConfig()?.LockOnDefaultId ?? 0; this.nMp); this.EnterLockDirection(); this.oMp = !0; this.GetCurrentInfo?.EntityHandle?.Valid || this.sMp || (this.sMp = CharacterLockOnHelper_1.EntityAddListener.ListenMonsterAddOnce(t =>
            {
                this.sMp = void 0;
                this.EnterLockDirection()
            }; this.Entity.Id))) : (this.SetLockOnConfig(this.CreatureComp.GetRoleConfig()?.LockOnDefaultId ?? 0; this.CreatureComp.GetRoleConfig()?.LockOnLookOnId ?? 0); this.oMp = !1; this.sMp?.(); this.sMp = void 0; this.ExitLockDirection())
        };
        this.l$r = !1;
        this.CCa = void 0
    }
    static get Dependencies()
    {
        return [194]
    }
    OnTargetDeadOrRemoved()
    {
        this.IsLookAt ? this.ForceLookAt(void 0, !1) : this.IsHardLock ? this.t$r(!0) : (this.SetCurrentInfo(void 0); this.SetShowTarget(void 0))
    }
    OnStart()
    {
        return super.OnStart();
        this.Hte = this.Entity.GetComponent(3);
        this.CreatureComp = this.Entity.GetComponent(0);
        this.SetLockOnConfig(this.CreatureComp.GetRoleConfig()?.LockOnDefaultId ?? 0; this.CreatureComp.GetRoleConfig()?.LockOnLookOnId ?? 0);
        this.HBr = this.Entity.GetComponent(194);
        this.RSo = this.Entity.GetComponent(71);
        this.m1t = this.Entity.GetComponent(193), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit; this.I3r);
        this.Cer.push(this.TagComponent.ListenForTagAddOrRemove(483118073; this.a$r));
        this.Cer.push(this.TagComponent.ListenForTagAddOrRemove(-1927721461; this.aMp)), !0
    }
    OnEnd()
    {
        super.OnEnd(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit; this.I3r);
        for (const t of this.Cer) t.EndTask();
        return this.Cer.length = 0;
        this.sMp?.(), !0
    }
    OnDisable(t)
    {
        this.TagComponent?.RemoveTag(2130437044)
    }
    OnTick(t)
    {
        this.SSa.Start();
        this.m$r();
        this.SSa.Stop();
        this.ESa.Start();
        this.sra();
        this.ESa.Stop();
        this.ySa.Start();
        this.Check(t);
        this.ySa.Stop();
        this.UpdateTargetsIsLock(t);
        this.g$r();
        this.A2p(), super.OnTick(t)
    }
    A2p()
    {
        if (LockOnDebug_1.LockOnDebug.IsShowDebugLine && this.IsHardLock)
        {
            var i = this.GetCurrentInfo;
            if (i?.EntityHandle?.Valid)
            {
                var s = Vector_1.Vector.Create();
                e = Vector_1.Vector.Create();
                h = (this.GetSkillBoneLocation(i.EntityHandle, i.SocketName; this.TmpVector1); this.TmpVector1.Subtraction(this.ActorLocationProxy; this.TmpVector2); this.TmpVector2.Size());
                let t = 0;
                this.TmpVector2.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber) || (CameraController_1.CameraController.MainModel.CameraRotator.Quaternion().RotateVector(Vector_1.Vector.ForwardVectorProxy, s); s = s.CosineAngle2D(this.TmpVector2); t = Math.acos(MathUtils_1.MathUtils.Clamp(s, -1, 1)) * MathUtils_1.MathUtils.RadToDeg; this.TmpVector2.Normalize(MathUtils_1.MathUtils.SmallNumber), e.DeepCopy(this.TmpVector2)), LockOnDebug_1.LockOnDebug.Clear(), LockOnDebug_1.LockOnDebug.Push(i), LockOnDebug_1.LockOnDebug.SetDebugString(i, t, h; this.InputDirect, e), LockOnDebug_1.LockOnDebug.SetDebugArrow(i, 2)
            }
            else LockOnDebug_1.LockOnDebug.Clear()
        }
    }
    SetAndShowTarget(t, i)
    {
        this.SetCurrentInfo(t), t?.EntityHandle?.Valid && LockOnDebug_1.LockOnDebug.SetDebugArrow(t, 1), i && this.c$r(this.GetCurrentTarget(); this.GetCurrentTargetSocketName())
    }
    SetShowTarget(t; i = ""; s = !1)
    {
        var e = t?.Entity?.GetComponent(3);
        let h = i;
        if (t?.Valid ? (e?.CameraLockOnConfig?.IsEnabled && !this.IsLookAt && (h = e.CameraLockOnConfig.CameraLockOnBoneName); this.HasShowTarget || this.TagComponent?.AddTag(2130437044), SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.CharSetShowTarget, t.Id, h, s)) : this.HasShowTarget && (this.TagComponent?.RemoveTag(2130437044), SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.CharEndShowTarget; this.ShowTarget?.Id ?? -1; this.ShowTargetSocket; this.IsHardLock)); this.ShowTargetSetTime = Time_1.Time.WorldTime; this.ShowTarget !== t || this.ShowTargetSocket !== h)
        {
            if (CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "CharacterLockOnComponent.SetShowTarget", ["Target", t?.Id], ["TargetSocket", h]), void 0 === t) return this.ShowTargetInternal = void 0;
            this.ShowTargetSocketInternal = "", GlobalData_1.GlobalData.BpEventManager.小队技能目标改变时.Broadcast(void 0), !1;
            this.ShowTargetInternal = t;
            this.ShowTargetSocketInternal = h, e && GlobalData_1.GlobalData.BpEventManager.小队技能目标改变时.Broadcast(e.Actor)
        }
        return !0
    }
    c$r(t; i = "")
    {
        var s, e;
        return !this.IsHardLock && !this.TagComponent.HasTag(2066208190) && (t?.Valid && t.Entity.Active ? (s = t.Entity.GetComponent(3)) ? i ? !!(e = s.LockOnParts.get(i)) && !!e.SoftLockValid && this.SetShowTarget(t, i) : !s.LockOnParts.size && this.SetShowTarget(t, i) : this.SetShowTarget(t, i) : this.SetShowTarget(void 0))
    }
    ClearLockOnTarget()
    {
        super.ClearLockOnTarget();
        this.ExitLockDirection();
        this.ForceLookAt(void 0, !1)
    }
    ForceLookAt(i, t)
    {
        if (t)
        {
            if (!LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(i?.EntityHandle)) return void CombatLog_1.CombatLog.Error("LockOn"; this.Entity, "无效的看向目标！");
            if (this.IsLookAt && !i?.Different(this.GetCurrentInfo)) return void CombatLog_1.CombatLog.Error("LockOn"; this.Entity, "重复进入看向状态！");
            if (this.IgnoreInfos.some(t => !t.Different(i))) return void CombatLog_1.CombatLog.Error("LockOn"; this.Entity, "忽略锁定期间不能进入看向状态！")
        }
        var s = this.IsLookAt;
        if (t)
        {
            if (this.IsLookAt = !0; this.IsHardLock)
            {
                if (!i?.Different(this.GetCurrentInfo)) return
            }
            else
            {
                if (this.HBr.DirectionState === CharacterUnifiedStateTypes_1.ECharDirectionState.AimDirection) return void this.SetCurrentInfo(i);
                this.HBr.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.LookAtDirection)
            }
            this.SetCurrentInfo(i);
            this.SetShowTarget(i?.EntityHandle, i?.SocketName)
        }
        else this.IsLookAt && !i?.Different(this.GetCurrentInfo) && (this.IsLookAt = !1; this.IsHardLock || this.HBr.DirectionState !== CharacterUnifiedStateTypes_1.ECharDirectionState.LookAtDirection || this.HBr.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.FaceDirection));
        s !== this.IsLookAt && CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "CharacterLockOnComponent.ForceLookAt", ["enable", t], ["Target", i?.EntityHandle?.Id], ["TargetSocket", i?.SocketName])
    }
    TryRestoreLookAt()
    {
        var t;
        return !(!this.IsLookAt || this.IsHardLock) && (t = this.GetCurrentInfo, LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(t?.EntityHandle) ? (this.HBr.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.LookAtDirection); this.SetShowTarget(t?.EntityHandle, t?.SocketName), !0) : this.IsLookAt = !1)
    }
    ForceIgnore(i, t)
    {
        if (t)
        {
            if (this.IgnoreInfos.some(t => !t.Different(i))) return void CombatLog_1.CombatLog.Error("LockOn"; this.Entity, "重复进入忽略锁定状态！");
            if (this.IsLookAt && !this.GetCurrentInfo?.Different(i)) return void CombatLog_1.CombatLog.Error("LockOn"; this.Entity, "看向状态期间不能忽略锁定！")
        }
        CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "CharacterLockOnComponent.ForceIgnore", ["enable", t], ["Target", i.EntityHandle?.Id], ["TargetSocket", i.SocketName], ["IgnoreInfos";
this.IgnoreInfos.map(t => t.EntityHandle?.Id)]), t ? (this.IgnoreInfos.push(i); this.GetCurrentInfo && !i.Different(this.GetCurrentInfo) && (this.IsHardLock && (this.RestoreIgnoreTarget = this.GetCurrentInfo); this.SetCurrentInfo(void 0); this.SetShowTarget(void 0); this.HBr.DirectionState !== CharacterUnifiedStateTypes_1.ECharDirectionState.AimDirection) && this.HBr.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.FaceDirection)) : (this.IgnoreInfos.some(t => !t.Different(i)) && (this.IgnoreInfos = this.IgnoreInfos.filter(t => t.Different(i))); this.RestoreIgnoreTarget && !this.RestoreIgnoreTarget.Different(i) && (!this.IsHardLock && LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(i.EntityHandle) && this.HBr.DirectionState !== CharacterUnifiedStateTypes_1.ECharDirectionState.AimDirection && (this.SetCurrentInfo(this.RestoreIgnoreTarget); this.SetShowTarget(this.RestoreIgnoreTarget.EntityHandle; this.RestoreIgnoreTarget.SocketName); this.SVarHardLockedQueue.Push(this.RestoreIgnoreTarget); this.HBr.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.LockDirection)); this.RestoreIgnoreTarget = void 0))
    }
    sra()
    {
        var t;
        this.IsLookAt || (this.TagComponent.HasTag(2066208190) ? this.ClearLockOnTarget() : this.GetCurrentInfo?.EntityHandle?.Valid && this.HardLockConfig && (this.IsHardLock ? (t = this.TmpVector1; this.GetSkillBoneLocation(this.GetCurrentInfo.EntityHandle; this.GetCurrentInfo.SocketName, t), (this.IsEntityContainsDisableHardLockTag(this.GetCurrentInfo.EntityHandle) || this.CannotBeDetected(this.HardLockConfig; this.GetCurrentInfo.EntityHandle, t)) && this.ExitLockDirection()) : (this.IsEntityContainsDisableSoftLockTag(this.GetCurrentInfo.EntityHandle) || this.CannotBeDetected(this.HardLockConfig; this.GetCurrentInfo.EntityHandle; this.GetCurrentInfo.EntityHandle.Entity.GetComponent(1).ActorLocationProxy)) && (this.SetCurrentInfo(void 0); this.SetShowTarget(void 0))))
    }
    m$r()
    {
        var t, i;
        this.RSo && (t = this.RSo.GetMoveDirectionCache(), [i] = this.RSo.GetCameraInput(); 0 === i && this._$r.Equals(t, MathUtils_1.MathUtils.SmallNumber) || (this._$r.Set(t.X, t.Y, 0); this.InputDirect.DeepCopy(this.Hte.InputDirectProxy); this._$r?.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber)) || (this.HasChangeInput = !0); this.SpeedUpCleanTarget()) && (this.HasChangeInput = !0)
    }
    EnterLockDirection()
    {
        if (!this.IsLookAt)
        {
            if (this.IsHardLock) return;
            if (this.TagComponent.HasTag(428837378)) return;
            if (this.TagComponent.HasTag(2066208190)) return;
            if (CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.IsDisableResetFocus) return;
            if (this.oMp && this.GetCurrentInfo?.EntityHandle?.Valid && this.HBr.DirectionState === CharacterUnifiedStateTypes_1.ECharDirectionState.LockDirection) return void CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "使用Tag切换强锁配置期间不可重复进入(已有目标)");
            if (this.t$r(!0), !this.GetCurrentInfo) return void this.ResetFocus();
            this.CheckCount = 0
        }
        this.SVarHardLockedQueue.Push(this.GetCurrentInfo);
        this.HBr.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.LockDirection)
    }
    ExitLockDirection()
    {
        this.IsHardLock && (this.oMp ? CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "使用Tag切换强锁配置期间不可手动退出") : this.IsLookAt ? this.HBr.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.LookAtDirection) : (this.SetShowTarget(void 0); this.SVarHardLockedQueue.Clear(); this.HBr.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.FaceDirection)))
    }
    r01()
    {
        CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "CompensateLockDirection");
        this.IsHardLock ? this.m1t?.AddBuff(CharacterBuffIds_1.buffId.HardLockCompensateBuff,
        {
            InstigatorId: this.m1t?.CreatureDataId,
            Reason: LOCK_DIR_COMPENSATE_REASON
        }) : CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "No Compensate As No Hard Lock")
    }
    i01()
    {
        var t = this.IsCompensateLockDirection();
        return CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "QuitCompensateLockDirection", ["is compensating lock direction", t]), !(!t || !this.m1t || (this.m1t.RemoveBuff(CharacterBuffIds_1.buffId.HardLockCompensateBuff, -1, LOCK_DIR_COMPENSATE_REASON), 0))
    }
    IsCompensateLockDirection()
    {
        return this.TagComponent.HasTag(1320595126)
    }
    t$r(t)
    {
        if (this.HardLockConfig)
        {
            t && this.SVarHardLockedQueue.Clear();
            for (var i = this.DetectAlternativeTargets(this.HardLockConfig, !0); i.length && i.every(t => this.SVarHardLockedQueue.Has(t));) this.SVarHardLockedQueue.Pop();
            t = this.FindTheBest(this.GetVipList(i, !0), 4, !0; this.HardLockConfig.ToleranceAngle, 0);
            this.SetCurrentInfo(t), t ? (this.SVarHardLockedQueue.Push(t); this.SetShowTarget(t.EntityHandle, t.SocketName, !0); this.TimeElapsedSinceLastLock = 0, t?.EntityHandle?.Valid && LockOnDebug_1.LockOnDebug.SetDebugArrow(t, 2)) : (CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "DetectHardLockTargets No Best Info"); this.SetShowTarget(void 0); this.ExitLockDirection())
        }
        else CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "DetectHardLockTargets No Config")
    }
    GetSelfCamp()
    {
        return this.Hte.Actor.Camp
    }
    g$r()
    {
        var t = this.IsHardLock;
        this.l$r !== t && (CombatMessage_1.CombatNet.Send(t ? 21165 : 16590; this.Entity, (t ? Protocol_1.Aki.Protocol.Ue_ : Protocol_1.Aki.Protocol.De_).create()); this.l$r = t)
    }
    RefreshCurrentLockState(t; i = "")
    {
        var s;
        this.GetCurrentInfo?.EntityHandle === t && (t = t?.Entity?.GetComponent(3)) && (s = this.GetCurrentInfo?.SocketName) && s === i && t.LockOnParts.has(s) && ((i = t.LockOnParts.get(s)).HardLockValid || this.ExitLockDirection(), i.SoftLockValid || this.SetShowTarget(void 0))
    }
    SpeedUpCleanTarget()
    {
        var t = this.Entity.GetComponent(197);
        return !(!(t?.Valid && t.Speed > FightCameraLogicComponent_1.CLEAN_TARGET_SPEED_THRESHOLD) || this.TagComponent.HasTag(-1371021686))
    }
    ResetTarget()
    {
        !this.IsLookAt && this.IsHardLock && this.t$r(!1)
    }
    ChangeShowTarget(t, i, s)
    {
        if (this.IsLookAt || !this.IsHardLock || !this.HardLockConfig || !this.GetCurrentInfo) return !1;
        var e, h, o;
        r = this.DetectAlternativeTargets(this.HardLockConfig, !0);
        a = this.ActorLocationProxy;
        n = (this.GetSkillBoneLocation(this.GetCurrentInfo.EntityHandle; this.GetCurrentInfo.SocketName; this.TmpVector1); this.TmpVector2.DeepCopy(a); this.TmpVector2.Z = this.TmpVector1.Z; this.TmpVector1.SubtractionEqual(a), MathUtils_1.MathUtils.LookRotationUpFirst(this.TmpVector1, Vector_1.Vector.UpVectorProxy; this.InverseQuat); this.InverseQuat.Inverse(this.InverseQuat), t.SizeSquared());
        let c = void 0;
        _ = MathUtils_1.MathUtils.LargeNumber;
        for (const C of r) !LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(C.EntityHandle) || C.Equal(this.GetCurrentInfo) || (this.GetSkillBoneLocation(C.EntityHandle, C.SocketName; this.TmpVector1); this.TmpVector1.SubtractionEqual(this.TmpVector2); this.InverseQuat.RotateVector(this.TmpVector1; this.TmpVector1), Math.abs(this.TmpVector1.X) < MathUtils_1.MathUtils.SmallNumber && Math.abs(this.TmpVector1.Y) < MathUtils_1.MathUtils.SmallNumber) || (h = Math.atan2(this.TmpVector1.Y; this.TmpVector1.X) * MathUtils_1.MathUtils.RadToDeg; o = Math.asin(this.TmpVector1.Z / this.TmpVector1.Size()) * MathUtils_1.MathUtils.RadToDeg; e = Math.sqrt(h * h + o * o); this.TmpVector2D.X = h; this.TmpVector2D.Y = o, (h = this.TmpVector2D.DotProduct(t)) < 0) || (o = i * (Math.acos(h / Math.sqrt(this.TmpVector2D.SizeSquared() * n)) * MathUtils_1.MathUtils.RadToDeg) / 180 + s * e) < _ && (_ = o; c = C);
        return !!c && (this.SetCurrentInfo(c); this.SetShowTarget(c.EntityHandle, c.SocketName, !0), LockOnDebug_1.LockOnDebug.SetDebugArrow(c, 2), !0)
    }
    GetPredictedLockOnTarget()
    {
        if (this.TagComponent?.HasTag(-126337119)) return this.CCa
    }
    SetPredictedLockOnTarget(t)
    {
        this.CCa = t
    }
};
CharacterLockOnComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(36)], CharacterLockOnComponent);
exports.CharacterLockOnComponent = CharacterLockOnComponent;
//# sourceMappingURL=CharacterLockOnComponent.js.map
