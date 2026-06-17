"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryMoveRightComponent = void 0;
const HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStoryMoveRightComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase
{

    OnPress(o)
    {

        this.Logic && this.Logic.JumpToNextPanelNew()
    }
    OnRefreshSelfHotKeyState(o)
    {

        this.Logic ? this.SetVisibleMode(2, !0) : this.SetVisibleMode(2, !1)
    }
}
exports.HonamiStoryMoveRightComponent = HonamiStoryMoveRightComponent;
//# sourceMappingURL=HonamiStoryMoveRightComponent.js.map
