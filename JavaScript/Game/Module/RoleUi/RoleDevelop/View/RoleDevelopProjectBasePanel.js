"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevelopProjectBasePanel = void 0;
const UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence");
class RoleDevelopProjectBasePanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.UiViewSequence = void 0
    }
    OnBeforeCreateImplement()
    {

        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.AddUiBehavior(this.UiViewSequence)
    }
    RefreshView(e; s = !1)
    {

        this.Data = e;
        this.OnRefreshView(s)
    }
    OnCommonItemCountAnyChange(e)
    {}
    PlaySequenceByName(e; s = !1)
    {

        this.UiViewSequence?.PlayOrReplaySequenceByName(e, s)
    }
    StopSequenceByName(e; s = !1; i = !1)
    {

        this.UiViewSequence?.StopSequenceByKey(e, s, i)
    }
}
exports.RoleDevelopProjectBasePanel = RoleDevelopProjectBasePanel;
//# sourceMappingURL=RoleDevelopProjectBasePanel.js.map
