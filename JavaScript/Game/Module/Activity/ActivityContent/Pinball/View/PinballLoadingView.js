"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballLoadingView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiLayer_1 = require("../../../../../Ui/UiLayer"),
    LoadingViewBase_1 = require("../../../../Loading/View/LoadingViewBase"),
    LoopAutoScrollView_1 = require("../../../../Util/ScrollView/LoopAutoScrollView");
class PinballLoadingView extends LoadingViewBase_1.LoadingViewBase {
    constructor() {
        super(...arguments), this.i6C = void 0, this.V2e = () => new PinballLoadingTexView
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISliderComponent],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        await this.r6C()
    }
    async r6C() {
        var e = this.GetScrollViewWithScrollbar(2),
            i = e.GetViewport().GetUIItem(),
            o = this.GetTexture(3),
            s = e.GetContent().GetUIItem(),
            a = o.GetWidth() / o.GetHeight(),
            e = (o.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight() - e.RootUIComp.GetStretchTop() - e.RootUIComp.GetStretchBottom()), o.SetWidth(o.GetHeight() * a), this.i6C = new LoopAutoScrollView_1.LoopAutoScrollView(i, o, s, this.V2e), CommonParamById_1.configCommonParamById.GetStringArrayConfig("PinballLoadingTex")),
            t = [];
        if (e)
            for (const r of e) t.push(r);
        await this.i6C.ReloadItems(t), this.i6C.StartAutoScroll(.5)
    }
    UpdateProgressRate(e) {
        this.GetSlider(0)?.SetValue(e)
    }
    UpdateProgressValue(e) {
        this.SetTextProgressValue(1, e, "%")
    }
    OnBeforeDestroy() {
        this.i6C?.StopAutoScroll(), this.i6C = void 0
    }
}
exports.PinballLoadingView = PinballLoadingView;
class PinballLoadingTexView extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    Refresh(e) {
        this.TrySetTextureByPath(e, this.GetTexture(0))
    }
}
//# sourceMappingURL=PinballLoadingView.js.map