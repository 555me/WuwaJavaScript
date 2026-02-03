"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemVideoPromptView = void 0;
const UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemVideoPromptView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, t) {
        e = {
            TextureId: e.PictureCaptionConfig.PictureCaption,
            AutoCloseTime: e.PictureCaptionConfig.Duration
        };
        return await UiManager_1.UiManager.OpenViewAsync("VideoPromptView", e), !0
    }
    GetViewName(e) {
        return "VideoPromptView"
    }
}
exports.OpenSystemVideoPromptView = OpenSystemVideoPromptView;
//# sourceMappingURL=OpenSystemVideoPromptView.js.map