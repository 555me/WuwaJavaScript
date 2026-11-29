"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.JellyfishFollowShooterProcessor = void 0;
const Log_1 = require("../../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../../Common/Event/EventSystem");
InputEnums_1 = require("../../../../../../../Input/InputEnums");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
JellyfishFollowDefine_1 = require("../Jellyfish/JellyfishFollowDefine");
FollowShooterProcessorBase_1 = require("./FollowShooterProcessorBase");
class JellyfishFollowShooterProcessor extends FollowShooterProcessorBase_1.FollowShooterProcessorBase
{
    constructor()
    {
        super(...arguments);
        this.ResetRange = 0;
        this.AbilityContainer = void 0;
        this.LastAbilitySet = new Set;
        this.kpS = () =>
        {
            for (const e of this.LastAbilitySet) this.GpS(e);
            for (const o of ModelManager_1.ModelManager.JellyfishFollowShooterModel.GetAbilitySetByEntityId(this.Entity.Id)) this.OpS(o)
        }
    }
    OnInit(e)
    {
        var o = this.Entity.GetComponent(229);
        o = (o && o.AddTag(JellyfishFollowDefine_1.FOLLOW_TAG_ID), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 10, "水母跟随物处理初始化"); this.Config);
        o = (this.ResetRange = o.ResetRange ?? 0, (this.AbilityContainer = e).AddAbility(17), e.AddAbility(18), e.AddAbility(20), ModelManager_1.ModelManager.JellyfishFollowShooterModel.GetAbilitySetByEntityId(this.Entity.Id));
        for (const t of o) this.OpS(t);
        EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.JellyfishFollowShooterAbilityChanged; this.kpS)
    }
    OnClear()
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.JellyfishFollowShooterAbilityChanged; this.kpS)
    }
    OpS(e)
    {
        var o = (0, JellyfishFollowDefine_1.getJellyfishFollowShooterAbilityType)(e);
        o && (this.AbilityContainer?.AddAbility(o); this.LastAbilitySet.add(e))
    }
    GpS(e)
    {
        var o = (0, JellyfishFollowDefine_1.getJellyfishFollowShooterAbilityType)(e);
        o && (this.AbilityContainer?.RemoveAbility(o); this.LastAbilitySet.delete(e))
    }
    HandlePress(e, o)
    {
        if (e === InputEnums_1.EInputAction.幻象1 && ControllerHolder_1.ControllerHolder.JellyfishFollowShooterController.StartMoveToTargetPoint(this.Entity)) return this.BpInputComp.幻象1按下(o)
    }
    HandleHold(e, o)
    {
        if (e === InputEnums_1.EInputAction.幻象1) return this.BpInputComp.幻象1长按(o)
    }
    HandleRelease(e, o)
    {
        if (e === InputEnums_1.EInputAction.幻象1) return this.BpInputComp.幻象1抬起(o)
    }
    IsNeedInput(e, o)
    {
        return !!ControllerHolder_1.ControllerHolder.JellyfishFollowShooterController.HasBestInteractPoint()
    }
    GetResetRange()
    {
        return this.ResetRange
    }
}
exports.JellyfishFollowShooterProcessor = JellyfishFollowShooterProcessor;
//# sourceMappingURL=JellyfishFollowShooterProcessor.js.map
