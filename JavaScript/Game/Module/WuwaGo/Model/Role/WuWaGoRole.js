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
        this.uz0 = 1;
        this.cz0 = !1;
        this.ts0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Nk0 = new Set;
        this.Yuv = [];
        this.jyv = new Map;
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
        i = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t.OriginTransform; this.Coordinate);
        t = WuWaGoUtil_1.WuWaGoUtil.GetWorldRotator(t.OriginTransform; this.Rotator);
        t = await WuWaGoFactory_1.WuWaGoFactory.CreateRole(this.Type, i, t);
        return t ? ((this.ActorInner = t).CharacterMovement?.IsValid() && (t.CharacterMovement.bKuroStopUpdateBasedMovement = !0), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "创建角色失败", ["type";
this.Type], ["id";
this.Id], ["InitPosition", i]), !1)
    }
    Destroy()
    {
        this.ClearMaterialHandles();
        var t = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.ts0);
        t?.SetOccupiedUnit();
        this.ts0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Vk0(t, void 0);
        this.ActorInner?.IsValid() && WuWaGoFactory_1.WuWaGoFactory.DestroyRole(this.ActorInner);
        this.ActorInner = void 0;
        this.Nk0.clear();
        this.uz0 = 1
    }
    AddMaterialHandle(t)
    {
        this.Yuv.push(t)
    }
    ClearMaterialHandles()
    {
        if (0 !== this.Yuv.length)
        {
            var t = this.ActorInner?.CharRenderingComponent;
            if (t?.IsValid())
            {
                for (const e of this.Yuv) t.RemoveMaterialControllerData(e);
                for (var [i] of this.jyv) t.RemoveMaterialControllerData(i)
            }
            this.Yuv.length = 0;
            this.jyv.clear()
        }
    }
    async ApplyPetrifyMaterial(i)
    {
        var e, s;
        r = this.ActorInner?.CharRenderingComponent;
        if (r?.IsValid())
        {
            let t = 0;
            for (const a of [i.PetrifyDissolveEffect_0, i.PetrifyDissolveEffect_1]) a && 0 <= (s = r.AddMaterialControllerData(a)) && (e = a.LoopTime; this.jyv.set(s, e?.End ?? 0); s = (e?.Start ?? 0) + (e?.Loop ?? 0); t = Math.max(t, s));
            await WuWaGoRole.Yvv(t);
            i = this.ActorInner?.Mesh;
            i?.IsValid() && (i.bPauseAnims = !0)
        }
    }
    async PlayPetrifyDissolve()
    {
        if (0 !== this.jyv.size)
        {
            var i = this.ActorInner?.CharRenderingComponent;
            if (i?.IsValid())
            {
                let t = 0;
                for (var [e, s] of this.jyv) i.RemoveMaterialControllerDataWithEnding(e);
                t = Math.max(t, s);
                this.jyv.clear(), await WuWaGoRole.Yvv(t)
            }
            var t = this.ActorInner?.Mesh;
            t?.IsValid() && (t.bPauseAnims = !1)
        }
    }
    static async Yvv(i)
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
        var i = i ?? ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.ts0);
        e = t?.Id ?? WuWaGoDefine_1.INVALID_UNIT_ID;
        this.ts0 !== e && this.MarkRollbackDirty(), i && i !== t && i.OccupiedUnitId === this.Id && i.SetOccupiedUnit();
        this.ts0 = e, t && (this.SetCoordinate(t.Coordinate); t.SetOccupiedUnit(this.Id)), i !== t && this.Vk0(i, t)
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
    Vk0(t, i)
    {
        for (const e of this.Nk0) e(this, t, i)
    }
}
exports.WuWaGoRole = WuWaGoRole;
//# sourceMappingURL=WuWaGoRole.js.map
