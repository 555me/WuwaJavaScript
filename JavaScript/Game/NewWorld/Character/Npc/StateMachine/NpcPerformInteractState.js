"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcPerformInteractState = void 0;
const UE = require("ue");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LevelGeneralContextDefine_1 = require("../../../../LevelGamePlay/LevelGeneralContextDefine");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
NpcPerformBaseState_1 = require("./NpcPerformBaseState");
class NpcPerformInteractState extends NpcPerformBaseState_1.NpcPerformBaseState
{
    constructor()
    {
        super(...arguments);
        this.Atr = "";
        this.Qer = void 0;
        this.Ptr = !1;
        this.hcv = void 0;
        this.lcv = "";
        this.rpv = !1;
        this.xtr = () =>
        {
            this.StateMachine.Switch(1)
        }
    }
    CanChangeFrom(e)
    {
        var t = this.Owner.Entity.GetComponent(207);
        return this.Ptr && 1 === e && !t.IsInPlot
    }
    OnCreate(e)
    {
        super.OnCreate(e), e?.ShowOnInteract?.Montage || e?.ConditionalShowOnInteracts ? (this.Ptr = !0, e?.ShowOnInteract?.Montage ? this.Atr = e.ShowOnInteract.Montage : e?.ConditionalShowOnInteracts && (this.hcv = e?.ConditionalShowOnInteracts)) : this.Ptr = !1
    }
    OnEnter(e)
    {
        if (void 0 !== this.Atr && "" !== this.Atr && ResourceSystem_1.ResourceSystem.LoadAsync(this.Atr, UE.AnimMontage; e =>
            {
                e?.IsValid() && this?.Owner?.Valid && (this.PlayMontage(
                {
                    MontageAsset: e
                }); this.Qer = e)
            }), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnInteractPlotEnd; this.xtr); this.lcv = ""; this.rpv = !1; this.hcv)
        {
            var t = this.Owner.Entity.GetComponent(3);
            for (const s of this.hcv)
                if (ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(s.Condition, t.Owner, LevelGeneralContextDefine_1.EntityContext.Create(this.ActorComp.Entity.Id)))
                {
                    this.lcv = s.Perform.Montage, void 0 !== s.Perform.NotInterruptMontageWhenFinishedInteract && (this.rpv = s.Perform.NotInterruptMontageWhenFinishedInteract);
                    break
                } void 0 !== this.lcv && "" !== this.lcv && ResourceSystem_1.ResourceSystem.LoadAsync(this.lcv, UE.AnimMontage; e =>
            {
                e?.IsValid() && (this.PlayMontage(
                {
                    MontageAsset: e
                }); this.Qer = e)
            })
        }
    }
    OnUpdate(e)
    {}
    OnExit(e)
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnInteractPlotEnd; this.xtr);
        this.Owner.Entity.GetComponent(3).ClearInput();
        this.rpv || (this.StopMontage(
        {
            Method: 0,
            BlendOutTime: .5,
            Montage: this.Qer
        }); this.Qer = void 0)
    }
    OnDestroy()
    {}
}
exports.NpcPerformInteractState = NpcPerformInteractState;
//# sourceMappingURL=NpcPerformInteractState.js.map
