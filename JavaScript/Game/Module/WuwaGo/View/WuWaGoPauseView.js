"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoPauseView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
WuWaGoTimeStop_1 = require("../WuWaGoTimeStop");
class WuWaGoPauseView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.KDv = void 0;
        this.QJu = () =>
        {};
        this.sW0 = () =>
        {
            this.CloseMeAsync().then(() =>
            {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserRequestRollbackToSavePoint)
            })
        };
        this.JN0 = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "玩家主动退出玩法");
            this.CloseMeAsync().then(() =>
            {
                ControllerHolder_1.ControllerHolder.WuWaGoController.EndGameplay(!1)
            })
        };
        this.ZN0 = () =>
        {
            UiManager_1.UiManager.CloseView("WuWaGoPauseView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.QJu], [1;
this.sW0], [2;
this.JN0], [3;
this.ZN0]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync(), (this.GetButton(1)?.GetOwner()?.GetComponentByClass(UE.UIInteractionGroup.StaticClass()))?.SetInteractable(ControllerHolder_1.ControllerHolder.WuWaGoController.IsRollbackAvailable())
    }
    OnAddEventListener()
    {
        this.KDv = WuWaGoTimeStop_1.WuWaGoTimeStop.Begin("PauseView"), ControllerHolder_1.ControllerHolder.WuWaGoController.SetMainControlInputAccepting(!1)
    }
    OnRemoveEventListener()
    {
        void 0 !== this.KDv && (WuWaGoTimeStop_1.WuWaGoTimeStop.End(this.KDv); this.KDv = void 0), ControllerHolder_1.ControllerHolder.WuWaGoController.SetMainControlInputAccepting(!0)
    }
}
exports.WuWaGoPauseView = WuWaGoPauseView;
//# sourceMappingURL=WuWaGoPauseView.js.map
