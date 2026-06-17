"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WheelTowerSeasonRewardInfoPanel = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
WheelTowerSeasonRewardInfoItem_1 = require("./WheelTowerSeasonRewardInfoItem");
class WheelTowerSeasonRewardInfoPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.PlaySwitchTween = void 0;
        this.ypt = void 0;
        this.jEC = void 0;
        this.qsi = void 0;
        this.etp = 0;
        this.Kei = 0;
        this.B5e = () =>
        {

            this.qsi && (0 < this.etp ? ControllerHolder_1.ControllerHolder.MotorcycleDiyController.OpenMotorGeneralPreviewView(this.etp) : ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.qsi[0].ItemId))
        };
        this.qLn = () =>
        {

            this.Kei--;
            this.Kei = MathUtils_1.MathUtils.Clamp(this.Kei, 0; this.ypt.length - 1);
            this.ypt && (this.PlaySwitchTween?.(); this.bl(this.ypt[this.Kei]))
        };
        this.GLn = () =>
        {

            this.Kei++;
            this.Kei = MathUtils_1.MathUtils.Clamp(this.Kei, 0; this.ypt.length - 1);
            this.ypt && (this.PlaySwitchTween?.(); this.bl(this.ypt[this.Kei]))
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.B5e], [3;
this.qLn], [4;
this.GLn]]
    }
    async OnBeforeStartAsync()
    {

        this.jEC = new WheelTowerSeasonRewardInfoItem_1.WheelTowerSeasonRewardInfoItem, await this.jEC.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())
    }
    RefreshDataList(t)
    {

        let i = (this.ypt = t).length - 1;
        for (let e = 0; e < t.length; e++)
            if (!t[e].IsReceived)
            {

                i = e;
                break
            } this.Kei = i;
        this.bl(t[i])
    }
    bl(e)
    {

        var t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.DropId)[0];
        t = (this.jEC.Refresh(t); this.qsi = t; this.etp = e.MotorPreviewId, ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t[0].ItemId));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "WheelTower_SeasonScore_TotalScoreGet", e.Score);
        this.GetButton(3).RootUIComp.SetUIActive(0 < this.Kei);
        this.GetButton(4).RootUIComp.SetUIActive(this.Kei < this.ypt.length - 1)
    }
}
exports.WheelTowerSeasonRewardInfoPanel = WheelTowerSeasonRewardInfoPanel;
//# sourceMappingURL=WheelTowerSeasonRewardInfoPanel.js.map
