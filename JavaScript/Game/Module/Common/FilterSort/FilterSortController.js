"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FilterSortController = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../../Ui/UiManager");
class FilterSortController extends UiControllerBase_1.UiControllerBase {
    static OpenFilterView(e) {
        var r = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(e.UniqueId);
        2 === r.ConfigId || 4 === r.ConfigId ? UiManager_1.UiManager.OpenView("VisionFilterView", e) : UiManager_1.UiManager.OpenView("FilterView", e)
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