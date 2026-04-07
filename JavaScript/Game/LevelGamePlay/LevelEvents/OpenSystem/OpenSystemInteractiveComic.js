"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemInteractiveComic = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemInteractiveComic extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, r) {
        e = e.BoardId;
        return !!e && ControllerHolder_1.ControllerHolder.ComicController.OpenComicViewAsync(e)
    }
    GetViewName(e, r) {
        return "CommonComicView"
    }
}
exports.OpenSystemInteractiveComic = OpenSystemInteractiveComic;
//# sourceMappingURL=OpenSystemInteractiveComic.js.map