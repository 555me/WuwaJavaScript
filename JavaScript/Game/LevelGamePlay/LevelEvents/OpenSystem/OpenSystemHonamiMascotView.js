"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemHonamiMascotView = void 0;
const UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemHonamiMascotView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, t) {
        return 9 === t?.Type ? UiManager_1.UiManager.OpenViewByPlot("HonamiStoryMascotCollectBookView") :
            await UiManager_1.UiManager.OpenViewAsync("HonamiStoryMascotCollectBookView"), !0
    }
    GetViewName(e) {
        return "HonamiStoryMascotCollectBookView"
    }
}
exports.OpenSystemHonamiMascotView = OpenSystemHonamiMascotView;
//# sourceMappingURL=OpenSystemHonamiMascotView.js.map
