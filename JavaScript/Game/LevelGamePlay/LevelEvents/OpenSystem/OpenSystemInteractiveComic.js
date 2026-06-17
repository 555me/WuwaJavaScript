"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemInteractiveComic = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemInteractiveComic extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, r)
    {

        var t = e.BoardId;
        if (!t) return !1;
        ControllerHolder_1.ControllerHolder.ComicController.IsFadeBeforeHide = e.FadeInScreenWhenClose ?? !1;
        t = {

            ComicId: t,
            FadeBeforeHide: e.FadeInScreenWhenClose
        };
        return ControllerHolder_1.ControllerHolder.ComicController.OpenComicViewAsync(t)
    }
    GetViewName(e, r)
    {

        return "CommonComicView"
    }
}
exports.OpenSystemInteractiveComic = OpenSystemInteractiveComic;
//# sourceMappingURL=OpenSystemInteractiveComic.js.map
