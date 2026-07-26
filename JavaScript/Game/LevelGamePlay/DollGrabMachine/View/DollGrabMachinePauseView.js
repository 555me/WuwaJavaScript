"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachinePauseItem = exports.DollGrabMachinePauseView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ConfirmBoxDefine_1 = require("../../../Module/ConfirmBox/ConfirmBoxDefine");
GenericLayout_1 = require("../../../Module/Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Module/Util/LguiUtil");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class DollGrabMachinePauseView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.b30 = void 0;
        this.CD0 = void 0;
        this.pD0 = void 0;
        this.s0v = void 0;
        this.a0v = void 0;
        this.h0v = void 0;
        this.l0v = void 0;
        this.Sui = void 0;
        this.A30 = () =>
        {
            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(528);
            e.FunctionMap.set(2, () =>
            {
                this.CloseMe(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.PreExitDollGrabMachine("Exit", !0)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
        };
        this.U30 = () =>
        {
            this.CloseMe(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.ResumeDollGrabMachine()
        };
        this.D30 = () => new DollGrabMachinePauseItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIText], [10, UE.UISprite], [11, UE.UIText]];
        this.BtnBindInfo = [[4;
this.A30], [5;
this.U30]]
    }
    OnStart()
    {
        this.Sui = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.D30);
        this.CD0 = this.GetItem(3);
        this.b30 = this.GetItem(6);
        this.pD0 = this.GetItem(7);
        this.s0v = this.GetText(8);
        this.a0v = this.GetText(9);
        this.h0v = this.GetSprite(10);
        this.l0v = this.GetText(11)
    }
    async OnBeforeShowAsyncImplementImplement()
    {
        ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? this.RGd() : await this.LGd()
    }
    async LGd()
    {
        this.pD0?.SetUIActive(!1);
        this.CD0?.SetUIActive(!0);
        this.b30?.SetUIActive(!1);
        var e = [];
        i = ControllerHolder_1.ControllerHolder.DollGrabMachineController.CurrentDropItemList;
        if (i && 0 !== i.length)
        {
            this.CD0?.SetUIActive(!1);
            this.b30?.SetUIActive(!0);
            var t, s;
            r = new Map;
            for (const a of i)
            {
                var o = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(a);
                if (o && 0 < o.size)
                    for (var [h, n] of o) r.has(h) ? r.set(h, r.get(h) + n) : r.set(h, n)
            }
            for ([t, s] of r) e.push(
            {
                ItemId: t,
                Count: s
            });
            await this.Sui?.RefreshByDataAsync(e)
        }
        else this.CD0?.SetUIActive(!0);
        this.b30?.SetUIActive(!1)
    }
    RGd()
    {
        this.CD0?.SetUIActive(!1);
        this.b30?.SetUIActive(!1);
        this.pD0?.SetUIActive(!0);
        var e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData;
        this.s0v?.SetText("" + e?.CurrentScore);
        this.a0v?.SetText("" + e?.CurrentAccumulatedScore);
        this.h0v?.SetUIActive(e?.IsFinalReward ?? !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.l0v, "KClaw_Infinite_Requirement", e?.TargetAccumulatedScore ?? "0")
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
//# sourceMappingURL=DollGrabMachinePauseView.js.map
