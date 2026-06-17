"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ComicController = void 0;
const UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager");
class ComicController extends UiControllerBase_1.UiControllerBase {
        static OpenComicView(e) {
            UiManager_1.UiManager.OpenView("CommonComicView", e)
        }
        static async OpenComicViewAsync(e) {
            return void 0 !== await UiManager_1.UiManager.OpenViewAsync("CommonComicView", e)
        }
        static OnClear() {
            return !(this.IsFadeBeforeHide = !1)
        }
    }(exports.ComicController = ComicController)
    .IsFadeBeforeHide = !1;
//# sourceMappingURL=ComicController.js.map
