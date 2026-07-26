"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotHintView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
TransitionPopupById_1 = require("../../../../Core/Define/ConfigQuery/TransitionPopupById");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class PlotHintView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Hnt = void 0;
        this.wPC = [];
        this.PPC = [];
        this.APC = 0;
        this.DPC = 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem]]
    }
    OnStart()
    {
        var t = this.OpenParam;
        i = this.GetText(0);
        t.Style ? (t.Style.TitleText ? i?.ShowTextNew(t.Style.TitleText) : i?.SetUIActive(!1); this.Est(1)) : (t = void 0 !== t.BoardId ? TransitionPopupById_1.configTransitionPopupById.GetConfig(t.BoardId) : void 0) ? (t.Title ? i?.ShowTextNew(t.Title) : i?.SetUIActive(!1); this.Est(1)) : i?.SetUIActive(!1)
    }
    Est(t)
    {
        var i = [];
        e = this.GetItem(t).GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        s = e.Num();
        for (let t = 0; t < s; t++) i.push(e.Get(t));
        this.Hnt || (this.Hnt = new Map);
        this.Hnt.set(t, i)
    }
    OnAfterShow()
    {
        var i = this.Hnt?.get(1);
        if (i && 0 < i.length)
        {
            this.APC = i.length;
            for (let t = this.DPC = 0; t < i.length; t++)
            {
                var e;
                s = i[t];
                r = s.GetPlayTween();
                r && (e = this.UPC(t); this.PPC.push(e); r = r.RegisterOnComplete((0, puerts_1.toManualReleaseDelegate)(e)); this.wPC.push(r), s.Play())
            }
        }
    }
    UPC(t)
    {
        return () =>
        {
            this.jwC(t)
        }
    }
    jwC(t)
    {
        this.DPC++;
        this.DPC >= this.APC && this.CloseMe()
    }
    OnBeforeDestroy()
    {
        var i = this.Hnt?.get(1);
        if (i && 0 < i.length)
            for (let t = 0; t < this.wPC.length; t++)
            {
                var e;
                s = this.wPC[t];
                s && t < i.length && (e = i[t].GetPlayTween()) && e.UnregisterOnComplete(s)
            }
        this.wPC = [];
        for (const t of this.PPC) t && (0, puerts_1.releaseManualReleaseDelegate)(t);
        this.PPC = []
    }
}
exports.PlotHintView = PlotHintView;
//# sourceMappingURL=PlotHintView.js.map
