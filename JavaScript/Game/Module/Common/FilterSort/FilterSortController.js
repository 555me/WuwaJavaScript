"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FilterSortController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../../Ui/UiManager");
class FilterSortController extends UiControllerBase_1.UiControllerBase {
    static OpenFilterView(e) {
        var r = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(e.UniqueId),
            i = ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(r.ConfigId);
        i ? 2 === i.DataType || 4 === i.DataType ? UiManager_1.UiManager.OpenView("VisionFilterView", e) :
            22 === i.DataType || 21 === i.DataType || 23 === i.DataType ? UiManager_1.UiManager.OpenView(
                "PinballFilterView", e) : UiManager_1.UiManager.OpenView("FilterView", e) : Log_1.Log
            .CheckError() && Log_1.Log.Error("FilterSortView", 87, "找不到筛选配置", ["ConfigId:", r.ConfigId])
    }
    static OpenPhantomFilterView(e) {
        UiManager_1.UiManager.OpenView("PhantomFilterPopupView", e)
    }
    static OpenSortView(e) {
        UiManager_1.UiManager.OpenView("SortView", e)
    }
}
exports.FilterSortController = FilterSortController;
//# sourceMappingURL=FilterSortController.js.map
