"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemHonamiMainView = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemHonamiMainView extends OpenSystemBase_1.OpenSystemBase {
    GetViewName(e, a) {
        return "HonamiStorySmallLoadingView"
    }
    async ExecuteOpenView(e, a) {
        return e.FightPreparationEntityId && e.FightPreparationUiCamera ? (e = {
                TalkEntityId: e.FightPreparationEntityId,
                UiCameraName: e.FightPreparationUiCamera
            }, 9 === a?.Type ? UiManager_1.UiManager.OpenViewByPlot("HonamiStoryMainView", e) :
            await UiManager_1.UiManager.OpenViewAsync("HonamiStorySmallLoadingView", e), !0) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("HonamiStory", 78,
                "打开界面配置异常，【穗波奇妙物语作战准备界面】类型界面需要有【作战准备界面UI相机】配置"), !1)
    }
}
exports.OpenSystemHonamiMainView = OpenSystemHonamiMainView;
//# sourceMappingURL=OpenSystemHonamiMainView.js.map
