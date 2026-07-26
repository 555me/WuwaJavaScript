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
UiManager_1 = require("../../../../../../Ui/UiManager");
LogReportDefine_1 = require("../../../../../LogReport/LogReportDefine");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
WeaponTrialData_1 = require("../../../../../Weapon/Data/WeaponTrialData");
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
        this.Yep = 0;
        this.jav = 0;
        this.Kei = 0;
        this.B5e = () =>
        {
            var e;
            this.qsi && (0 < this.Yep ? (this.NPv(0, 0; this.Yep), ControllerHolder_1.ControllerHolder.MotorcycleDiyController.OpenMotorGeneralPreviewView(this.Yep)) : 0 < this.jav ? ((e = new WeaponTrialData_1.WeaponTrialData).SetTrialId(this.jav); e = {
                WeaponDataList: [e],
                SelectedIndex: 0
            }; this.NPv(0, 0; this.jav), UiManager_1.UiManager.OpenView("WeaponPreviewView", e)) : (e = this.qsi[0].ItemId; this.NPv(0, e, 0), ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e)))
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
    RefreshDataList(i)
    {
        let t = (this.ypt = i).length - 1;
        for (let e = 0; e < i.length; e++)
            if (!i[e].IsReceived)
            {
                t = e;
                break
            } this.Kei = t;
        this.bl(i[t])
    }
    bl(e)
    {
        var i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.DropId)[0];
        i = (this.jEC.Refresh(i, e.PreviewIcon); this.qsi = i; this.Yep = e.MotorPreviewId; this.jav = e.WeaponPreviewId, ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i[0].ItemId));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "WheelTower_SeasonScore_TotalScoreGet", e.Score);
        this.GetButton(3).RootUIComp.SetUIActive(0 < this.Kei);
        this.GetButton(4).RootUIComp.SetUIActive(this.Kei < this.ypt.length - 1)
    }
    NPv(e = 0; i = 0; t = 0)
    {
        var s = new LogReportDefine_1.NewTowerRewardPreviewEvent;
        s.i_goods_id = e;
        s.i_item_id = i;
        s.i_skin_id = t, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(s)
    }
}
exports.WheelTowerSeasonRewardInfoPanel = WheelTowerSeasonRewardInfoPanel;
//# sourceMappingURL=WheelTowerSeasonRewardInfoPanel.js.map
