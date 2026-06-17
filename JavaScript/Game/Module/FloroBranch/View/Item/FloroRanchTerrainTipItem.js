"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchTerrainTipItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class FloroRanchTerrainTipItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        var e = {
            UiText: this.GetText(1),
            ViewType: 0,
            ReportType: 8,
            Style: 2
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(1))
    }
    RefreshInfoTipByEntity(e) {
        this.Y_u(e)
    }
    Y_u(e) {
        (e = e && e.CheckGetComponent(2)
            ?.TerrainData) ? (this.GetText(0)
            ?.SetText(e.Name), this.GetText(1)
            ?.SetText(e.Desc), this.GetRootItem()
            ?.SetUIActive(!0)) : this.GetRootItem()
            ?.SetUIActive(!1)
    }
}
exports.FloroRanchTerrainTipItem = FloroRanchTerrainTipItem;
//# sourceMappingURL=FloroRanchTerrainTipItem.js.map
