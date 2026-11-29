"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExecutionPanelBase = void 0;
const UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class ExecutionPanelBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ExecutionUiType = 0
    }
    Init(e)
    {}
    ShowByEntity(e, t)
    {}
    HideByEntity(e)
    {}
    GetExecutionItem()
    {}
    Tick(e)
    {}
}
exports.ExecutionPanelBase = ExecutionPanelBase;
//# sourceMappingURL=ExecutionPanelBase.js.map
