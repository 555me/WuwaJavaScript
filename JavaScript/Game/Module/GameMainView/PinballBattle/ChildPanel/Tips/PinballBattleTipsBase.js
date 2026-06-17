"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballBattleTipsBase = void 0;
const TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../../../../../Game/Manager/ModelManager");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../../Ui/UiManager");
PinballDefine_1 = require("../../../../Activity/ActivityContent/Pinball/PinballDefine");
class PinballBattleTipsBase extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.sUC = void 0;
        this.tEt = PinballDefine_1.PINBALL_DEFAULT_TIPS_DURATION;
        this.PNo = void 0;
        this.ZCr = !1;
        this.DKp = !1;
        this.FQe = e =>
        {

            "PinballBattlePauseView" === e && this.sUC && !this.sUC.IsPause() && this.sUC.Pause()
        };
        this.$Ge = e =>
        {

            "PinballBattlePauseView" === e && this.sUC && this.sUC.IsPause() && this.sUC.Resume()
        }
    }
    OnStart()
    {

        var e = this.OpenParam;
        i = (this.DKp = e.MoveToBehind ?? !1, ModelManager_1.ModelManager.PinballModel?.GetBattleCenterRootItem());
        i && (this.SetParentUiItem(i); this.DKp) && this.GetRootItem()?.SetAsFirstHierarchy();
        this.PNo = e.CloseCallback;
        this.ZCr = e.AddMask ?? !1;
        this.ZCr && this.kEp(!0);
        this.tEt = e.CloseTime ?? PinballDefine_1.PINBALL_DEFAULT_TIPS_DURATION;
        this.dgp()
    }
    OnBeforeDestroy()
    {

        this.ggp();
        this.PNo?.();
        this.ZCr && this.kEp(!1)
    }
    dgp()
    {

        this.sUC || (this.sUC = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            this.CloseMe();
            this.sUC = void 0
        }; this.tEt))
    }
    ggp()
    {

        this.sUC && (TimerSystem_1.GameplayTimerSystem.Remove(this.sUC); this.sUC = void 0)
    }
    ResetCloseTimer()
    {

        this.ggp();
        this.dgp()
    }
    kEp(e)
    {

        UiManager_1.UiManager.GetViewByName("CommonGameMainView")?.SetMaskItemActive(e)
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
}
exports.PinballBattleTipsBase = PinballBattleTipsBase;
//# sourceMappingURL=PinballBattleTipsBase.js.map
