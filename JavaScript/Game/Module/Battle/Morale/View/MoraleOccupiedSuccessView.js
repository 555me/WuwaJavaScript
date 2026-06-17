"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MoraleOccupiedSuccessView = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
DELAY_CLOSE_TIME = 2e3;
class MoraleOccupiedSuccessView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.RL1 = void 0;
        this.xOi = void 0;
        this.AMe = () =>
        {

            this.svi()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIArtText], [1, UE.UIText]]
    }
    OnStart()
    {

        var e;
        this.RL1 = this.GetArtText(0);
        this.RL1 && (e = ModelManager_1.ModelManager.MoraleBattleModel.GetMoraleIndomitableLevel(); this.RL1.SetText(e.toString()))
    }
    OnBeforeShow()
    {}
    OnAfterShow()
    {

        this.Rbt()
    }
    OnBeforeDestroy()
    {

        this.YN1()
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart; this.AMe)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart; this.AMe)
    }
    svi()
    {

        this.IsHideOrHiding || this.CloseMe()
    }
    Rbt()
    {

        this.YN1();
        this.xOi = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            this.xOi = void 0;
            this.svi()
        }, DELAY_CLOSE_TIME)
    }
    YN1()
    {

        this.xOi && (TimerSystem_1.GameplayTimerSystem.Remove(this.xOi); this.xOi = void 0)
    }
}
exports.MoraleOccupiedSuccessView = MoraleOccupiedSuccessView;
//# sourceMappingURL=MoraleOccupiedSuccessView.js.map
