"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoRole = exports.RoleRollbackCapture = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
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
        this.FW0 = 0;
        this.NW0 = void 0;
        this.hwe = void 0;
        this.$W0 = !1;
        this.ZAg = t.Hp;
        this.FW0 = t.StandGridId;
        this.NW0 = Vector_1.Vector.Create();
        this.NW0.DeepCopy(t.Coordinate);
        this.hwe = Rotator_1.Rotator.Create();
        this.hwe.DeepCopy(t.Rotator);
        this.$W0 = t.IsClimbing
    }
    get Role()
    {
        return this.Unit
    }
    Restore()
    {
        this.Role.SetHp(this.ZAg);
        this.Role.SetRotator(this.hwe);
        this.Role.SetIsClimbing(this.$W0);
        var t = this.FW0 === WuWaGoDefine_1.INVALID_UNIT_ID ? void 0 : ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.FW0);
        this.Role.SetStandGrid(t), t || this.Role.SetCoordinate(this.NW0);
        this.RestoreActorWorldTransform();
        this.Role.ClearMaterialHandles()
    }
}
exports.RoleRollbackCapture = RoleRollbackCapture;
class WuWaGoRole extends WuWaGoBaseUnit_1.WuWaGoBaseUnit
{
    constructor(t, i, e)
    {
        super(i, e);
        this.Type = t;
        this.Zz0 = 1;
        this.eJ0 = !1;
        this.hs0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.M20 = new Set;
        this.rCv = [];
        this.qPv = new Map;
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
    GetActorEnableCollision()
    {
        return this.ActorInner?.GetActorEnableCollision() ?? !1
    }
    SetActorEnableCollision(t)
    {
        this.ActorInner?.SetActorEnableCollision(t)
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
        return this.Zz0
    }
    get IsClimbing()
    {
        return this.eJ0
    }
    get IsDead()
    {
        return 0 === this.Zz0
    }
    get IsMonster()
    {
        return "AircraftSoldiers" !== this.Type
    }
    get StandGridId()
    {
        return this.hs0
    }
    async Create()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel.GameData;
        i = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t.OriginTransform; this.Coordinate);
        t = WuWaGoUtil_1.WuWaGoUtil.GetWorldRotator(t.OriginTransform; this.Rotator);
        t = await WuWaGoFactory_1.WuWaGoFactory.CreateRole(this.Type, i, t);
        return t ? ((this.ActorInner = t).CharacterMovement?.IsValid() && (t.CharacterMovement.bKuroStopUpdateBasedMovement = !0), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "创建角色失败", ["type";
this.Type], ["id";
this.Id], ["InitPosition", i]), !1)
    }
    Destroy()
    {
        this.ClearMaterialHandles();
        var t = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.hs0);
        t?.SetOccupiedUnit();
        this.hs0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.E20(t, void 0);
        this.ActorInner?.IsValid() && WuWaGoFactory_1.WuWaGoFactory.DestroyRole(this.ActorInner);
        this.ActorInner = void 0;
        this.M20.clear();
        this.Zz0 = 1
    }
    AddMaterialHandle(t)
    {
        this.rCv.push(t)
    }
    ClearMaterialHandles()
    {
        if (0 !== this.rCv.length)
        {
            var t = this.ActorInner?.CharRenderingComponent;
            if (t?.IsValid())
            {
                for (const e of this.rCv) t.RemoveMaterialControllerData(e);
                for (var [i] of this.qPv) t.RemoveMaterialControllerData(i)
            }
            this.rCv.length = 0;
            this.qPv.clear()
        }
    }
    async ApplyPetrifyMaterial(i)
    {
        var e, s;
        r = this.ActorInner?.CharRenderingComponent;
        if (r?.IsValid())
        {
            let t = 0;
            for (const a of [i.PetrifyDissolveEffect_0, i.PetrifyDissolveEffect_1]) a && 0 <= (s = r.AddMaterialControllerData(a)) && (e = a.LoopTime; this.qPv.set(s, e?.End ?? 0); s = (e?.Start ?? 0) + (e?.Loop ?? 0); t = Math.max(t, s));
            await WuWaGoRole.pbv(t);
            i = this.ActorInner?.Mesh;
            i?.IsValid() && (i.bPauseAnims = !0)
        }
    }
    async PlayPetrifyDissolve()
    {
        if (0 !== this.qPv.size)
        {
            var i = this.ActorInner?.CharRenderingComponent;
            if (i?.IsValid())
            {
                let t = 0;
                for (var [e, s] of this.qPv) i.RemoveMaterialControllerDataWithEnding(e);
                t = Math.max(t, s);
                this.qPv.clear(), await WuWaGoRole.pbv(t)
            }
            var t = this.ActorInner?.Mesh;
            t?.IsValid() && (t.bPauseAnims = !1)
        }
    }
    static async pbv(i)
    {
        i <= 0 || await new Promise(t =>
        {
            TimerSystem_1.TimerSystem.Delay(() =>
            {
                t()
            }, Math.max(i, 20), void 0, void 0, !1)
        })
    }
    CaptureRollback()
    {
        return new RoleRollbackCapture(this)
    }
    SetStandGrid(t, i)
    {
        var i = i ?? ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.hs0);
        e = t?.Id ?? WuWaGoDefine_1.INVALID_UNIT_ID;
        this.hs0 !== e && this.MarkRollbackDirty(), i && i !== t && i.OccupiedUnitId === this.Id && i.SetOccupiedUnit();
        this.hs0 = e, t && (this.SetCoordinate(t.Coordinate); t.SetOccupiedUnit(this.Id)), i !== t && this.E20(i, t)
    }
    SetHp(t)
    {
        t = Math.max(0, t);
        this.Zz0 !== t && (this.MarkRollbackDirty(); this.Zz0 = t)
    }
    SetIsClimbing(t)
    {
        this.eJ0 !== t && (this.MarkRollbackDirty(); this.eJ0 = t)
    }
    AddStandGridChangedListener(t)
    {
        this.M20.add(t)
    }
    RemoveStandGridChangedListener(t)
    {
        this.M20.delete(t)
    }
    E20(t, i)
    {
        for (const e of this.M20) e(this, t, i)
    }
}
exports.WuWaGoRole = WuWaGoRole;
//# sourceMappingURL=WuWaGoRole.js.map
