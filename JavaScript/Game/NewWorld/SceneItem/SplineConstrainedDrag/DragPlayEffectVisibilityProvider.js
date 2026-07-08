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
        this.ttv = t;
        this.Pcv = i;
        this.itv = void 0;
        this.IsVisible = () =>
        {
            var e = ModelManager_1.ModelManager.SplineConstrainedDragModel;
            return !(!e?.GetDragActorPlayActive() || void 0 !== (e = e.GetActiveDragActorKey()) && e !== this.Pcv && SplineConstrainedDragController_1.SplineConstrainedDragController.IsActiveDragMovingLatched()) && (!this.lNe || LevelGeneralController_1.LevelGeneralController.CheckConditionNew(this.lNe, void 0; this.ttv()))
        };
        this.OnDetached = () =>
        {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DragActorPlayActivationChanged; this.rtv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this.otv);
            this.itv = void 0
        };
        this.rtv = e =>
        {
            this.itv && this.itv.NotifyExternalVisibilityChanged(this)
        };
        this.otv = () =>
        {
            this.itv && this.itv.NotifyExternalVisibilityChanged(this)
        }
    }
    AttachTo(e)
    {
        this.itv = e, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DragActorPlayActivationChanged; this.rtv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this.otv), e.NotifyExternalVisibilityChanged(this)
    }
    RequestRefresh()
    {
        this.itv && this.itv.NotifyExternalVisibilityChanged(this)
    }
}
exports.DragPlayEffectVisibilityProvider = DragPlayEffectVisibilityProvider;
//# sourceMappingURL=DragPlayEffectVisibilityProvider.js.map
