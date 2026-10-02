"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotViewGiantSubtitle = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
PlotViewHud_1 = require("./PlotViewHud");
startSeqByStyle = {
    Angry: "Start01",
    Happy: "Start02",
    Sad: "Start03",
    Curious: "Start04",
    Neutral: "Start05"
};
closeSeqByStyle = {
    Angry: "Close01",
    Happy: "Close02",
    Sad: "Close03",
    Curious: "Close04",
    Neutral: "Close05"
};
class PlotViewGiantSubtitle extends PlotViewHud_1.PlotViewHud
{
    constructor()
    {
        super(...arguments);
        this.X1S = void 0;
        this.uyM = "Neutral";
        this.z1S = () =>
        {
            this.GetText(0)?.SetUIActive(!1);
            this.GetText(1)?.SetUIActive(!1);
            this.GetItem(3)?.SetUIActive(!1);
            this.X1S?.StopPlayingSequence();
            this.X1S?.PlayLevelSequenceByName(startSeqByStyle[this.J1S()])
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([13, UE.UIItem], [14, UE.UIText])
    }
    OnStart()
    {
        super.OnStart();
        this.X1S = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(13));
        this.GetText(14)?.SetGameRichText(!0);
        this.GetText(14)?.SetUIActive(!1)
    }
    OnAddEventListener()
    {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdatePlotSubtitle; this.z1S)
    }
    OnRemoveEventListener()
    {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdatePlotSubtitle; this.z1S)
    }
    async OnPlayingCloseSequenceAsync()
    {
        var e = new CustomPromise_1.CustomPromise;
        this.X1S?.StopPlayingSequence(), await this.X1S?.PlaySequenceAsync(closeSeqByStyle[this.J1S()], e), await super.OnPlayingCloseSequenceAsync()
    }
    J1S()
    {
        var e = ModelManager_1.ModelManager.PlotModel?.PlotConfig.PlotModeUiStyle;
        return "GiantSubtitle" === e?.UiStyle?.Type && (this.uyM = e.UiStyle.Style);
        this.uyM
    }
    WpM()
    {
        return "Angry" === this.J1S()
    }
    OnPlotContentUpdated(e)
    {
        (this.WpM() ? (this.GetText(2)?.SetUIActive(!1); this.GetText(14)?.SetText(e); this.GetText(14)) : (this.GetText(14)?.SetUIActive(!1); this.GetText(2)))?.SetUIActive(!0)
    }
    OnBeforeDestroy()
    {
        this.X1S?.Clear();
        this.X1S = void 0, super.OnBeforeDestroy()
    }
}
exports.PlotViewGiantSubtitle = PlotViewGiantSubtitle;
//# sourceMappingURL=PlotViewGiantSubtitle.js.map
