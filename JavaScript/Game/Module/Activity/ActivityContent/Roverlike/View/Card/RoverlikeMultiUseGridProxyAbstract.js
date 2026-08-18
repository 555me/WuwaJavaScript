"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeMultiUseGridProxyAbstract = void 0;
const UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class RoverlikeMultiUseGridProxyAbstract extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0
    }
    Refresh(e, s, t)
    {}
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
exports.RoverlikeMultiUseGridProxyAbstract = RoverlikeMultiUseGridProxyAbstract;
//# sourceMappingURL=RoverlikeMultiUseGridProxyAbstract.js.map
