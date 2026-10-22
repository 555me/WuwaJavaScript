"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachinePauseCaptionPanel = exports.DollGrabMachinePauseItem = exports.DollGrabMachinePauseView = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ConfirmBoxDefine_1 = require("../../../Module/ConfirmBox/ConfirmBoxDefine");
GenericLayout_1 = require("../../../Module/Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Module/Util/LguiUtil");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
class DollGrabMachinePauseView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.A30 = void 0;
        this.CD0 = void 0;
        this.Kda = void 0;
        this.pD0 = void 0;
        this.fEv = void 0;
        this.CEv = void 0;
        this.pEv = void 0;
        this.vEv = void 0;
        this.Sui = void 0;
        this.D30 = () =>
        {
            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(528);
            e.FunctionMap.set(2, () =>
            {
                this.CloseMe(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.PreExitDollGrabMachine("Exit", !0)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
        };
        this.x30 = () =>
        {
            this.CloseMe(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.ResumeDollGrabMachine()
        };
        this.B30 = () => new DollGrabMachinePauseItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIText], [10, UE.UISprite], [11, UE.UIText], [12, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.D30], [5;
this.x30]]
    }
    async OnBeforeStartAsync()
    {
        this.Kda = new DollGrabMachinePauseCaptionPanel, await this.Kda.CreateByActorAsync(this.GetItem(12).GetOwner())
    }
    OnStart()
    {
        this.Sui = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.B30);
        this.CD0 = this.GetItem(3);
        this.A30 = this.GetItem(6);
        this.pD0 = this.GetItem(7);
        this.fEv = this.GetText(8);
        this.CEv = this.GetText(9);
        this.pEv = this.GetSprite(10);
        this.vEv = this.GetText(11)
    }
    async OnBeforeShowAsyncImplementImplement()
    {
        ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? this.RGd() : await this.LGd()
    }
    async LGd()
    {
        this.pD0?.SetUIActive(!1);
        this.CD0?.SetUIActive(!0);
        this.A30?.SetUIActive(!1);
        var e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.CurrentDropItemList;
        e && 0 !== e.length ? (this.CD0?.SetUIActive(!1); this.A30?.SetUIActive(!0), await this.Sui?.RefreshByDataAsync(e)) : (this.CD0?.SetUIActive(!0); this.A30?.SetUIActive(!1))
    }
    RGd()
    {
        this.CD0?.SetUIActive(!1);
        this.A30?.SetUIActive(!1);
        this.pD0?.SetUIActive(!0);
        var e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData;
        this.fEv?.SetText("" + e?.CurrentScore);
        this.CEv?.SetText("" + e?.CurrentAccumulatedScore);
        this.pEv?.SetUIActive(e?.IsFinalReward ?? !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.vEv, "KClaw_Infinite_Requirement", e?.TargetAccumulatedScore ?? "0")
    }
}
exports.DollGrabMachinePauseView = DollGrabMachinePauseView;
class DollGrabMachinePauseItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText]]
    }
    Refresh(e)
    {
        this.RefreshAsync(e)
    }
    async RefreshAsync(e)
    {
        this.GetText(1)?.SetText("x" + e.Count), await this.SetItemIconAsync(this.GetTexture(0), e.ItemId)
    }
    Clear()
    {}
    OnSelected(e)
    {}
    OnDeselected(e)
    {}
    GetKey(e, i)
    {
        return this.GridIndex
    }
}
exports.DollGrabMachinePauseItem = DollGrabMachinePauseItem;
class DollGrabMachinePauseCaptionPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.xpt = () =>
        {
            UiManager_1.UiManager.CloseView("DollGrabMachinePauseView"), ControllerHolder_1.ControllerHolder.DollGrabMachineController.ResumeDollGrabMachine()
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
exports.DollGrabMachinePauseCaptionPanel = DollGrabMachinePauseCaptionPanel;
//# sourceMappingURL=DollGrabMachinePauseView.js.map
