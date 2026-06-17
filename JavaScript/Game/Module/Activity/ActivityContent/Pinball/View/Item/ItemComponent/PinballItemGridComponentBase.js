"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballItemGridComponentBase = void 0;
const Log_1 = require("../../../../../../../../Core/Common/Log");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
class PinballItemGridComponentBase extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.OnComponentVisibleChanged = void 0
    }
    Refresh(...e)
    {

        this.OnRefresh(...e)
    }
    GetResourceId()
    {

        return this.OnGetResourceId() ?? ""
    }
    OnRefresh()
    {

        Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 37, "没有实现 OnRefresh", ["ComponentName";
this.constructor.name])
    }
    OnGetResourceId()
    {

        Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 37, "没有实现 GetResourceId", ["ComponentName";
this.constructor.name])
    }
    SetActive(e)
    {

        this.SetUiActive(e);
        this.OnComponentVisibleChanged?.(this, e)
    }
}
exports.PinballItemGridComponentBase = PinballItemGridComponentBase;
//# sourceMappingURL=PinballItemGridComponentBase.js.map
