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
ExecutableUnitBase_1 = require("../ExecutableUnitBase");
AttackCapability_1 = require("./Capability/AttackCapability");
HurtCapability_1 = require("./Capability/HurtCapability");
FORWARD_ANGLE_LIMIT_DEG = 45;
FORWARD_ALIGN_THRESHOLD_SQUARED = Math.cos(FORWARD_ANGLE_LIMIT_DEG * Math.PI / 180) ** 2;
class WuWaGoRoleController extends ExecutableUnitBase_1.ExecutableUnitBase
{
    constructor(t, e, i)
    {
        super();
        this.Role = t;
        this.GameData = e;
        this.GameMode = i;
        this.Attack = void 0;
        this.Hurt = void 0;
        this.Id0 = Vector_1.Vector.Create();
        this.Td0 = Vector_1.Vector.Create();
        this.HB0 = void 0;
        this.ok0 = void 0;
        this.nk0 = (t, e, i) =>
        {
            this.sk0(i, e)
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
    async TakeAttack(t)
    {
        await this.Hurt.TakeAttack(t)
    }
    SyncRuntimePresentationAfterCoordinateChanged()
    {}
    HideAttackRangeEffect(t)
    {}
    ShowAttackRangeEffect(t)
    {}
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
        return this.TryAttackOnGrid(this.FindRoleFrontGrid(this.Role))
    }
    async TryAttackOnGrid(t)
    {
        if (!t) return !1;
        var e = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId);
        if (!e || !e.IsBidirectionalLinkedTo(t)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "TryAttackOnGrid：自身与目标未双向连通，攻击被拒绝", ["attackerId";
this.Role.Id], ["attackerCoordinate";
this.Role.Coordinate.ToString()], ["targetCoordinate", t.Coordinate.ToString()]), !1;
        e = this.GetHostileRoleOnGrid(t);
        if (!e) return !1;
        var i = this.GameMode.GetRoleController(e.Id);
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "TryAttackOnGrid：目标 Controller 未注册", ["attackerId";
this.Role.Id], ["targetId", e.Id]), !1;
        if (!this.CanAttackTarget(e)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "TryAttackOnGrid：从正面攻击怪物被拒绝", ["attackerId";
this.Role.Id], ["targetId", e.Id]), !1;
        this.OnBeforeAttack(t);
        e = this.Attack.Attack();
        return await e.HitOrFinished, await Promise.all([i.TakeAttack(!0), e.Finished]), !0
    }
    OnBeforeAttack(t)
    {}
    GetHostileRoleOnGrid(t)
    {
        if (t && t.IsOccupied)
        {
            var e = ModelManager_1.ModelManager.WuWaGoModel;
            if (e)
            {
                e = e.GetUnitById(t.OccupiedUnitId);
                if (e instanceof WuWaGoRole_1.WuWaGoRole && e !== this.Role && !e.IsDead && this.Role.IsMonster !== e.IsMonster) return e
            }
        }
    }
    CanAttackTarget(t)
    {
        return !t.IsMonster || !(t = this.FindRoleFrontGrid(t)) || t.Id !== this.Role.StandGridId
    }
    FindRoleFrontGrid(t; i = 1)
    {
        if (!(i < 1))
        {
            var r = ModelManager_1.ModelManager.WuWaGoModel;
            if (r)
            {
                var a = r.GetGridById(t.StandGridId);
                if (a && 0 !== a.LinkedDirections.length)
                {
                    t.Rotator.Quaternion().RotateVector(Vector_1.Vector.ForwardVectorProxy; this.Id0);
                    let e = a;
                    for (let t = 0; t < i; t++)
                    {
                        var o = this.wd0(e);
                        if (!o) return;
                        e.Coordinate.Addition(o; this.Td0);
                        o = r.GetGrid(this.Td0);
                        if (!o || !e.IsBidirectionalLinkedTo(o)) return;
                        e = o
                    }
                    return e
                }
            }
        }
    }
    wd0(t)
    {
        var e = this.Id0;
        let i = void 0;
        r = FORWARD_ALIGN_THRESHOLD_SQUARED;
        for (const s of t.LinkedDirections)
        {
            var a;
            o = e.DotProduct(s);
            o <= 0 || (a = s.SizeSquared()) <= 0 || (o = o * o / a) > r && (r = o; i = s)
        }
        return i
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
    sk0(t, e)
    {
        var i;
        t = t ?? ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId);
        this.HB0 !== t && (i = this.ck0(), (e ?? this.HB0)?.UnregisterMoveParticipant(i); this.HB0 = t; this.HB0?.RegisterMoveParticipant(i))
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
