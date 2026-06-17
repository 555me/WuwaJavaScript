"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SeekTraceGridStateView = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class SeekTraceGridStateView extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    Refresh(e, s, t)
    {

        var r = this.GetItem(0);
        a = this.GetItem(1);
        switch (e)
        {

            case 0:
                r.SetUIActive(!1);
                a.SetUIActive(!1);
                break;
            case 1:
                r.SetUIActive(!1);
                a.SetUIActive(!0);
                break;
            case 2:
                r.SetUIActive(!0);
                r.SetChangeColor(!0, r.changeColor);
                a.SetUIActive(!0);
                break;
            case 3:
                r.SetUIActive(!0);
                r.SetChangeColor(!1, r.changeColor);
                a.SetUIActive(!1)
        }
    }
    Clear()
    {}
    OnSelected(e)
    {}
    OnDeselected(e)
    {}
    GetKey(e, s)
    {

        return this.GridIndex
    }
}
exports.SeekTraceGridStateView = SeekTraceGridStateView;
//# sourceMappingURL=SeekTraceGridStateView.js.map
