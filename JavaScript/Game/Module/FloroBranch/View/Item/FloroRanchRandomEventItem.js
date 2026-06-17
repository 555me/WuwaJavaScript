"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRandomEventItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FloroRanchRandomEventItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.NTt = void 0, this.RDu = 0, this.kqe = () => {
            this.NTt(this.GridIndex, this.RDu)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        var e = {
            UiText: this.GetText(1),
            ViewType: 0,
            Style: 2,
            ReportType: 8
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    Refresh(e, t, r) {
        this.RDu = e;
        var i, e = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchWeeklyChoiceById(this.RDu);
        e ? (i = e.Desc) && "" !== i ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i, ...e.NameParam) :
            this.GetText(1)
            ?.SetText(this.RDu.toString()) : this.GetText(1)
            ?.ShowTextNew("Farm_Skip")
    }
    BindClickCallback(e) {
        this.NTt = e
    }
    OnSelected(e) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(1)
    }
    OnDeselected(e) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0)
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(1))
    }
}
exports.FloroRanchRandomEventItem = FloroRanchRandomEventItem;
//# sourceMappingURL=FloroRanchRandomEventItem.js.map
