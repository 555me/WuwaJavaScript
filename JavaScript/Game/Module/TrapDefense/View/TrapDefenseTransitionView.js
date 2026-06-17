"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseTransitionView = void 0;
const UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class TrapDefenseTransitionView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.OpenParam = void 0
    }
    OnStart()
    {}
    OnFinishShow()
    {

        this.CloseMe()
    }
    OnBeforePlayCloseSequence()
    {

        this.OpenParam?.BeforeCloseCallback?.()
    }
}
exports.TrapDefenseTransitionView = TrapDefenseTransitionView;
//# sourceMappingURL=TrapDefenseTransitionView.js.map
