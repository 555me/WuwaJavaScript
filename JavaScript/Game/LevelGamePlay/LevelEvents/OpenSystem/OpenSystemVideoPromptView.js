"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemVideoPromptView = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemVideoPromptView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, r) {
        e = e.PictureCaptionConfig;
        return e.UiPrefabId ? (await ControllerHolder_1.ControllerHolder.PlotCaptionImageController.OpenAsync(e
            .UiPrefabId, e.Duration, e.UiAnimConfig), !0) : this.vU0(e)
    }
    async vU0(e) {
        e = {
            TextureId: e.PictureCaption,
            AutoCloseTime: e.Duration
        };
        return await UiManager_1.UiManager.OpenViewAsync("VideoPromptView", e), !0
    }
    GetViewName(e) {
        return e.PictureCaptionConfig?.UiPrefabId ? "PlotCaptionImageView" : "VideoPromptView"
    }
}
exports.OpenSystemVideoPromptView = OpenSystemVideoPromptView;
//# sourceMappingURL=OpenSystemVideoPromptView.js.map
