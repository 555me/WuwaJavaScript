"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProjectionPhotoController = void 0;
const UiManager_1 = require("../../Ui/UiManager");
class ProjectionPhotoController {
    static StartProjectionPhotoGameplay(o, t, e, r, a, i, l, n) {
        UiManager_1.UiManager.OpenView("ProjectionPhotoView", {
            EntityId: o,
            ItemId: t,
            PhotoPath: e,
            HorizontalOriginValue: r,
            VerticalOriginValue: a,
            HorizontalTargetValue: i,
            VerticalTargetValue: l,
            FinishCallback: n
        })
    }
}
exports.ProjectionPhotoController = ProjectionPhotoController;
//# sourceMappingURL=ProjectionPhotoController.js.map