"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ZitherHighPitchComponent = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
HotKeyComponent_1 = require("../HotKeyComponent");
class ZitherHighPitchComponent extends HotKeyComponent_1.HotKeyComponent
{
    OnRefreshSelfHotKeyState(e)
    {
        ControllerHolder_1.ControllerHolder.MusicalInstrumentController.GetSubController(0)?.GetView() ? this.SetVisibleMode(2, !0) : this.SetVisibleMode(2, !1)
    }
    OnPress(e)
    {
        var o = ControllerHolder_1.ControllerHolder.MusicalInstrumentController.GetSubController(0);
        o && o.GetView()?.OnGamepadPressPitch(0)
    }
    OnRelease(e)
    {
        var o = ControllerHolder_1.ControllerHolder.MusicalInstrumentController.GetSubController(0);
        o && o.GetView()?.OnGamepadReleasePitch(0)
    }
}
exports.ZitherHighPitchComponent = ZitherHighPitchComponent;
//# sourceMappingURL=ZitherHighPitchComponent.js.map
