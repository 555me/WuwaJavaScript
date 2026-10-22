"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoPauseCaptionPanel = exports.WuWaGoPauseView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
WuWaGoTimeStop_1 = require("../WuWaGoTimeStop");
class WuWaGoPauseView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.l0y = void 0;
        this.Kda = void 0;
        this.QJu = () =>
        {};
        this.pK0 = () =>
        {
            this.CloseMeAsync().then(() =>
            {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserRequestRollbackToSavePoint)
            })
        };
        this.D30 = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "玩家主动退出玩法");
            this.CloseMeAsync().then(() =>
            {
                ControllerHolder_1.ControllerHolder.WuWaGoController.EndGameplay(!1)
            })
        };
        this.x30 = () =>
        {
            UiManager_1.UiManager.CloseView("WuWaGoPauseView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.QJu], [1;
this.pK0], [2;
this.D30], [3;
this.x30]]
    }
    async OnBeforeStartAsync()
    {
        this.Kda = new WuWaGoPauseCaptionPanel, await super.OnBeforeStartAsync(), (this.GetButton(1)?.GetOwner()?.GetComponentByClass(UE.UIInteractionGroup.StaticClass()))?.SetInteractable(ControllerHolder_1.ControllerHolder.WuWaGoController.IsRollbackAvailable()), await this.Kda.CreateByActorAsync(this.GetItem(4).GetOwner())
    }
    OnAddEventListener()
    {
        this.l0y = WuWaGoTimeStop_1.WuWaGoTimeStop.Begin("PauseView"), ControllerHolder_1.ControllerHolder.WuWaGoController.SetMainControlInputAccepting(!1)
    }
    OnRemoveEventListener()
    {
        void 0 !== this.l0y && (WuWaGoTimeStop_1.WuWaGoTimeStop.End(this.l0y); this.l0y = void 0), ControllerHolder_1.ControllerHolder.WuWaGoController.SetMainControlInputAccepting(!0)
    }
}
exports.WuWaGoPauseView = WuWaGoPauseView;
class WuWaGoPauseCaptionPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.xpt = () =>
        {
            UiManager_1.UiManager.CloseView("WuWaGoPauseView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIItem], [5, UE.UIHorizontalLayout], [6, UE.UIHorizontalLayout], [7, UE.UIHorizontalLayout]];
        this.BtnBindInfo = [[3;
this.xpt]]
    }
    OnBeforeCreate()
    {
        this.RootItem?.SetUIActive(!0)
    }
}
exports.WuWaGoPauseCaptionPanel = WuWaGoPauseCaptionPanel;
//# sourceMappingURL=WuWaGoPauseView.js.map
