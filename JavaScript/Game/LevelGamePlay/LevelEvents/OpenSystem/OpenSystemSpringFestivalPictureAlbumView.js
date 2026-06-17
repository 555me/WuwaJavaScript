"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemSpringFestivalPictureAlbumView = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemSpringFestivalPictureAlbumView extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, i)
    {

        e = {

            OpenTab: 0 === (e?.BoardId ?? 0) ? 0 : 1
        };
        return await UiManager_1.UiManager.OpenViewAsync("Spring26AlbumView", e), !0
    }
    GetViewName(e)
    {

        return "Spring26AlbumView"
    }
}
exports.OpenSystemSpringFestivalPictureAlbumView = OpenSystemSpringFestivalPictureAlbumView;
//# sourceMappingURL=OpenSystemSpringFestivalPictureAlbumView.js.map
