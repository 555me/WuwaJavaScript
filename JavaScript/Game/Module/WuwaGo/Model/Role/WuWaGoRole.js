"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoRole = exports.RoleRollbackCapture = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
ModelManager_1 = require("../../../../Manager/ModelManager");
WuWaGoDefine_1 = require("../../WuWaGoDefine");
WuWaGoFactory_1 = require("../../WuWaGoFactory");
WuWaGoUtil_1 = require("../../WuWaGoUtil");
WuWaGoBaseUnit_1 = require("../WuWaGoBaseUnit");
class RoleRollbackCapture extends WuWaGoBaseUnit_1.ActorWorldRollbackCapture
{
    constructor(t)
    {
        super(t);
        this.ZAg = 0;
        this.J$0 = 0;
        this.Z$0 = void 0;
        this.hwe = void 0;
        this.rW0 = !1;
        this.ZAg = t.Hp;
        this.J$0 = t.StandGridId;
        this.Z$0 = Vector_1.Vector.Create();
        this.Z$0.DeepCopy(t.Coordinate);
        this.hwe = Rotator_1.Rotator.Create();
        this.hwe.DeepCopy(t.Rotator);
        this.rW0 = t.IsClimbing
    }
    get Role()
    {
        return this.Unit
    }
    Restore()
    {
        this.Role.SetHp(this.ZAg);
        this.Role.SetRotator(this.hwe);
        this.Role.SetIsClimbing(this.rW0);
        var t = this.J$0 === WuWaGoDefine_1.INVALID_UNIT_ID ? void 0 : ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.J$0);
        this.Role.SetStandGrid(t), t || this.Role.SetCoordinate(this.Z$0);
        this.RestoreActorWorldTransform()
    }
}
exports.RoleRollbackCapture = RoleRollbackCapture;
class WuWaGoRole extends WuWaGoBaseUnit_1.WuWaGoBaseUnit
{
    constructor(t, e, i)
    {
        super(e, i);
        this.Type = t;
        this.uz0 = 1;
        this.cz0 = !1;
        this.ts0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Nk0 = new Set;
        this.ActorInner = void 0
    }
    GetActorRaw()
    {
        return this.ActorInner
    }
    get Mesh()
    {
        return this.ActorInner?.Mesh
    }
    get CharacterMovement()
    {
        return this.ActorInner?.CharacterMovement
    }
    GetAnimInstance()
    {
        return this.ActorInner?.Mesh?.GetAnimInstance()
    }
    SetAnimRootMotionTranslationScale(t)
    {
        this.ActorInner?.SetAnimRootMotionTranslationScale(t)
    }
    GetCapsuleHalfHeight()
    {
        var t = this.ActorInner?.CapsuleComponent;
        return t?.IsValid() ? t.GetScaledCapsuleHalfHeight() : 0
    }
    RegisterAttackHitListener(t)
    {
        WuWaGoFactory_1.WuWaGoFactory.RegisterAttackHitListener(this.ActorInner, t)
    }
    UnregisterAttackHitListener()
    {
        WuWaGoFactory_1.WuWaGoFactory.UnregisterAttackHitListener(this.ActorInner)
    }
    get Hp()
    {
        return this.uz0
    }
    get IsClimbing()
    {
        return this.cz0
    }
    get IsDead()
    {
        return 0 === this.uz0
    }
    get IsMonster()
    {
        return "AircraftSoldiers" !== this.Type
    }
    get StandGridId()
    {
        return this.ts0
    }
    async Create()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel.GameData;
        e = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t.OriginTransform; this.Coordinate);
        t = WuWaGoUtil_1.WuWaGoUtil.GetWorldRotator(t.OriginTransform; this.Rotator);
        t = await WuWaGoFactory_1.WuWaGoFactory.CreateRole(this.Type, e, t);
        return t ? ((this.ActorInner = t).CharacterMovement?.IsValid() && (t.CharacterMovement.bKuroStopUpdateBasedMovement = !0), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "创建角色失败", ["type";
this.Type], ["id";
this.Id], ["InitPosition", e]), !1)
    }
    Destroy()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.ts0);
        t?.SetOccupiedUnit();
        this.ts0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Vk0(t, void 0);
        this.ActorInner?.IsValid() && WuWaGoFactory_1.WuWaGoFactory.DestroyRole(this.ActorInner);
        this.ActorInner = void 0;
        this.Nk0.clear();
        this.uz0 = 1
    }
    CaptureRollback()
    {
        return new RoleRollbackCapture(this)
    }
    SetStandGrid(t, e)
    {
        var e = e ?? ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.ts0);
        i = t?.Id ?? WuWaGoDefine_1.INVALID_UNIT_ID;
        this.ts0 !== i && this.MarkRollbackDirty(), e && e !== t && e.SetOccupiedUnit();
        this.ts0 = i, t && (this.SetCoordinate(t.Coordinate); t.SetOccupiedUnit(this.Id)), e !== t && this.Vk0(e, t)
    }
    SetHp(t)
    {
        t = Math.max(0, t);
        this.uz0 !== t && (this.MarkRollbackDirty(); this.uz0 = t)
    }
    SetIsClimbing(t)
    {
        this.cz0 !== t && (this.MarkRollbackDirty(); this.cz0 = t)
    }
    AddStandGridChangedListener(t)
    {
        this.Nk0.add(t)
    }
    RemoveStandGridChangedListener(t)
    {
        this.Nk0.delete(t)
    }
    Vk0(t, e)
    {
        for (const i of this.Nk0) i(this, t, e)
    }
}
exports.WuWaGoRole = WuWaGoRole;
//# sourceMappingURL=WuWaGoRole.js.map
