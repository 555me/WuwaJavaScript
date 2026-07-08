"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffShowClueViewPop = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
SheriffMainClueDetailPanel_1 = require("./Item/SheriffMainClueDetailPanel");
class SheriffShowClueViewPop extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.DetailPanel = void 0;
        this.J2i = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        (this.RootActor?.GetComponentByClass(UE.TsUiBlur_C.StaticClass())).SetEnableUiBlur(!1);
        this.GetItem(3)?.SetUIActive(!1);
        this.GetButton(2)?.RootUIComp.SetUIActive(!1);
        this.GetItem(0)?.SetUIActive(!1);
        var e = this.OpenParam;
        i = e.AnomalyId;
        t = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(i);
        s = [];
        for (const h of ModelManager_1.ModelManager.SheriffModel.GetClueListByAnomalyId(i)) t.ClueIds.includes(h) ? s.push(h) : s.push(0);
        this.DetailPanel = new SheriffShowClueViewPanel(s, e.ClueId);
        this.DetailPanel.CloseCallBack = this.J2i, await this.DetailPanel.CreateThenShowByResourceIdAsync("UiItem_ClueItemDetail"; this.GetItem(1))
    }
}
exports.SheriffShowClueViewPop = SheriffShowClueViewPop;
class SheriffShowClueViewPanel extends UiPanelBase_1.UiPanelBase
{
    constructor(e, i)
    {
        super();
        this.DataList = e;
        this.CloseCallBack = void 0;
        this.CurIndex = 0;
        this.LevelSequencePlayer = void 0;
        this.Uf0 = void 0;
        this.xf0 = () => new SheriffMainClueDetailPanel_1.SheriffMainCluePagePoint;
        this.IT0 = () =>
        {
            this.CurIndex >= this.DataList.length - 1 || (this.CurIndex++; this.Uf0.RefreshByData(this.DataList.map((e, i) => i === this.CurIndex)); this.RefreshClueDetail())
        };
        this.TT0 = () =>
        {
            this.CurIndex <= 0 || (this.CurIndex--; this.Uf0.RefreshByData(this.DataList.map((e, i) => i === this.CurIndex)); this.RefreshClueDetail())
        };
        this.RT0 = () =>
        {
            this.CloseCallBack?.()
        }, i && 0 !== i && (this.CurIndex = this.DataList.indexOf(i))
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIHorizontalLayout], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [8, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.IT0], [1;
this.TT0], [8;
this.RT0]]
    }
    OnStart()
    {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        this.Uf0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4); this.xf0)
    }
    OnBeforeShow()
    {
        if (this.LevelSequencePlayer.PlayOrReplaySequenceByName("Start"); this.CurIndex <= 0)
            for (let e = 0; e < this.DataList.length; e++)
                if (0 !== this.DataList[e])
                {
                    this.CurIndex = e;
                    break
                } var e = this.DataList.map((e, i) => i === this.CurIndex);
        this.Uf0.RefreshByData(e);
        this.RefreshClueDetail()
    }
    RefreshClueDetail()
    {
        var e, i;
        0 !== this.DataList.length && (this.LevelSequencePlayer.PlayOrReplaySequenceByName("Switch"); i = 0 < this.CurIndex; e = this.CurIndex < this.DataList.length - 1; this.GetButton(0)?.RootUIComp.SetUIActive(e); this.GetButton(1)?.RootUIComp.SetUIActive(i); e = this.DataList[this.CurIndex]; this.GetTexture(2).SetUIActive(0 !== e); this.GetText(3).SetUIActive(0 === e); i = this.GetText(6).changeColor; this.GetText(6).SetChangeColor(0 !== e, i); 0 === e ? (this.GetText(6).ShowTextNew("Inference_Desc_6"); this.GetText(7).ShowTextNew("Inference_Desc_7")) : (i = ConfigManager_1.ConfigManager.SheriffConfig.GetClueConfigById(this.DataList[this.CurIndex]); this.SetTextureByPath(i.Icon; this.GetTexture(2)); this.GetText(6).ShowTextNew(i.Name); this.GetText(7).ShowTextNew(i.Desc)))
    }
}
//# sourceMappingURL=SheriffShowClueViewPop.js.map
