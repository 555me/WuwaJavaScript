"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LongPressComponent = void 0;
const UiNavigationNewController_1 = require("../New/UiNavigationNewController");
HotKeyComponent_1 = require("./HotKeyComponent");
class LongPressComponent extends HotKeyComponent_1.HotKeyComponent
{

    OnRelease(e)
    {

        UiNavigationNewController_1.UiNavigationNewController.SimulationPointUp(e.BindButtonTag, e.Id)
    }
    OnPress(e)
    {

        UiNavigationNewController_1.UiNavigationNewController.SimulationPointDown(e.BindButtonTag, e.Id)
    }
}
exports.LongPressComponent = LongPressComponent;
//# sourceMappingURL=LongPressComponent.js.map
