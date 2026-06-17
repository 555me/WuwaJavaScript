"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemHonamiShopView = void 0;
const UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemHonamiShopView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, a) {
        return 9 === a?.Type ? UiManager_1.UiManager.OpenViewByPlot("HonamiStoryShopView") : await UiManager_1
            .UiManager.OpenViewAsync("HonamiStoryShopView"), !0
    }
    GetViewName(e) {
        return "HonamiStoryShopView"
    }
}
exports.OpenSystemHonamiShopView = OpenSystemHonamiShopView;
//# sourceMappingURL=OpenSystemHonamiShop.js.map
