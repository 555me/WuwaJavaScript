"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RacingBetsMatchItemBase = void 0;
const UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiViewSequence_1 = require("../../../../../Ui/Base/UiViewSequence");
class RacingBetsMatchItemBase extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.DangoLayout = void 0;
        this.UiLevelSequence = void 0
    }
    OnBeforeCreate()
    {

        this.UiLevelSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.AddUiBehavior(this.UiLevelSequence)
    }
    PlayAnim()
    {

        this.UiLevelSequence?.PlaySequence("Start");
        this.DangoLayout?.PlayGridAnim()
    }
}
exports.RacingBetsMatchItemBase = RacingBetsMatchItemBase;
//# sourceMappingURL=RacingBetsMatchItemBase.js.map
