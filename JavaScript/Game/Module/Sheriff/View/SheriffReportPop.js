"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffReportPop = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    TabViewComponent_1 = require("../../Common/TabComponent/TabViewComponent");
class SheriffReportPop extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yvt = [], this.AnomalyInfo = void 0, this.CriminalInfo = void 0, this
            .TabViewComponent = void 0, this.CriminalId = 0, this.BothPage = !0, this.Awe = () => {
                this.CloseMe()
            }, this.oR0 = () => {
                this.GetExtendToggle(3)
                    ?.SetToggleState(0, !1);
                var i = {
                    CriminalId: this.CriminalId,
                    CloseCallback: this.Awe
                };
                this.TabViewComponent?.ToggleCallBack(this.yvt[0], "SheriffReportDetailItem", void 0, i)
            }, this.nR0 = () => {
                this.GetExtendToggle(2)
                    ?.SetToggleState(0, !1), this.TabViewComponent?.ToggleCallBack(this.yvt[1],
                        "SheriffReportRecordItem", void 0, this.CriminalId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIExtendToggle],
            [3, UE.UIExtendToggle],
            [4, UE.UIText],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Awe],
            [2, this.oR0],
            [3, this.nR0]
        ]
    }
    OnStart() {
        this.Fq();
        var i = this.BothPage && 0 !== this.AnomalyInfo.EndingTime;
        this.GetExtendToggle(2)
            ?.RootUIComp.SetUIActive(i), this.GetExtendToggle(3)
            ?.RootUIComp.SetUIActive(i), this.yvt = ConfigManager_1.ConfigManager.DynamicTabConfig
            .GetViewTabList("SheriffReportPop"), this.TabViewComponent = new TabViewComponent_1
            .TabViewComponent(this.GetItem(5)), (this.BothPage ? this.GetExtendToggle(2) : this.GetExtendToggle(
                3))
            ?.SetToggleState(1, !0)
    }
    OnBeforeDestroy() {
        this.TabViewComponent?.DestroyTabViewComponent(), this.TabViewComponent = void 0
    }
    Fq() {
        var i = this.OpenParam,
            i = (this.CriminalId = i.CriminalId, this.BothPage = i.BothPage, this.CriminalInfo = ModelManager_1
                .ModelManager.SheriffModel.GetCriminalInfo(this.CriminalId), ConfigManager_1.ConfigManager
                .SheriffConfig.GetCriminalConfigById(this.CriminalId)),
            i = (this.AnomalyInfo = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(i.SheriffAnomalyId),
                ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(i.SheriffAnomalyId));
        this.GetText(4)
            ?.ShowTextNew(i.Name)
    }
}
exports.SheriffReportPop = SheriffReportPop;
//# sourceMappingURL=SheriffReportPop.js.map
