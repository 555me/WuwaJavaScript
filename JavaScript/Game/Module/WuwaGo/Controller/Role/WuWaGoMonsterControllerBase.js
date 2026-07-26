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
        this.xw0 = 0;
        this.Bw0 = 0;
        this.kw0 = Rotator_1.Rotator.Create();
        this.mB0 = !1
    }
    OnCreate()
    {
        return !!super.OnCreate() && (this.gB0("WuWaGo.AttackRange.Intro"); this.qw0(), !0)
    }
    OnEnterRunning()
    {
        this.fB0("WuWaGo.AttackRange.Running")
    }
    OnDestroy()
    {
        super.OnDestroy();
        this.Bw0++, EffectSystem_1.EffectSystem.IsValid(this.xw0) && EffectSystem_1.EffectSystem.StopEffectById(this.xw0, "WuWaGo.AttackRange.Clear", !0);
        this.xw0 = 0
    }
    OnBeforeExecuteAction()
    {
        this.gB0("WuWaGo.AttackRange.Acting")
    }
    OnAfterExecuteAction()
    {
        this.fB0("WuWaGo.AttackRange.Idle")
    }
    OnRollbackRestore()
    {
        super.OnRollbackRestore();
        this.Gw0();
        this.Role.IsDead ? this.gB0("WuWaGo.AttackRange.RollbackRestoreDead") : this.fB0("WuWaGo.AttackRange.RollbackRestore")
    }
    SyncRuntimePresentationAfterCoordinateChanged()
    {
        EffectSystem_1.EffectSystem.IsValid(this.xw0) && this.Gw0()
    }
    HideAttackRangeEffect(t)
    {
        this.gB0(t)
    }
    ShowAttackRangeEffect(t)
    {
        this.fB0(t)
    }
    async TakeAttack(t, e)
    {
        this.gB0("WuWaGo.AttackRange.Hurt");
        try
        {
            await super.TakeAttack(t, e)
        }
        finally
        {
            this.fB0("WuWaGo.AttackRange.Idle")
        }
    }
    async ExecutePostMovableFloorAttackJudgement()
    {
        if (!this.Role.IsDead)
        {
            this.gB0("WuWaGo.AttackRange.PostMovableFloorAttack");
            try
            {
                await this.TryAttackForward()
            }
            finally
            {
                this.fB0("WuWaGo.AttackRange.Idle")
            }
        }
    }
    gB0(t)
    {
        this.mB0 || (this.mB0 = !0, EffectSystem_1.EffectSystem.IsValid(this.xw0) && EffectSystem_1.EffectSystem.SetEffectHidden(this.xw0, !0, t))
    }
    fB0(t)
    {
        !this.mB0 || this.Role.IsDead || (this.mB0 = !1, EffectSystem_1.EffectSystem.IsValid(this.xw0) && (this.Gw0(), EffectSystem_1.EffectSystem.SetEffectHidden(this.xw0, !1, t)))
    }
    Ow0()
    {
        var t = this.Role.Rotator;
        return this.kw0.Set(t.Pitch, t.Yaw + 180, t.Roll);
        this.kw0
    }
    async qw0()
    {
        var t, e, a;
        s = WuWaGoGlobal_1.WuWaGoGlobal.GetMonsterAttackRangeEffect(this.Role.Type);
        s && !StringUtils_1.StringUtils.IsBlank(s) && (t = (ModelManager_1.ModelManager.WuWaGoModel?.GameData)?.OriginTransform; e = this.Role.GetActorAsObject(), t) && this.Role.IsActorValid() && e && (a = ++this.Bw0; s = await WuWaGoUtil_1.WuWaGoUtil.PlayEffectAtCoordinate(s, t; this.Role.Coordinate; this.Ow0(), e), a !== this.Bw0 ? EffectSystem_1.EffectSystem.StopEffectById(s, "WuWaGo.AttackRange.Outdated", !0) : (this.xw0 = s, EffectSystem_1.EffectSystem.SetEffectHidden(s; this.mB0; this.mB0 ? "WuWaGo.AttackRange.SpawnHide" : "WuWaGo.AttackRange.SpawnShow")))
    }
    Gw0()
    {
        var t, e, a;
        s = EffectSystem_1.EffectSystem.GetSureEffectActor(this.xw0);
        s?.IsValid() && (t = ModelManager_1.ModelManager.WuWaGoModel?.GameData.OriginTransform) && (e = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t; this.Role.Coordinate); a = Quat_1.Quat.Create(); t.GetRotation().Multiply(this.Ow0().Quaternion(), a), s.D_K2_SetActorLocationAndRotation(e.ToUeVector(), a.Rotator().ToUeRotator(), !1, void 0, !1))
    }
}
exports.WuWaGoMonsterControllerBase = WuWaGoMonsterControllerBase;
//# sourceMappingURL=WuWaGoMonsterControllerBase.js.map
