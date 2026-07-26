"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineEndSuccessfulItem = exports.DollGrabMachineSeltView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
LevelSequencePlayer_1 = require("../../../Module/Common/LevelSequencePlayer");
ConfirmBoxDefine_1 = require("../../../Module/ConfirmBox/ConfirmBoxDefine");
GenericLayout_1 = require("../../../Module/Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Module/Util/LguiUtil");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
DollGrabSmallItemGrid_1 = require("./DollGrabSmallItemGrid");
class DollGrabMachineSeltView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Sui = void 0;
        this.CD0 = void 0;
        this.pD0 = void 0;
        this.vD0 = void 0;
        this.yD0 = void 0;
        this._0v = void 0;
        this.jj0 = void 0;
        this.u0v = void 0;
        this.c0v = void 0;
        this.d0v = void 0;
        this.m0v = void 0;
        this.sxv = void 0;
        this.b30 = void 0;
        this.SD0 = () =>
        {
            var e = new DollGrabSmallItemGrid_1.DollGrabSmallItemGrid;
            return e.BindOnExtendToggleRelease(this.Qbi), e.BindOnCanExecuteChange(() => !1), e
        };
        this.Qbi = e =>
        {
            e.MediumItemGrid.IsHover && (e = e.Data, ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e.ItemId))
        };
        this.OW1 = () =>
        {
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.ExitDollGrabMachine()
        };
        this.qW1 = () =>
        {
            var e, i;
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode && ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData?.IsFinalReward ? (e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData, (i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(529)).SetTextArgs(e?.CurrentAccumulatedScore.toString() ?? "0", e?.TargetAccumulatedScore.toString() ?? "0"), i.FunctionMap.set(2, () =>
            {
                this.CloseMe(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.RestartDollGrabMachine()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : ControllerHolder_1.ControllerHolder.DollGrabMachineController.RestartDollGrabMachine()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIText], [8, UE.UIText], [9, UE.UISprite], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIHorizontalLayout], [13, UE.UIItem], [14, UE.UIText]];
        this.BtnBindInfo = [[0;
this.OW1], [1;
this.qW1]]
    }
    async OnBeforeStartAsync()
    {
        this.yD0 = new DollGrabMachineEndSuccessfulItem, await this.yD0.CreateThenShowByResourceIdAsync("UiItem_ComSuccessful"; this.GetItem(2), !0);
        this.Sui = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(12); this.SD0);
        this.pD0 = this.GetItem(6);
        this.CD0 = this.GetItem(3);
        this.vD0 = this.GetItem(5);
        this.jj0 = this.GetButton(1)?.GetOwner()?.GetComponentByClass(UE.UIItem.StaticClass());
        this.jj0?.SetUIActive(!0);
        this.u0v = this.GetText(7);
        this.c0v = this.GetText(8);
        this.d0v = this.GetSprite(9);
        this.m0v = this.GetText(10);
        this._0v = this.GetItem(11);
        this.sxv = this.GetText(14);
        this.b30 = this.GetItem(4)
    }
    OnBeforeShow()
    {
        ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? this.RGd() : this.LGd()
    }
    LGd()
    {
        this.pD0?.SetUIActive(!1);
        var e = [];
        i = ControllerHolder_1.ControllerHolder.DollGrabMachineController.CurrentDropItemList;
        if (i && 0 !== i.length)
        {
            this.CD0?.SetUIActive(!1);
            this.vD0?.SetUIActive(!0);
            this.b30?.SetUIActive(!0);
            for (const o of i)
            {
                var t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(o);
                if (t && 0 < t.size)
                    for (var [r, s] of t) e.push(
                    {
                        ItemId: r,
                        Count: s
                    })
            }
            this.Sui?.RefreshByData(e)
        }
        else this.CD0?.SetUIActive(!0);
        this.vD0?.SetUIActive(!1);
        this.b30?.SetUIActive(!1);
        i = ControllerHolder_1.ControllerHolder.DollGrabMachineController.LeaveDollCount;
        0 === i ? this.jj0?.SetUIActive(!1) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.sxv, "PrefabTextItem_3391462024_Text", i)
    }
    RGd()
    {
        this.pD0?.SetUIActive(!0);
        this.CD0?.SetUIActive(!1);
        this.vD0?.SetUIActive(!1);
        this.sxv?.SetUIActive(!1);
        var e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData;
        if (e)
            if (this.u0v?.SetText("" + e.CurrentScore); this.c0v?.SetText("" + e.CurrentAccumulatedScore); this.d0v?.SetUIActive(e.IsFinalReward); this.m0v?.SetText("" + e.TargetAccumulatedScore), LguiUtil_1.LguiUtil.SetLocalTextNew(this.m0v, "KClaw_Infinite_Requirement", e?.TargetAccumulatedScore ?? "0"), e.IsFirstGetReward)
            {
                this._0v?.SetUIActive(!0);
                var i = [];
                e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(e.DropId);
                if (e && 0 < e.size)
                    for (var [t, r] of e) i.push(
                    {
                        ItemId: t,
                        Count: r
                    });
                this.Sui?.RefreshByData(i)
            }
        else this._0v?.SetUIActive(!1)
    }
}
exports.DollGrabMachineSeltView = DollGrabMachineSeltView;
class DollGrabMachineEndSuccessfulItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIButtonComponent]]
    }
    OnBeforeShow()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.$pt?.PlayLevelSequenceByName("Start")
    }
}
exports.DollGrabMachineEndSuccessfulItem = DollGrabMachineEndSuccessfulItem;
//# sourceMappingURL=DollGrabMachineSeltView.js.map
