"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryTechSuccessEffectView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class HonamiStoryTechSuccessEffectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.nLc = void 0, this.Pe = void 0, this.Jvt = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [4, this.Jvt],
            [5, this.Jvt]
        ]
    }
    async OnBeforeStartAsync() {
        this.nLc = new SuccessDescriptionItem, await this.nLc.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner())
    }
    OnBeforeShow() {
        this.Pe = this.OpenParam, this.Pe && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), this.Pe
                .SuccessTitle), this.nLc.SetDescriptionText(this.Pe.SuccessDesc, this.Pe.SuccessDescParams),
            this.GetText(3)
            .ShowTextNew("Text_BackToView_Text"))
    }
    OnAfterDestroy() {
        var e, i, t = ModelManager_1.ModelManager.HonamiStoryModel;
        !this.Pe?.Type || 1 !== this.Pe.Type && 2 !== this.Pe.Type || (e = t.CurrentSelectNode.GetConfig
            .FlowListName, i = t.CurrentSelectNode.GetConfig.FlowId, t = t.CurrentSelectNode.GetConfig
            .StateId, e && i && t && ControllerHolder_1.ControllerHolder.FlowController.StartFlow(e, i, t))
    }
}
exports.HonamiStoryTechSuccessEffectView = HonamiStoryTechSuccessEffectView;
class SuccessDescriptionItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    SetDescriptionText(e, i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e, ...i)
    }
}
//# sourceMappingURL=HonamiStoryTechSuccessEffectView.js.map
