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
        this.Htv = t;
        this.YCv = i;
        this.jtv = void 0;
        this.IsVisible = () =>
        {
            var e = ModelManager_1.ModelManager.SplineConstrainedDragModel;
            return !(!e?.GetDragActorPlayActive() || void 0 !== (e = e.GetActiveDragActorKey()) && e !== this.YCv && SplineConstrainedDragController_1.SplineConstrainedDragController.IsActiveDragMovingLatched()) && (!this.lNe || LevelGeneralController_1.LevelGeneralController.CheckConditionNew(this.lNe, void 0; this.Htv()))
        };
        this.OnDetached = () =>
        {
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.DragActorPlayActivationChanged; this.$tv) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DragActorPlayActivationChanged; this.$tv), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this.Wtv) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this.Wtv);
            this.jtv = void 0
        };
        this.$tv = e =>
        {
            this.jtv && this.jtv.NotifyExternalVisibilityChanged(this)
        };
        this.Wtv = () =>
        {
            this.jtv && this.jtv.NotifyExternalVisibilityChanged(this)
        }
    }
    AttachTo(e)
    {
        this.jtv = e, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DragActorPlayActivationChanged; this.$tv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this.Wtv), e.NotifyExternalVisibilityChanged(this)
    }
    RequestRefresh()
    {
        this.jtv && this.jtv.NotifyExternalVisibilityChanged(this)
    }
}
exports.DragPlayEffectVisibilityProvider = DragPlayEffectVisibilityProvider;
//# sourceMappingURL=DragPlayEffectVisibilityProvider.js.map
