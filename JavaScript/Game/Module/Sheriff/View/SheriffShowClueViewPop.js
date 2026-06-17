"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffShowClueViewPanel = exports.SheriffShowClueViewPop = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    SheriffMainClueDetailPanel_1 = require("./Item/SheriffMainClueDetailPanel");
class SheriffShowClueViewPop extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.DetailPanel = void 0, this.J2i = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        (this.RootActor?.GetComponentByClass(UE.TsUiBlur_C.StaticClass()))
        .SetEnableUiBlur(!1), this.GetItem(3)
            ?.SetUIActive(!1), this.GetButton(2)
            ?.RootUIComp.SetUIActive(!1), this.GetItem(0)
            ?.SetUIActive(!1);
        var e = this.OpenParam,
            i = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(e),
            t = [];
        for (const s of ModelManager_1.ModelManager.SheriffModel.GetClueListByAnomalyId(e)) i.ClueIds.includes(
            s) ? t.push(s) : t.push(0);
        this.DetailPanel = new SheriffShowClueViewPanel(t), this.DetailPanel.CloseCallBack = this.J2i,
            await this.DetailPanel.CreateThenShowByResourceIdAsync("UiItem_ClueItemDetail", this.GetItem(1))
    }
}
exports.SheriffShowClueViewPop = SheriffShowClueViewPop;
class SheriffShowClueViewPanel extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.DataList = e, this.CloseCallBack = void 0, this.CurIndex = 0, this.Uf0 = void 0, this
            .xf0 = () => new SheriffMainClueDetailPanel_1.SheriffMainCluePagePoint, this.IT0 = () => {
                this.CurIndex++, this.CurIndex >= this.DataList.length && (this.CurIndex = 0), this.Uf0
                    .RefreshByData(this.DataList.map((e, i) => i === this.CurIndex)), this.RefreshClueDetail()
            }, this.TT0 = () => {
                this.CurIndex--, this.CurIndex < 0 && (this.CurIndex = this.DataList.length - 1), this.Uf0
                    .RefreshByData(this.DataList.map((e, i) => i === this.CurIndex)), this.RefreshClueDetail()
            }, this.RT0 = () => {
                this.CloseCallBack?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.IT0],
            [1, this.TT0],
            [8, this.RT0]
        ]
    }
    OnStart() {
        this.Uf0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.xf0)
    }
    OnBeforeShow() {
        for (let e = 0; e < this.DataList.length; e++)
            if (0 !== this.DataList[e]) {
                this.CurIndex = e;
                break
            } var e = this.DataList.map((e, i) => i === this.CurIndex);
        this.Uf0.RefreshByData(e), this.RefreshClueDetail()
    }
    RefreshClueDetail() {
        var e, i;
        0 !== this.DataList.length && (e = this.DataList[this.CurIndex], this.GetTexture(2)
            .SetUIActive(0 !== e), this.GetText(3)
            .SetUIActive(0 === e), i = this.GetText(6)
            .changeColor, this.GetText(6)
            .SetChangeColor(0 !== e, i), 0 === e ? (this.GetText(6)
                .ShowTextNew("Inference_Desc_6"), this.GetText(7)
                .ShowTextNew("Inference_Desc_7")) : (i = ConfigManager_1.ConfigManager.SheriffConfig
                .GetClueConfigById(this.DataList[this.CurIndex]), this.SetTextureByPath(i.Icon, this
                    .GetTexture(2)), this.GetText(6)
                .ShowTextNew(i.Name), this.GetText(7)
                .ShowTextNew(i.Desc)))
    }
}
exports.SheriffShowClueViewPanel = SheriffShowClueViewPanel;
//# sourceMappingURL=SheriffShowClueViewPop.js.map
