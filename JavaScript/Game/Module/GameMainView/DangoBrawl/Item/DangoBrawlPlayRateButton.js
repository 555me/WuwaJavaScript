"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPlayRateButton = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class DangoBrawlPlayRateButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.iOM = () =>
        {
            ModelManager_1.ModelManager.DangoBrawlModel.SetPlayRate();
            this.RefreshPlayRateShow()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText]];
        this.BtnBindInfo = [[0;
this.iOM]]
    }
    OnStart()
    {
        this.RefreshPlayRateShow()
    }
    RefreshPlayRateShow()
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetPlayRate();
        a = this.GetText(3);
        e = (a?.SetText(e.toFixed(1) + "X"), 1 !== e);
        a?.SetChangeColor(e, a.changeColor);
        this.GetItem(1)?.SetUIActive(e);
        this.GetItem(2)?.SetUIActive(!e)
    }
}
exports.DangoBrawlPlayRateButton = DangoBrawlPlayRateButton;
//# sourceMappingURL=DangoBrawlPlayRateButton.js.map
