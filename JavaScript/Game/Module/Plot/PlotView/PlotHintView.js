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
        super(...arguments), this.Hnt = void 0, this.QRC = [], this.XRC = [], this.YRC = 0, this.zRC = 0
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
            this.YRC = i.length;
            for (let t = this.zRC = 0; t < i.length; t++) {
                var e, s = i[t],
                    r = s.GetPlayTween();
                r && (e = this.JRC(t), this.XRC.push(e), r = r.RegisterOnComplete((0, puerts_1.toManualReleaseDelegate)(e)), this.QRC.push(r), s.Play())
            }
        }
    }
    JRC(t) {
        return () => {
            this.bRC(t)
        }
    }
    bRC(t) {
        this.zRC++, this.zRC >= this.YRC && this.CloseMe()
    }
    OnBeforeDestroy() {
        var i = this.Hnt?.get(1);
        if (i && 0 < i.length)
            for (let t = 0; t < this.QRC.length; t++) {
                var e, s = this.QRC[t];
                s && t < i.length && (e = i[t].GetPlayTween()) && e.UnregisterOnComplete(s)
            }
        this.QRC = [];
        for (const t of this.XRC) t && (0, puerts_1.releaseManualReleaseDelegate)(t);
        this.XRC = []
    }
}
exports.PlotHintView = PlotHintView;
//# sourceMappingURL=PlotHintView.js.map