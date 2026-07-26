"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineCaptionPanel = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
CommonCurrencyItem_1 = require("../../../Module/Common/CommonCurrencyItem");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class DollGrabMachineCaptionPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.AJ0 = void 0;
        this.jxe = void 0;
        this.xpt = () =>
        {
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.PauseDollGrabMachine()
        };
        this.epp = () =>
        {
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.PauseDollGrabMachine(!0)
        };
        this.cD0 = () =>
        {
            this.oxv(!1)
        };
        this.rO0 = () =>
        {
            this.oxv(!0), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode || this.GetItem(4).SetUIActive(!0)
        };
        this._D0 = () =>
        {
            this.oxv(!1), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.nxv), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode || this.GetItem(4).SetUIActive(!1)
        };
        this.nxv = () =>
        {
            this.oxv(!0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIItem], [5, UE.UIHorizontalLayout], [6, UE.UIHorizontalLayout], [7, UE.UIHorizontalLayout]];
        this.BtnBindInfo = [[3;
this.xpt], [2;
this.epp]]
    }
    async OnBeforeStartAsync()
    {
        var e;
        ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode || (await (e = new CommonCurrencyItem_1.CommonCurrencyItem).CreateThenShowByResourceIdAsync("UiItem_Cost"; this.GetItem(4)), e.RefreshTemp(2); e.SetButtonActive(!1))
    }
    OnBeforeCreate()
    {
        this.RootItem?.SetUIActive(!0);
        this.jxe = this.GetButton(3);
        this.AJ0 = this.GetButton(2);
        this.jxe?.SetSelfInteractive(!0);
        this.AJ0?.SetSelfInteractive(!0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.cD0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.rO0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineStartCoolDown; this._D0)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.cD0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.rO0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineStartCoolDown; this._D0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.nxv) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.nxv)
    }
    oxv(e)
    {
        this.jxe?.SetSelfInteractive(e);
        this.AJ0?.SetSelfInteractive(e)
    }
}
exports.DollGrabMachineCaptionPanel = DollGrabMachineCaptionPanel;
//# sourceMappingURL=DollGrabMachineCaptionPanel.js.map
