"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ZitherCameraZoomComponent = void 0;
const Info_1 = require("../../../../../Core/Common/Info");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
HotKeyComponent_1 = require("../HotKeyComponent");
class ZitherCameraZoomComponent extends HotKeyComponent_1.HotKeyComponent
{
    OnRefreshSelfHotKeyState(e)
    {
        var o = ControllerHolder_1.ControllerHolder.MusicalInstrumentController.GetSubController(0);
        this.SetVisibleMode(2, void 0 !== o && Info_1.Info.IsInGamepad())
    }
    OnInputAxis(e, o)
    {
        ControllerHolder_1.ControllerHolder.MusicalInstrumentController.GetSubController(0)?.OnGamepadCameraZoom(e, o)
    }
}
exports.ZitherCameraZoomComponent = ZitherCameraZoomComponent;
//# sourceMappingURL=ZitherCameraZoomComponent.js.map
