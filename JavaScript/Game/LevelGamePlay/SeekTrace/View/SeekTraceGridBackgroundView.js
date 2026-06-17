"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SeekTraceGridBackgroundView = void 0;
const UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class SeekTraceGridBackgroundView extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0
    }
    Refresh(e, s, r)
    {

        e || this.GetRootItem().SetAlpha(0)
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
exports.SeekTraceGridBackgroundView = SeekTraceGridBackgroundView;
//# sourceMappingURL=SeekTraceGridBackgroundView.js.map
