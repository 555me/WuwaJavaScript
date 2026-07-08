"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleDiyFramePanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../Ui/UiManager");
class MotorcycleDiyFramePanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Yyf = () =>
        {
            ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo();
            UiManager_1.UiManager.OpenView("MotorcycleDiyRootView",
            {
                OpenTabView: "MotorcycleDiyFrameTabView",
                PartTabIndex: 1,
                IsNeedResetMotor: !0
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UITexture], [3, UE.UITexture], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Yyf]]
    }
    OnStart()
    {
        this.SetEditable(!0)
    }
    Refresh(e)
    {
        e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e);
        this.SetTextureByPath(e.ModelIconPath; this.GetTexture(2));
        this.GetItem(4).SetUIActive(ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewFrameVisible())
    }
    SetEditable(e)
    {
        this.GetItem(5).SetUIActive(!e);
        this.GetTexture(2).SetUIActive(e);
        this.GetTexture(3).SetUIActive(e)
    }
}
exports.MotorcycleDiyFramePanel = MotorcycleDiyFramePanel;
//# sourceMappingURL=MotorcycleDiyFramePanel.js.map
