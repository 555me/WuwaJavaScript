"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LetterBlackScreenSuppressor = void 0;
const IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
Global_1 = require("../../../Global");
BlackScreenFadeController_1 = require("../../../Module/BlackScreen/BlackScreenFadeController");
LevelLoadingController_1 = require("../../../Module/LevelLoading/LevelLoadingController");
FADE_IN_DURATION_SEC = .001;
class LetterBlackScreenSuppressor
{
    constructor()
    {
        this.eLv = !1;
        this.kPv = IAction_1.EFadeInScreenShowType.Black
    }
    Suppress()
    {
        this.eLv || LevelLoadingController_1.LevelLoadingController.CheckIsOpen(3) && (this.eLv = !0; this.kPv = BlackScreenFadeController_1.BlackScreenFadeController.GetScreenColorType() ?? IAction_1.EFadeInScreenShowType.Black; Global_1.Global.CharacterCameraManager.FadeAmount = 0, LevelLoadingController_1.LevelLoadingController.CloseLoading(0))
    }
    async Restore()
    {
        this.eLv && (this.eLv = !1, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(0, 3, void 0, FADE_IN_DURATION_SEC; this.kPv, !1, !1))
    }
}
exports.LetterBlackScreenSuppressor = LetterBlackScreenSuppressor;
//# sourceMappingURL=LetterBlackScreenSuppressor.js.map
