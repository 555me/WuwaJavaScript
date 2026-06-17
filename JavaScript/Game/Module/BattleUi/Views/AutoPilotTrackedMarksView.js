"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AutoPilotTrackedMarksView = void 0;
const AutoPilotTrackMark_1 = require("./AutoPilotTrackMark");
BattleChildView_1 = require("./BattleChildView/BattleChildView");
class AutoPilotTrackedMarksView extends BattleChildView_1.BattleChildView
{

    constructor()
    {

        super(...arguments);
        this.j7m = void 0
    }
    Initialize(t)
    {

        super.Initialize(t);
        this.j7m = new AutoPilotTrackMark_1.AutoPilotTrackMark;
        this.j7m.Initialize(this.RootItem)
    }
    Reset()
    {

        super.Reset();
        this.j7m?.Destroy();
        this.j7m = void 0
    }
    OnShowBattleChildViewPanel()
    {

        this.j7m?.OnUiShow()
    }
    Update(t)
    {

        this.j7m?.Update(t)
    }
    OnHideBattleChildViewPanel()
    {

        this.j7m?.OnUiHide()
    }
    DestroyOverride()
    {

        return !0
    }
}
exports.AutoPilotTrackedMarksView = AutoPilotTrackedMarksView;
//# sourceMappingURL=AutoPilotTrackedMarksView.js.map
