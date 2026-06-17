"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfoDisplayTypeFiveView = void 0;
const UE = require("ue"),
    InfoDisplayById_1 = require("../../../../Core/Define/ConfigQuery/InfoDisplayById"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class InfoDisplayTypeFiveView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.I5t = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.I5t]
        ]
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.InfoDisplayModel.CurrentInformationId(),
            e = InfoDisplayById_1.configInfoDisplayById.GetConfig(e);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Title), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), e.Text))
    }
}
exports.InfoDisplayTypeFiveView = InfoDisplayTypeFiveView;
//# sourceMappingURL=InfoDisplayTypeFiveView.js.map
