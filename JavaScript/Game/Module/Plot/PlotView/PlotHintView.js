"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotHintView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    TransitionPopupById_1 = require("../../../../Core/Define/ConfigQuery/TransitionPopupById"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class PlotHintView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Hnt = void 0, this.ivC = [], this.rvC = [], this.ovC = 0, this.nvC = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        var t = this.OpenParam,
            t = TransitionPopupById_1.configTransitionPopupById.GetConfig(t.BoardId),
            i = this.GetText(0);
        t ? (t.Title ? i?.ShowTextNew(t.Title) : i?.SetUIActive(!1), this.Est(1)) : i?.SetUIActive(!1)
    }
    Est(t) {
        var i = [],
            e = this.GetItem(t).GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
            s = e.Num();
        for (let t = 0; t < s; t++) i.push(e.Get(t));
        this.Hnt || (this.Hnt = new Map), this.Hnt.set(t, i)
    }
    OnAfterShow() {
        var i = this.Hnt?.get(1);
        if (i && 0 < i.length) {
            this.ovC = i.length;
            for (let t = this.nvC = 0; t < i.length; t++) {
                var e, s = i[t],
                    r = s.GetPlayTween();
                r && (e = this.svC(t), this.rvC.push(e), r = r.RegisterOnComplete((0, puerts_1.toManualReleaseDelegate)(e)), this.ivC.push(r), s.Play())
            }
        }
    }
    svC(t) {
        return () => {
            this.HpC(t)
        }
    }
    HpC(t) {
        this.nvC++, this.nvC >= this.ovC && this.CloseMe()
    }
    OnBeforeDestroy() {
        var i = this.Hnt?.get(1);
        if (i && 0 < i.length)
            for (let t = 0; t < this.ivC.length; t++) {
                var e, s = this.ivC[t];
                s && t < i.length && (e = i[t].GetPlayTween()) && e.UnregisterOnComplete(s)
            }
        this.ivC = [];
        for (const t of this.rvC) t && (0, puerts_1.releaseManualReleaseDelegate)(t);
        this.rvC = []
    }
}
exports.PlotHintView = PlotHintView;
//# sourceMappingURL=PlotHintView.js.map