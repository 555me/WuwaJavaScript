"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DraggableHoverStateData = void 0;
const CapabilityData_1 = require("../../../Capability/CapabilityData");
class DraggableHoverStateData extends CapabilityData_1.CapabilityData
{
    constructor()
    {
        super(...arguments);
        this.HasResult = !1;
        this.HoveredActorKey = void 0
    }
    OnAdded()
    {
        this.HasResult = !1;
        this.HoveredActorKey = void 0
    }
    OnRemoved()
    {
        this.HasResult = !1;
        this.HoveredActorKey = void 0
    }
}
exports.DraggableHoverStateData = DraggableHoverStateData;
//# sourceMappingURL=DraggableHoverStateData.js.map
