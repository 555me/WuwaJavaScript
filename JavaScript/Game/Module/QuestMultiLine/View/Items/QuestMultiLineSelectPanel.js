"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineSelectPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    QuestMultiLineNormalItem_1 = require("./QuestMultiLineNormalItem"),
    QuestMultiLineSelectItem_1 = require("./QuestMultiLineSelectItem");
class QuestMultiLineSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Tbt = void 0, this.gwp = void 0, this.fwp = void 0, this.Cwp = void 0, this
            .pwp = void 0, this.vwp = void 0, this.ywp = void 0, this.jbe = t => {
                this.RefreshButton(t), this.Tbt && this.Tbt(this.fwp.Id, t)
            }, this.Swp = t => {
                this.gwp && this.gwp(this.fwp.Id, t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.Cwp = new QuestMultiLineNormalItem_1.QuestMultiLineNormalItem, t.push(this.Cwp.CreateByActorAsync(
            this.GetItem(1)
            .GetOwner())), this.pwp = new QuestMultiLineNormalItem_1.QuestMultiLineNormalItem, t.push(this
            .pwp.CreateByActorAsync(this.GetItem(3)
                .GetOwner())), this.vwp = new QuestMultiLineSelectItem_1.QuestMultiLineSelectItem, t.push(
            this.vwp.CreateByActorAsync(this.GetItem(2)
                .GetOwner())), this.ywp = new QuestMultiLineSelectItem_1.QuestMultiLineSelectItem, t.push(
            this.ywp.CreateByActorAsync(this.GetItem(4)
                .GetOwner())), await Promise.all(t)
    }
    OnStart() {
        this.GetText(5)
            .SetUIActive(!1), this.hrv()
    }
    hrv() {
        var t = this.GetItem(0),
            i = this.GetItem(6);
        if (t && i) {
            t = t.GetWidth() - i.GetWidth();
            if (!(t <= 0)) {
                var e = t / 2;
                for (const h of [1, 2, 3, 4]) {
                    var s = this.GetItem(h);
                    s && s.SetWidth(s.GetWidth() + e)
                }
            }
        }
    }
    RefreshPanel(t) {
        this.Ocf();
        var i, t = t.BranchPageData;
        t && (2 !== (i = (this.fwp = t)
                .BranchData ?? [])
            .length && Log_1.Log.CheckError() && Log_1.Log.Error("QuestMultiLine", 106,
                "QuestMultiLineSelectPanel: 分线数据数量异常，应为2条", ["pageId", t.Id], ["count", i.length]), t = i[
            0], i = i[1], this.Cwp.RefreshItem(t), this.Cwp.SetClickFunction(this.jbe), this.vwp
            .RefreshItem(t), this.vwp.SetClickFunction(this.Swp), this.pwp.RefreshItem(i), this.pwp
            .SetClickFunction(this.jbe), this.ywp.RefreshItem(i), this.ywp.SetClickFunction(this.Swp))
    }
    RefreshButton(t) {
        var i = t === this.fwp.BranchData[0].BranchId,
            t = t === this.fwp.BranchData[1].BranchId;
        this.GetText(5)
            .SetUIActive(i || t), this.Cwp.SetUiActive(!i), this.vwp.SetUiActive(i), this.pwp.SetUiActive(!t),
            this.ywp.SetUiActive(t)
    }
    SetClickFunction(t) {
        this.Tbt = t
    }
    SetEnsureFunction(t) {
        this.gwp = t
    }
    Ocf() {
        this.Cwp.SetUiActive(!0), this.Cwp.ResetFinishIcon(), this.vwp.SetUiActive(!1), this.pwp.SetUiActive(!
            0), this.pwp.ResetFinishIcon(), this.ywp.SetUiActive(!1)
    }
}
exports.QuestMultiLineSelectPanel = QuestMultiLineSelectPanel;
//# sourceMappingURL=QuestMultiLineSelectPanel.js.map
