"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPnlBackpackGrid = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
class DangoBrawlPnlBackpackGrid extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this._nv = new DangoBrawlInterface_1.PanelPos(0, 0);
        this.ac = DangoBrawlDefine_1.EDangoBrawlGridState.Default
    }
    get MyPanelPos()
    {
        return this._nv
    }
    get MyState()
    {
        return this.ac
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    BindData(e)
    {
        this._nv = e;
        this.SetGridState(DangoBrawlDefine_1.EDangoBrawlGridState.Default)
    }
    SetGridState(e)
    {
        this.ac = e;
        this.GetItem(0)?.SetUIActive(e === DangoBrawlDefine_1.EDangoBrawlGridState.Success);
        this.GetItem(1)?.SetUIActive(e === DangoBrawlDefine_1.EDangoBrawlGridState.Fail)
    }
}
exports.DangoBrawlPnlBackpackGrid = DangoBrawlPnlBackpackGrid;
//# sourceMappingURL=DangoBrawlPnlBackpackGrid.js.map
