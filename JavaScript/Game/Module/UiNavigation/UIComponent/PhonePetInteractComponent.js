"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhonePetInteractComponent = void 0;
const HotKeyComponent_1 = require("./HotKeyComponent");
class PhonePetInteractComponent extends HotKeyComponent_1.HotKeyComponent
{
    constructor()
    {
        super(...arguments);
        this.hSM = void 0
    }
    SetDataCallback(t)
    {
        this.hSM = t
    }
    OnPress(t)
    {
        this.hSM?.()
    }
    OnRefreshSelfHotKeyState(t)
    {
        this.SetVisibleMode(2, void 0 !== this.hSM)
    }
    OnIsOccupancyFightInput()
    {
        return !1
    }
    OnClear()
    {
        super.OnClear();
        this.hSM = void 0
    }
}
exports.PhonePetInteractComponent = PhonePetInteractComponent;
//# sourceMappingURL=PhonePetInteractComponent.js.map
