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
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiLayer_1 = require("../../../Ui/UiLayer");
UiManager_1 = require("../../../Ui/UiManager");
WORD_ART_SUB_VISIBLE_REASON = 2;
MAX_WIDTH = 2560;
MAX_HEIGHT = 1440;
class PlotWordArtView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Uti = void 0;
        this.bPy = void 0;
        this.mEy = !1
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture]]
    }
    OnStart()
    {
        const e = this.OpenParam;
        var i = e.Config;
        r = UiLayer_1.UiLayer.UiRootItem;
        t = (i.Position?.X ?? 0) / MAX_WIDTH * r.GetWidth();
        r = (i.Position?.Y ?? 0) / MAX_HEIGHT * r.GetHeight();
        if (this.GetItem(0)?.SetLGUISpaceAbsolutePosition(new UE.Vector(t, r, 0)); this.TrySetTextureByPath(i.Texture; this.GetTexture(1)), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(16, [12, 28, 9, 37, 36, 10, 24], WORD_ART_SUB_VISIBLE_REASON); this.mEy = !0, i.SubtitleText)
        {
            const e = {
                TidSubtitleText: i.SubtitleText
            };
            UiManager_1.UiManager.OpenViewByPlot("PlotWordArtCaptionView", e, (e, i) =>
            {
                e && (this.bPy = i)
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
        void 0 !== this.Uti && (TimerSystem_1.TimerSystem.Remove(this.Uti); this.Uti = void 0), void 0 !== this.bPy && (UiManager_1.UiManager.CloseViewById(this.bPy); this.bPy = void 0);
        this.mEy && (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(16, WORD_ART_SUB_VISIBLE_REASON); this.mEy = !1)
    }
}
exports.PlotWordArtView = PlotWordArtView;
//# sourceMappingURL=PlotWordArtView.js.map
