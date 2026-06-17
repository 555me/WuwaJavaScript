"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffStartTrackPopupView = exports.SheriffStartTrackPopupViewData = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiViewData_1 = require("../../../Ui/Define/UiViewData");
LguiUtil_1 = require("../../Util/LguiUtil");
DELAY_CLOSE_TIME = 3e3;
class SheriffStartTrackPopupViewData extends UiViewData_1.UiViewData
{
    constructor()
    {
        super(...arguments);
        this.AnomalyId = 0
    }
}
exports.SheriffStartTrackPopupViewData = SheriffStartTrackPopupViewData;
class SheriffStartTrackPopupView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.IRe = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {
        var e = this.OpenParam;
        e && (e = ConfigManager_1.ConfigManager.SheriffConfig?.GetAnomalyConfigById(e.AnomalyId), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), e?.Name))
    }
    OnAfterPlayStartSequence()
    {
        this.IRe = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.IRe = void 0;
            this.CloseMe()
        }, DELAY_CLOSE_TIME)
    }
    OnBeforeDestroy()
    {
        void 0 !== this.IRe && (TimerSystem_1.TimerSystem.Remove(this.IRe); this.IRe = void 0)
    }
}
exports.SheriffStartTrackPopupView = SheriffStartTrackPopupView;
//# sourceMappingURL=SheriffStartTrackPopupView.js.map
