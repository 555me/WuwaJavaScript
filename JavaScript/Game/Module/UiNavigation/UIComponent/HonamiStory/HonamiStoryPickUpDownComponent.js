"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryPickUpDownComponent = void 0;
const HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStoryPickUpDownComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase
{

    OnPress(o)
    {}
    OnRefreshSelfHotKeyState(o)
    {

        this.Logic ? this.SetVisibleMode(2, !0) : this.SetVisibleMode(2, !1)
    }
}
exports.HonamiStoryPickUpDownComponent = HonamiStoryPickUpDownComponent;
//# sourceMappingURL=HonamiStoryPickUpDownComponent.js.map
