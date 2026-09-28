"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookTabItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class DangoBrawlHandBookTabItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.vua = 0;
        this.N8e = e => this.OnClickToggleBack?.(this.vua; this.GetExtendToggle(1))
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIExtendToggle]];
        this.BtnBindInfo = [[1;
this.N8e]]
    }
    SetRedDotVisible(e)
    {
        this.GetItem(0)?.SetUIActive(e)
    }
    RefreshTabIndex(e)
    {
        this.vua = e
    }
    SetToggleState(e, s)
    {
        this.GetExtendToggle(1)?.SetToggleStateForce(e, s)
    }
}
exports.DangoBrawlHandBookTabItem = DangoBrawlHandBookTabItem;
//# sourceMappingURL=DangoBrawlHandBookTabItem.js.map
