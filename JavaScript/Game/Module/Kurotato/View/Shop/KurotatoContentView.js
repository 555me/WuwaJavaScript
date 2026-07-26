"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoContentView = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
class KurotatoContentView extends UiViewBase_1.UiViewBase
{
    OnBeforeShow()
    {
        0 === ModelManager_1.ModelManager.KurotatoModel.GetStep() && this.CloseMe()
    }
}
exports.KurotatoContentView = KurotatoContentView;
//# sourceMappingURL=KurotatoContentView.js.map
