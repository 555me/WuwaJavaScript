"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DraggableStateData = void 0;
const CapabilityData_1 = require("../../../Capability/CapabilityData");
class DraggableStateData extends CapabilityData_1.CapabilityData
{
    constructor()
    {
        super(...arguments);
        this.Appliers = new Map;
        this.States = new Map;
        this.PendingRegister = new Map;
        this.PendingUnregister = new Map;
        this.SpeedSampleDrag = void 0;
        this.SpeedSampleDistance = 0;
        this.SelectedMovingSpeed = 0;
        this.ActiveDragMoving = !1;
        this.LowSpeedDurationSeconds = 0
    }
    OnAdded()
    {
        this.ResetSpeedSample()
    }
    OnRemoved()
    {
        this.Appliers.clear();
        this.States.clear();
        this.PendingRegister.clear();
        this.PendingUnregister.clear();
        this.ResetSpeedSample()
    }
    PushRegister(t)
    {
        var s = t.GetActorKey();
        this.PendingUnregister.delete(s);
        this.PendingRegister.set(s, t)
    }
    PushUnregister(t)
    {
        var s = t.GetActorKey();
        this.PendingRegister.delete(s);
        this.PendingUnregister.set(s, t)
    }
    ResetSpeedSample()
    {
        this.SpeedSampleDrag = void 0;
        this.SpeedSampleDistance = 0;
        this.SelectedMovingSpeed = 0;
        this.ActiveDragMoving = !1;
        this.LowSpeedDurationSeconds = 0
    }
}
exports.DraggableStateData = DraggableStateData;
//# sourceMappingURL=DraggableStateData.js.map
