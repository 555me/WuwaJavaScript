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
        this.yEv = void 0;
        this.c$0 = void 0;
        this.SEv = void 0;
        this.MEv = void 0;
        this.EEv = void 0;
        this.IEv = void 0;
        this.e5v = void 0;
        this.A30 = void 0;
        this.mhS = !1;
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
            this.mhS = !0, ControllerHolder_1.ControllerHolder.DollGrabMachineController.ExitDollGrabMachine()
        };
        this.qW1 = () =>
        {
            var e, i;
            this.mhS = !0, ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode && ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData?.IsFinalReward ? (e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData, (i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(529)).SetTextArgs(e?.CurrentAccumulatedScore.toString() ?? "0", e?.TargetAccumulatedScore.toString() ?? "0"), i.FunctionMap.set(2, () =>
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
        this.c$0 = this.GetButton(1)?.GetOwner()?.GetComponentByClass(UE.UIItem.StaticClass());
        this.c$0?.SetUIActive(!0);
        this.SEv = this.GetText(7);
        this.MEv = this.GetText(8);
        this.EEv = this.GetSprite(9);
        this.IEv = this.GetText(10);
        this.yEv = this.GetItem(11);
        this.e5v = this.GetText(14);
        this.A30 = this.GetItem(4)
    }
    OnBeforeShow()
    {
        ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? this.RGd() : this.LGd();
        this.mhS = !1
    }
    OnBeforeHide()
    {
        this.mhS || ControllerHolder_1.ControllerHolder.DollGrabMachineController.RestartDollGrabMachine()
    }
    LGd()
    {
        this.pD0?.SetUIActive(!1);
        var e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.CurrentDropItemList;
        e = (e && 0 !== e.length ? (this.CD0?.SetUIActive(!1); this.vD0?.SetUIActive(!0); this.A30?.SetUIActive(!0); this.Sui?.RefreshByData(e)) : (this.CD0?.SetUIActive(!0); this.vD0?.SetUIActive(!1); this.A30?.SetUIActive(!1)), ControllerHolder_1.ControllerHolder.DollGrabMachineController.LeaveDollCount);
        0 === e ? this.c$0?.SetUIActive(!1) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.e5v, "PrefabTextItem_3391462024_Text", e)
    }
    RGd()
    {
        this.pD0?.SetUIActive(!0);
        this.CD0?.SetUIActive(!1);
        this.vD0?.SetUIActive(!1);
        this.e5v?.SetUIActive(!1);
        var e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData;
        if (e)
            if (this.SEv?.SetText("" + e.CurrentScore); this.MEv?.SetText("" + e.CurrentAccumulatedScore); this.EEv?.SetUIActive(e.IsFinalReward); this.IEv?.SetText("" + e.TargetAccumulatedScore), LguiUtil_1.LguiUtil.SetLocalTextNew(this.IEv, "KClaw_Infinite_Requirement", e?.TargetAccumulatedScore ?? "0"), e.IsFirstGetReward)
            {
                this.yEv?.SetUIActive(!0);
                var i = [];
                e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(e.DropId);
                if (e && 0 < e.size)
                    for (var [t, s] of e) i.push(
                    {
                        ItemId: t,
                        Count: s
                    });
                this.Sui?.RefreshByData(i)
            }
        else this.yEv?.SetUIActive(!1)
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
