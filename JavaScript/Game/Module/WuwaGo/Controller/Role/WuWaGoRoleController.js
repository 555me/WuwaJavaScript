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
        this.Id0 = Vector_1.Vector.Create();
        this.Td0 = Vector_1.Vector.Create();
        this.HB0 = void 0;
        this.ok0 = void 0;
        this.nk0 = (t, i, e) =>
        {
            this.sk0(e, i)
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
        return this.Role.AddStandGridChangedListener(this.nk0);
        this.sk0(), !0
    }
    OnDestroy()
    {
        this.Role.RemoveStandGridChangedListener(this.nk0);
        this.ak0()
    }
    ShouldInterrupt()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel?.GameData.MainControlRole;
        return !t || t.IsDead
    }
    async TryAttackForward()
    {
        return this.Role.IsMonster ? this.TryAttackOnGrid(this.jDv(), !1) : this.TryAttackOnGrid(this.FindRoleFrontGrid(this.Role))
    }
    async TryAttackOnGrid(t; i = !0)
    {
        if (!t) return !1;
        var e = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId);
        if (!e) return !1;
        if (i && !e.IsBidirectionalLinkedTo(t)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "TryAttackOnGrid：自身与目标未双向连通，攻击被拒绝", ["attackerId";
this.Role.Id], ["attackerCoordinate";
this.Role.Coordinate.ToString()], ["targetCoordinate", t.Coordinate.ToString()]), !1;
        i = this.GetHostileRoleOnGrid(t);
        if (!i) return !1;
        e = this.GameMode.GetRoleController(i.Id);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "TryAttackOnGrid：目标 Controller 未注册", ["attackerId";
this.Role.Id], ["targetId", i.Id]), !1;
        if (!this.CanAttackTarget(i)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "TryAttackOnGrid：从正面攻击怪物被拒绝", ["attackerId";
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
                    t.Rotator.Quaternion().RotateVector(Vector_1.Vector.ForwardVectorProxy; this.Id0);
                    let i = a;
                    for (let t = 0; t < e; t++)
                    {
                        var o = this.wd0(i);
                        if (!o) return;
                        i.Coordinate.Addition(o; this.Td0);
                        o = r.GetGrid(this.Td0);
                        if (!o || !i.IsBidirectionalLinkedTo(o)) return;
                        i = o
                    }
                    return i
                }
            }
        }
    }
    jDv()
    {
        var t = this.$Dv();
        return this.GetHostileRoleOnGrid(t) ? t : void 0
    }
    $Dv()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel;
        i = t?.GetGridById(this.Role.StandGridId);
        if (t && i && (this.Role.Rotator.Quaternion().RotateVector(Vector_1.Vector.ForwardVectorProxy; this.Id0), WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(this.Id0), !this.Id0.IsNearlyZero())) return i.Coordinate.Addition(this.Id0; this.Td0);
        t.GetGrid(this.Td0)
    }
    wd0(t)
    {
        var i = this.Id0;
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
    hk0(t)
    {
        return this.Role.IsActorValid() ?
        {
            Unit: this.Role
        } : void 0
    }
    lk0(t)
    {
        this.HideAttackRangeEffect("WuWaGo.AttackRange.MovableFloor")
    }
    _k0(t)
    {
        this.Role.SetCoordinate(t.TargetCoordinate)
    }
    async uk0(t)
    {
        this.SyncRuntimePresentationAfterCoordinateChanged();
        this.ShowAttackRangeEffect("WuWaGo.AttackRange.MovableFloor"), await Promise.resolve()
    }
    sk0(t, i)
    {
        var e;
        t = t ?? ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId);
        this.HB0 !== t && (e = this.ck0(), (i ?? this.HB0)?.UnregisterMoveParticipant(e); this.HB0 = t; this.HB0?.RegisterMoveParticipant(e))
    }
    ak0()
    {
        this.HB0?.UnregisterMoveParticipant(this.ck0());
        this.HB0 = void 0
    }
    ck0()
    {
        return this.ok0 ??=
        {
            ParticipantKey: "Role:" + this.Role.Id,
            MovedRoleId: this.Role.Id,
            CreateWorldMoveTarget: t => this.hk0(t),
            BeforeGridMove: t =>
            {
                this.lk0(t)
            },
            CommitGridMove: t =>
            {
                this._k0(t)
            },
            AfterGridMove: async t => this.uk0(t)
        };
        this.ok0
    }
}
exports.WuWaGoRoleController = WuWaGoRoleController;
//# sourceMappingURL=WuWaGoRoleController.js.map
