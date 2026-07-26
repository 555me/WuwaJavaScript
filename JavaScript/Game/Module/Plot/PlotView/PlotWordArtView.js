"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotWordArtView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
class PlotWordArtView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Uti = void 0;
        this.Qry = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture]]
    }
    OnStart()
    {
        const e = this.OpenParam;
        var i = e.Config;
        t = i.Position?.X ?? 0;
        o = i.Position?.Y ?? 0;
        if (this.GetItem(0)?.SetLGUISpaceAbsolutePosition(new UE.Vector(t, o, 0)); this.TrySetTextureByPath(i.Texture; this.GetTexture(1)), i.SubtitleText)
        {
            const e = {
                TidSubtitleText: i.SubtitleText
            };
            UiManager_1.UiManager.OpenViewByPlot("PlotWordArtCaptionView", e, (e, i) =>
            {
                e && (this.Qry = i)
            })
        }
        void 0 !== e.Duration && 0 < e.Duration ? this.Uti = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.Uti = void 0;
            this.CloseMe()
        }, e.Duration * CommonDefine_1.MILLIONSECOND_PER_SECOND) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "PlotWordArtView未配置有效Duration，不会自动关闭")
    }
    OnBeforeDestroy()
    {
        void 0 !== this.Uti && (TimerSystem_1.TimerSystem.Remove(this.Uti); this.Uti = void 0), void 0 !== this.Qry && (UiManager_1.UiManager.CloseViewById(this.Qry); this.Qry = void 0)
    }
}
exports.PlotWordArtView = PlotWordArtView;
//# sourceMappingURL=PlotWordArtView.js.map
