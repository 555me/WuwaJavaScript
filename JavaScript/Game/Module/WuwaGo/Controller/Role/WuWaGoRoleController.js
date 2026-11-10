"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoRoleController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
ModelManager_1 = require("../../../../Manager/ModelManager");
WuWaGoRole_1 = require("../../Model/Role/WuWaGoRole");
WuWaGoUtil_1 = require("../../WuWaGoUtil");
ExecutableUnitBase_1 = require("../ExecutableUnitBase");
AttackCapability_1 = require("./Capability/AttackCapability");
HurtCapability_1 = require("./Capability/HurtCapability");
FORWARD_ANGLE_LIMIT_DEG = 45;
FORWARD_ALIGN_THRESHOLD_SQUARED = Math.cos(FORWARD_ANGLE_LIMIT_DEG * Math.PI / 180) ** 2;
class WuWaGoRoleController extends ExecutableUnitBase_1.ExecutableUnitBase
{
    constructor(t, i, e)
    {
        super();
        this.Role = t;
        this.GameData = i;
        this.GameMode = e;
        this.Attack = void 0;
        this.Hurt = void 0;
        this.Ad0 = Vector_1.Vector.Create();
        this.Ud0 = Vector_1.Vector.Create();
        this.Ik0 = void 0;
        this.Ok0 = void 0;
        this.Fk0 = (t, i, e) =>
        {
            this.Nk0(e, i)
        };
        this.Attack = new AttackCapability_1.AttackCapability(t);
        this.Hurt = new HurtCapability_1.HurtCapability(t)
    }
    get Id()
    {
        return this.Role.Id
    }
    get Type()
    {
        return this.Role.Type
    }
    async TakeAttack(t, i)
    {
        await this.Hurt.TakeAttack(t, i)
    }
    SyncRuntimePresentationAfterCoordinateChanged()
    {}
    HideAttackRangeEffect(t)
    {}
    ShowAttackRangeEffect(t)
    {}
    OnPlayIntroBegin()
    {}
    OnEnterRunning()
    {}
    OnRollbackRestore()
    {
        WuWaGoUtil_1.WuWaGoUtil.ResetRoleRootMotionState(this.Role, "RoleController.RollbackRestore")
    }
    OnCreate()
    {
        return this.Role.AddStandGridChangedListener(this.Fk0);
        this.Nk0(), !0
    }
    OnDestroy()
    {
        this.Role.RemoveStandGridChangedListener(this.Fk0);
        this.Vk0()
    }
    ShouldInterrupt()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel?.GameData.MainControlRole;
        return !t || t.IsDead
    }
    async TryAttackForward()
    {
        return this.Role.IsMonster ? this.TryAttackOnGrid(this.s0y(), !1) : this.TryAttackOnGrid(this.FindRoleFrontGrid(this.Role))
    }
    async TryAttackOnGrid(t; i = !0)
    {
        if (!t) return !1;
        var e = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId);
        if (!e) return !1;
        if (i && !e.IsBidirectionalLinkedTo(t)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "TryAttackOnGrid：自身与目标未双向连通，攻击被拒绝", ["attackerId";
this.Role.Id], ["attackerCoordinate";
this.Role.Coordinate.ToString()], ["targetCoordinate", t.Coordinate.ToString()]), !1;
        i = this.GetHostileRoleOnGrid(t);
        if (!i) return !1;
        e = this.GameMode.GetRoleController(i.Id);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "TryAttackOnGrid：目标 Controller 未注册", ["attackerId";
this.Role.Id], ["targetId", i.Id]), !1;
        if (!this.CanAttackTarget(i)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "TryAttackOnGrid：从正面攻击怪物被拒绝", ["attackerId";
this.Role.Id], ["targetId", i.Id]), !1;
        await this.OnBeforeAttack(t);
        i = this.Attack.Attack();
        return await i.HitOrFinished, await Promise.all([e.TakeAttack(!0), i.Finished]), !0
    }
    async OnBeforeAttack(t)
    {
        await Promise.resolve()
    }
    GetHostileRoleOnGrid(t)
    {
        if (t && t.IsOccupied)
        {
            var i = ModelManager_1.ModelManager.WuWaGoModel;
            if (i)
            {
                i = i.GetUnitById(t.OccupiedUnitId);
                if (i instanceof WuWaGoRole_1.WuWaGoRole && i !== this.Role && !i.IsDead && this.Role.IsMonster !== i.IsMonster) return i
            }
        }
    }
    CanAttackTarget(t)
    {
        return !t.IsMonster || !(t = this.FindRoleFrontGrid(t)) || t.Id !== this.Role.StandGridId
    }
    FindRoleFrontGrid(t; e = 1)
    {
        if (!(e < 1))
        {
            var r = ModelManager_1.ModelManager.WuWaGoModel;
            if (r)
            {
                var a = r.GetGridById(t.StandGridId);
                if (a && 0 !== a.LinkedDirections.length)
                {
                    t.Rotator.Quaternion().RotateVector(Vector_1.Vector.ForwardVectorProxy; this.Ad0);
                    let i = a;
                    for (let t = 0; t < e; t++)
                    {
                        var o = this.Bd0(i);
                        if (!o) return;
                        i.Coordinate.Addition(o; this.Ud0);
                        o = r.GetGrid(this.Ud0);
                        if (!o || !i.IsBidirectionalLinkedTo(o)) return;
                        i = o
                    }
                    return i
                }
            }
        }
    }
    s0y()
    {
        var t = this.a0y();
        return this.GetHostileRoleOnGrid(t) ? t : void 0
    }
    a0y()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel;
        i = t?.GetGridById(this.Role.StandGridId);
        if (t && i && (this.Role.Rotator.Quaternion().RotateVector(Vector_1.Vector.ForwardVectorProxy; this.Ad0), WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(this.Ad0), !this.Ad0.IsNearlyZero())) return i.Coordinate.Addition(this.Ad0; this.Ud0);
        t.GetGrid(this.Ud0)
    }
    Bd0(t)
    {
        var i = this.Ad0;
        let e = void 0;
        r = FORWARD_ALIGN_THRESHOLD_SQUARED;
        for (const s of t.LinkedDirections)
        {
            var a;
            o = i.DotProduct(s);
            o <= 0 || (a = s.SizeSquared()) <= 0 || (o = o * o / a) > r && (r = o; e = s)
        }
        return e
    }
    Hk0(t)
    {
        return this.Role.IsActorValid() ?
        {
            Unit: this.Role
        } : void 0
    }
    jk0(t)
    {
        this.HideAttackRangeEffect("WuWaGo.AttackRange.MovableFloor")
    }
    $k0(t)
    {
        this.Role.SetCoordinate(t.TargetCoordinate)
    }
    async Wk0(t)
    {
        this.SyncRuntimePresentationAfterCoordinateChanged();
        this.ShowAttackRangeEffect("WuWaGo.AttackRange.MovableFloor"), await Promise.resolve()
    }
    Nk0(t, i)
    {
        var e;
        t = t ?? ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId);
        this.Ik0 !== t && (e = this.Kk0(), (i ?? this.Ik0)?.UnregisterMoveParticipant(e); this.Ik0 = t; this.Ik0?.RegisterMoveParticipant(e))
    }
    Vk0()
    {
        this.Ik0?.UnregisterMoveParticipant(this.Kk0());
        this.Ik0 = void 0
    }
    Kk0()
    {
        return this.Ok0 ??=
        {
            ParticipantKey: "Role:" + this.Role.Id,
            MovedRoleId: this.Role.Id,
            CreateWorldMoveTarget: t => this.Hk0(t),
            BeforeGridMove: t =>
            {
                this.jk0(t)
            },
            CommitGridMove: t =>
            {
                this.$k0(t)
            },
            AfterGridMove: async t => this.Wk0(t)
        };
        this.Ok0
    }
}
exports.WuWaGoRoleController = WuWaGoRoleController;
//# sourceMappingURL=WuWaGoRoleController.js.map
