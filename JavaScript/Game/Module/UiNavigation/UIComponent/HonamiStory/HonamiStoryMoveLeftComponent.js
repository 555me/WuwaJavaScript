"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryMoveLeftComponent = void 0;
const HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStoryMoveLeftComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase
{

    OnPress(e)
    {

        this.Logic && this.Logic.JumpToPrevPanelNew()
    }
    OnRefreshSelfHotKeyState(e)
    {

        this.Logic ? this.SetVisibleMode(2, !0) : this.SetVisibleMode(2, !1)
    }
}
exports.HonamiStoryMoveLeftComponent = HonamiStoryMoveLeftComponent;
//# sourceMappingURL=HonamiStoryMoveLeftComponent.js.map
