"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ProjectionPhotoController = void 0;
const UiManager_1 = require("../../Ui/UiManager");
class ProjectionPhotoController
{

    static StartProjectionPhotoGameplay(o, t, e, r)
    {

        UiManager_1.UiManager.OpenView("ProjectionPhotoView",
        {

            EntityId: o,
            PbDataId: t,
            Config: e,
            FinishCallback: r
        })
    }
}
exports.ProjectionPhotoController = ProjectionPhotoController;
//# sourceMappingURL=ProjectionPhotoController.js.map
