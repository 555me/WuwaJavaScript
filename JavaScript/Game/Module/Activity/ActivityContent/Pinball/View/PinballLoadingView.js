"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballLoadingView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiLayer_1 = require("../../../../../Ui/UiLayer"),
    LoadingViewBase_1 = require("../../../../Loading/View/LoadingViewBase"),
    LoopAutoScrollView_1 = require("../../../../Util/ScrollView/LoopAutoScrollView");
class PinballLoadingView extends LoadingViewBase_1.LoadingViewBase {
    constructor() {
        super(...arguments), this.OjC = void 0, this.V2e = () => new PinballLoadingTexView
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISliderComponent],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UITexture],
            [4, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        this.jOp(), await this.FjC()
    }
    async FjC() {
        var e = this.GetScrollViewWithScrollbar(2),
            i = e.GetViewport()
            .GetUIItem(),
            o = this.GetTexture(3),
            a = e.GetContent()
            .GetUIItem(),
            t = o.GetWidth() / o.GetHeight(),
            e = (o.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight() - e.RootUIComp.GetStretchTop() - e
                    .RootUIComp.GetStretchBottom()), o.SetWidth(o.GetHeight() * t), this.OjC =
                new LoopAutoScrollView_1.LoopAutoScrollView(i, o, a, this.V2e), CommonParamById_1
                .configCommonParamById.GetStringArrayConfig("PinballLoadingTex")),
            s = [];
        if (e)
            for (const r of e) s.push(r);
        await this.OjC.ReloadItems(s), this.OjC.StartAutoScroll(.5)
    }
    UpdateProgressRate(e) {
        this.GetSlider(0)
            ?.SetValue(e)
    }
    UpdateProgressValue(e) {
        this.SetTextProgressValue(1, e, "%")
    }
    jOp() {
        var e = CommonParamById_1.configCommonParamById.GetStringArrayConfig("PinballLoadingDecorationTex"),
            i = [];
        if (e)
            for (const o of e) i.push(o);
        e = MathUtils_1.MathUtils.GetRandomItem(i);
        this.TrySetTextureByPath(e, this.GetTexture(4), "PinballLoadingView")
    }
    OnBeforeDestroy() {
        this.OjC?.StopAutoScroll(), this.OjC = void 0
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
        this.TrySetTextureByPath(e, this.GetTexture(0), "PinballLoadingView")
    }
}
//# sourceMappingURL=PinballLoadingView.js.map
