"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipMainQuestWindowView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class SkipMainQuestWindowView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.wgi = void 0, this.vKt = void 0, this.Sxl = void 0, this.LOe = 0, this.Yko =
        () => {
            this.CloseMe()
        }, this.Mxl = () => {
            this.CloseMe(), this.Sxl?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIText]
        ]
    }
    OnStart() {
        var t = this.OpenParam,
            i = ModelManager_1.ModelManager.ActivityDirectTrainModel;
        this.Sxl = t?.SkipCallBack, this.LOe = t?.ActivityId, this.wgi = new ButtonItem_1.ButtonItem(this
                .GetButton(2)
                .RootUIComp), this.wgi.SetFunction(this.Yko), this.wgi.SetLocalTextNew(
                "ConfirmBox_1_ButtonText_0"), this.vKt = new ButtonItem_1.ButtonItem(this.GetButton(3)
                .RootUIComp), this.vKt.SetFunction(this.Mxl), this.PPl(i.GetSkipTipTitleTextId(this.LOe)), this
            .xPl(i.GetSkipTipContentTextId(this.LOe))
    }
    xPl(t, ...i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t, i)
    }
    PPl(t, ...i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t, i)
    }
}
exports.SkipMainQuestWindowView = SkipMainQuestWindowView;
//# sourceMappingURL=SkipMainQuestWindowView.js.map
