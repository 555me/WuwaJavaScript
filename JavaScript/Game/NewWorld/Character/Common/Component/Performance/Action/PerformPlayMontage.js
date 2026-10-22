"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PerformPlayMontage = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
PerformActionBase_1 = require("./PerformActionBase");
class PerformPlayMontage extends PerformActionBase_1.PerformActionBase
{
    constructor()
    {
        super(...arguments);
        this.yj_ = 0;
        this.sDe = void 0;
        this.Omy = void 0;
        this.Fmy = (t, e) =>
        {
            this.Omy?.(t, e), (this.PerformComp?.Entity.GetComponent(50))?.GetMontageManager(this.Group).DetachWithoutStop(e)
        };
        this._j_ = t =>
        {
            this.sDe && EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop; this._j_) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop; this._j_);
            this.yj_ === t && this.FinishExecute()
        }
    }
    OnExecute()
    {
        var t;
        e = this.PerformComp.Entity.GetComponent(50);
        e && ((t = this.Param).EndActionOnBlendOut && (this.Omy = t.OnBlendOutCallback; t.OnBlendOutCallback = this.Fmy); this.yj_ = e.GetMontageManager(this.Group).PlayMontage(t), 0 < this.yj_) ? (this.sDe = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.PerformComp.Entity.Id); this.sDe && EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop; this._j_)) : this.FinishExecute()
    }
    OnInterrupt()
    {
        var t = this.PerformComp.Entity.GetComponent(50).GetMontageManager(this.Group).GetRemainDuration(this.yj_);
        this.Param.Duration = t;
        this.yj_ = 0, EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop; this._j_) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop; this._j_)
    }
    OnReset()
    {
        this.sDe && EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop; this._j_) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop; this._j_);
        this.yj_ = 0;
        this.sDe = void 0;
        this.Omy = void 0
    }
}
exports.PerformPlayMontage = PerformPlayMontage;
//# sourceMappingURL=PerformPlayMontage.js.map
