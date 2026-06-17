"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemTakePhotoView = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    TsInteractionUtils_1 = require("../../../Module/Interaction/TsInteractionUtils"),
    UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemTakePhotoView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, r) {
        var o = new CustomPromise_1.CustomPromise;
        return ControllerHolder_1.ControllerHolder.PhotographController.CameraCaptureType = 1, UiManager_1
            .UiManager.IsViewOpen("PhotographView") || ControllerHolder_1.ControllerHolder.PhotographController
            .TryOpenPhotograph(1) && (TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(
                "PhotographView"), o.SetResult(!0)), await o.Promise, !0
    }
    GetViewName(e) {
        return "PhotographView"
    }
}
exports.OpenSystemTakePhotoView = OpenSystemTakePhotoView;
//# sourceMappingURL=OpenSystemTakePhotoView.js.map
