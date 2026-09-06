"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComboTimelineReplayInputBlocker = void 0;
const InputController_1 = require("../../../Input/InputController");
class ComboTimelineReplayInputBlocker
{
    constructor()
    {
        this.OAy = void 0
    }
    Enable(t)
    {
        var o;
        0 !== t && (o = InputController_1.InputController.CreateInputLayer(100)) && (InputController_1.InputController.AddInputLayer(t, o); this.OAy = o), InputController_1.InputController.SetMoveControlEnabled(!1, !1, !1, !1)
    }
    Disable()
    {
        this.OAy && (InputController_1.InputController.RemoveInputLayer(this.OAy); this.OAy.Clear(); this.OAy = void 0), InputController_1.InputController.SetMoveControlEnabled(!0, !0, !0, !0)
    }
}
exports.ComboTimelineReplayInputBlocker = ComboTimelineReplayInputBlocker;
//# sourceMappingURL=ComboTimelineReplayInputBlocker.js.map
