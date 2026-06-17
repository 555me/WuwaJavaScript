"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryLookComponent = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
ClickBtnInsideReleaseComponent_1 = require("../ClickBtnInsideReleaseComponent");
class HonamiStoryLookComponent extends ClickBtnInsideReleaseComponent_1.ClickBtnInsideReleaseComponent
{

    OnRefreshSelfHotKeyState(e)
    {

        var o = ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic();
        o ? this.SetVisibleMode(2, !o.GetSelectItem()) : this.SetVisibleMode(2, !1)
    }
}
exports.HonamiStoryLookComponent = HonamiStoryLookComponent;
//# sourceMappingURL=HonamiStroyLookComponent.js.map
