"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LordGymThird5LoadingView = void 0;
const UE = require("ue");
LoadingViewBase_1 = require("../../Loading/View/LoadingViewBase");
class LordGymThird5LoadingView extends LoadingViewBase_1.LoadingViewBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [3, UE.UIItem]]
    }
    OnStart()
    {
        super.OnStart()
    }
    UpdateProgressRate(e)
    {}
    UpdateProgressValue(e)
    {
        this.SetTextProgressValue(0, e);
        this.uSv(e)
    }
    SetTextProgressValue(e, t)
    {
        t = Math.round(t);
        this.GetText(e).SetText(t.toString() + "%")
    }
    uSv(e)
    {
        e = .9 + (1.1 - .9) * e / 100;
        this.GetItem(3).SetUIItemScale(new UE.Vector(e, e, e))
    }
    OnLevelSequencePlayerBandStateChange(e)
    {
        this.PlaySequence("Start")
    }
}
exports.LordGymThird5LoadingView = LordGymThird5LoadingView;
//# sourceMappingURL=LordGymThird5LoadingView.js.map
