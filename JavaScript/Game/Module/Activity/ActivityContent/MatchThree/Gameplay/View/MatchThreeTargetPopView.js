"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeTargetPopView = exports.MatchThreeTargetPopParam = void 0;
const UE = require("ue");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
LevelGoal_1 = require("../Goals/LevelGoal");
class MatchThreeTargetPopParam
{
    constructor(e, t)
    {
        this.Goals = e;
        this.OnClosed = t
    }
}
exports.MatchThreeTargetPopParam = MatchThreeTargetPopParam;
class MatchThreeTargetPopView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.h7o = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {
        this.h7o = this.OpenParam;
        var e = (this.h7o?.Goals)?.[0];
        t = this.GetText(0);
        if (e)
            if (e instanceof LevelGoal_1.ReachScoreGoal) LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, "MatchThreeTarget_Score", e.Target);
            else
            {
                if (e instanceof LevelGoal_1.ClearTypeCountGoal)
                {
                    var i = 3 === e.TargetType ? "MatchThreeTarget_Charger" : 2 === e.TargetType ? "MatchThreeTarget_Hourglass" : void 0;
                    if (void 0 !== i) return void LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, i, e.Target)
                }
                t?.SetUIActive(!1)
            }
        else t?.ShowTextNew("MatchThreeTarget_None")
    }
    OnFinishShow()
    {
        this.CloseMe()
    }
    OnAfterDestroy()
    {
        this.h7o?.OnClosed();
        this.h7o = void 0
    }
}
exports.MatchThreeTargetPopView = MatchThreeTargetPopView;
//# sourceMappingURL=MatchThreeTargetPopView.js.map
