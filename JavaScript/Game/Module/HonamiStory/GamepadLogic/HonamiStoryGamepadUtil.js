"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryGamepadUtil = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
class HonamiStoryGamepadUtil
{

    static HideAllTips()
    {

        var a = UiManager_1.UiManager.GetViewByName("HonamiStoryBackpackView");
        a = (a && a.HideAllTips(), UiManager_1.UiManager.GetViewByName("HonamiStoryBackpackView"));
        a && a.HideAllTips()
    }
    static EnterMask()
    {

        var a = UiManager_1.UiManager.GetViewByName("HonamiStoryBackpackView");
        a = (a && a.OnEnterGamepadMask(), UiManager_1.UiManager.GetViewByName("HonamiStoryPickUpBackpackView"));
        a && a.OnEnterGamepadMask()
    }
    static ExitMask()
    {

        var a = UiManager_1.UiManager.GetViewByName("HonamiStoryBackpackView");
        a = (a && a.OnExitGamepadMask(), UiManager_1.UiManager.GetViewByName("HonamiStoryPickUpBackpackView"));
        a && a.OnExitGamepadMask()
    }
}
exports.HonamiStoryGamepadUtil = HonamiStoryGamepadUtil;
//# sourceMappingURL=HonamiStoryGamepadUtil.js.map
