"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoMonsterControllerBase = void 0;
const Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
WuWaGoUtil_1 = require("../../WuWaGoUtil");
WuWaGoRoleController_1 = require("./WuWaGoRoleController");
class WuWaGoMonsterControllerBase extends WuWaGoRoleController_1.WuWaGoRoleController
{
    constructor()
    {
        super(...arguments);
        this.iw0 = 0;
        this.rw0 = 0;
        this.ow0 = Rotator_1.Rotator.Create();
        this.Dx0 = !1
    }
    OnCreate()
    {
        return !!super.OnCreate() && (this.xx0("WuWaGo.AttackRange.Intro"); this.nw0(), !0)
    }
    OnEnterRunning()
    {
        this.Bx0("WuWaGo.AttackRange.Running")
    }
    OnDestroy()
    {
        super.OnDestroy();
        this.rw0++, EffectSystem_1.EffectSystem.IsValid(this.iw0) && EffectSystem_1.EffectSystem.StopEffectById(this.iw0, "WuWaGo.AttackRange.Clear", !0);
        this.iw0 = 0
    }
    OnBeforeExecuteAction()
    {
        this.xx0("WuWaGo.AttackRange.Acting")
    }
    OnAfterExecuteAction()
    {
        this.Bx0("WuWaGo.AttackRange.Idle")
    }
    OnRollbackRestore()
    {
        super.OnRollbackRestore();
        this.sw0();
        this.Role.IsDead ? this.xx0("WuWaGo.AttackRange.RollbackRestoreDead") : this.Bx0("WuWaGo.AttackRange.RollbackRestore")
    }
    SyncRuntimePresentationAfterCoordinateChanged()
    {
        EffectSystem_1.EffectSystem.IsValid(this.iw0) && this.sw0()
    }
    HideAttackRangeEffect(t)
    {
        this.xx0(t)
    }
    ShowAttackRangeEffect(t)
    {
        this.Bx0(t)
    }
    async TakeAttack(t, e)
    {
        this.xx0("WuWaGo.AttackRange.Hurt");
        try
        {
            await super.TakeAttack(t, e)
        }
        finally
        {
            this.Bx0("WuWaGo.AttackRange.Idle")
        }
    }
    async ExecutePostMovableFloorAttackJudgement()
    {
        if (!this.Role.IsDead)
        {
            this.xx0("WuWaGo.AttackRange.PostMovableFloorAttack");
            try
            {
                await this.TryAttackForward()
            }
            finally
            {
                this.Bx0("WuWaGo.AttackRange.Idle")
            }
        }
    }
    xx0(t)
    {
        this.Dx0 || (this.Dx0 = !0, EffectSystem_1.EffectSystem.IsValid(this.iw0) && EffectSystem_1.EffectSystem.SetEffectHidden(this.iw0, !0, t))
    }
    Bx0(t)
    {
        !this.Dx0 || this.Role.IsDead || (this.Dx0 = !1, EffectSystem_1.EffectSystem.IsValid(this.iw0) && (this.sw0(), EffectSystem_1.EffectSystem.SetEffectHidden(this.iw0, !1, t)))
    }
    aw0()
    {
        var t = this.Role.Rotator;
        return this.ow0.Set(t.Pitch, t.Yaw + 180, t.Roll);
        this.ow0
    }
    async nw0()
    {
        var t, e, a;
        s = WuWaGoGlobal_1.WuWaGoGlobal.GetMonsterAttackRangeEffect(this.Role.Type);
        s && !StringUtils_1.StringUtils.IsBlank(s) && (t = (ModelManager_1.ModelManager.WuWaGoModel?.GameData)?.OriginTransform; e = this.Role.GetActorAsObject(), t) && this.Role.IsActorValid() && e && (a = ++this.rw0; s = await WuWaGoUtil_1.WuWaGoUtil.PlayEffectAtCoordinate(s, t; this.Role.Coordinate; this.aw0(), e), a !== this.rw0 ? EffectSystem_1.EffectSystem.StopEffectById(s, "WuWaGo.AttackRange.Outdated", !0) : (this.iw0 = s, EffectSystem_1.EffectSystem.SetEffectHidden(s; this.Dx0; this.Dx0 ? "WuWaGo.AttackRange.SpawnHide" : "WuWaGo.AttackRange.SpawnShow")))
    }
    sw0()
    {
        var t, e, a;
        s = EffectSystem_1.EffectSystem.GetSureEffectActor(this.iw0);
        s?.IsValid() && (t = ModelManager_1.ModelManager.WuWaGoModel?.GameData.OriginTransform) && (e = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t; this.Role.Coordinate); a = Quat_1.Quat.Create(); t.GetRotation().Multiply(this.aw0().Quaternion(), a), s.D_K2_SetActorLocationAndRotation(e.ToUeVector(), a.Rotator().ToUeRotator(), !1, void 0, !1))
    }
}
exports.WuWaGoMonsterControllerBase = WuWaGoMonsterControllerBase;
//# sourceMappingURL=WuWaGoMonsterControllerBase.js.map
