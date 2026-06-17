"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WuWuLogisticsRewardPreviewPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
class WuWuLogisticsRewardPreviewPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Pnp = 0;
        this.CNe = void 0;
        this.bOe = void 0;
        this.ConfirmQuick = void 0;
        this.W2e = () =>
        {

            var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return t.ShowReceivedCallBack = () => this.CNe.GetTaskPackById(this.Pnp)?.HadReward ?? !1, t
        };
        this.p5t = () =>
        {

            this.CNe && this.CNe.TargetPackHasReceiveReward(this.Pnp) && ActivityControllerHolder_1.ActivityControllerHolder.WuWuLogisticsActivityController?.RequestTaskPackageReward(this.Pnp)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UISprite]]
    }
    OnStart()
    {

        this.bOe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.W2e);
        this.ConfirmQuick = new ButtonItem_1.ButtonItem(this.GetButton(4).RootUIComp);
        this.ConfirmQuick.SetFunction(this.p5t)
    }
    SetPackConfigId(t, e)
    {

        this.Pnp = t;
        this.CNe = e;
        this.Dke();
        this.RefreshConfirmButtonRedPoint()
    }
    Dke()
    {

        var t, e;
        0 !== this.Pnp && (t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetTaskPackageById(this.Pnp)) && (e = ActivityControllerHolder_1.ActivityControllerHolder.WuWuLogisticsActivityController.ActivityId, ModelManager_1.ModelManager.ActivityModel.GetActivityById(e)) && (e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.DropId); this.bOe?.RefreshByData(e); this._Oe())
    }
    _Oe()
    {

        var t, e;
        this.CNe && (t = this.CNe.TargetPackIsAllCompleted(this.Pnp); e = this.CNe.GetTaskPackById(this.Pnp)) && (e = e.HadReward; this.GetItem(5)?.SetUIActive(e); this.GetSprite(6)?.SetUIActive(t || e); this.GetItem(3)?.SetUIActive(t && !e); this.GetItem(2)?.SetUIActive(!t))
    }
    RefreshConfirmButtonRedPoint()
    {

        var t = this.CNe?.TargetPackHasReceiveReward(this.Pnp) ?? !1;
        this.ConfirmQuick?.SetRedDotVisible(t)
    }
}
exports.WuWuLogisticsRewardPreviewPanel = WuWuLogisticsRewardPreviewPanel;
//# sourceMappingURL=WuWuLogisticsRewardPreviewPanel.js.map
