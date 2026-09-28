"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DragPlayEffectVisibilityProvider = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LevelGeneralController_1 = require("../../../LevelGamePlay/LevelGeneralController");
SplineConstrainedDragController_1 = require("../../../LevelGamePlay/SplineConstrainedDrag/SplineConstrainedDragController");
ModelManager_1 = require("../../../Manager/ModelManager");
class DragPlayEffectVisibilityProvider
{
    constructor(e, t; i = void 0)
    {
        this.lNe = e;
        this.Lov = t;
        this.mMv = i;
        this.wov = void 0;
        this.IsVisible = () =>
        {
            var e = ModelManager_1.ModelManager.SplineConstrainedDragModel;
            return !(!e?.GetDragActorPlayActive() || void 0 !== (e = e.GetActiveDragActorKey()) && e !== this.mMv && SplineConstrainedDragController_1.SplineConstrainedDragController.IsActiveDragMovingLatched()) && (!this.lNe || LevelGeneralController_1.LevelGeneralController.CheckConditionNew(this.lNe, void 0; this.Lov()))
        };
        this.OnDetached = () =>
        {
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.DragActorPlayActivationChanged; this.bov) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DragActorPlayActivationChanged; this.bov), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this.Pov) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this.Pov);
            this.wov = void 0
        };
        this.bov = e =>
        {
            this.wov && this.wov.NotifyExternalVisibilityChanged(this)
        };
        this.Pov = () =>
        {
            this.wov && this.wov.NotifyExternalVisibilityChanged(this)
        }
    }
    AttachTo(e)
    {
        this.wov = e, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DragActorPlayActivationChanged; this.bov), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this.Pov), e.NotifyExternalVisibilityChanged(this)
    }
    RequestRefresh()
    {
        this.wov && this.wov.NotifyExternalVisibilityChanged(this)
    }
}
exports.DragPlayEffectVisibilityProvider = DragPlayEffectVisibilityProvider;
//# sourceMappingURL=DragPlayEffectVisibilityProvider.js.map
