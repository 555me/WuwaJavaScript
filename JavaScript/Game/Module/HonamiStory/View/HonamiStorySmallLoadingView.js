"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStorySmallLoadingView = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
class HonamiStorySmallLoadingView extends UiViewBase_1.UiViewBase
{

    OnStart()
    {

        const e = void 0 !== this.OpenParam;
        let i = void 0;
        this.UiViewSequence?.AddSequenceFinishEvent("Start", () =>
        {

            e ? UiManager_1.UiManager.OpenViewAsync("HonamiStoryMainView"; this.OpenParam).then(e =>
            {

                e && (i = e);
                this.CloseMe()
            }) : TimerSystem_1.GameplayTimerSystem.Next(() =>
            {

                this.CloseMe()
            })
        });
        this.UiViewSequence?.AddSequenceFinishEvent("Close", () =>
        {

            var e;
            i && (e = UiManager_1.UiManager.GetView(i)) && e.RefreshSpecialButtonsStates()
        })
    }
}
exports.HonamiStorySmallLoadingView = HonamiStorySmallLoadingView;
//# sourceMappingURL=HonamiStorySmallLoadingView.js.map
