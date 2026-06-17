"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchTechnologyView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    FloroRanchCurrencyData_1 = require("../Data/FloroRanchCurrencyData"),
    FloroRanchCurrencyItem_1 = require("./Item/FloroRanchCurrencyItem"),
    FloroRanchTechDetailPanel_1 = require("./Item/FloroRanchTechDetailPanel"),
    FloroRanchTechGridPanel_1 = require("./Item/FloroRanchTechGridPanel"),
    FloroRanchUnlockSuccessPanel_1 = require("./Item/FloroRanchUnlockSuccessPanel");
class FloroRanchTechnologyView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.WUu = [], this.CurSelectNode = void 0, this
            .TechDetailPanel = void 0, this.UnlockSuccessPanel = void 0, this.TechnologyCoinData =
            new FloroRanchCurrencyData_1.FloroRanchCurrencyData(4), this.U1a = void 0, this.ScrollView = void 0,
            this.C2u = e => {
                this.UnlockSuccessPanel?.RefreshPanel(e), this.ScrollView?.RefreshByData(this.WUu), this.QUu()
            }, this.KUu = e => {
                this.CurSelectNode && this.CurSelectNode.SetToggleState(0), this.CurSelectNode = e, this
                    .CurSelectNode.SetToggleState(1), this.TechDetailPanel.Refresh(e.Data), this.TechDetailPanel
                    .SetUiActive(!0), this.GetItem(7)
                    ?.SetUIActive(!0)
            }, this.pFe = () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchDataRedDot), this.CloseMe()
            }, this.XUu = () => {
                var e = new FloroRanchTechGridPanel_1.FloroRanchTechGridPanel;
                return e.OnSelectTechNode = this.KUu, e
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.pFe]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.TechDetailPanel = new FloroRanchTechDetailPanel_1.FloroRanchTechDetailPanel, this.TechDetailPanel
            .UnlockSuccessCallback = this.C2u, e.push(this.TechDetailPanel.CreateThenShowByActorAsync(this
                .GetItem(2)
                .GetOwner())), this.UnlockSuccessPanel = new FloroRanchUnlockSuccessPanel_1
            .FloroRanchUnlockSuccessPanel, e.push(this.UnlockSuccessPanel.CreateByActorAsync(this.GetItem(8)
                .GetOwner())), this.U1a = new FloroRanchCurrencyItem_1.FloroRanchCurrencyItem, e.push(this.U1a
                .CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner())), this.ScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(3), this.XUu, this.GetItem(5)
                .GetOwner()), this.CNe = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(), this
            .WUu = this.CNe.GetTechnologyTreeList(), e.push(this.ScrollView.RefreshByDataAsync(this.WUu)),
            await Promise.all(e), this.QUu(), this.GetItem(8)
            ?.SetUIActive(!1), this.TechDetailPanel?.SetUiActive(!1), this.GetItem(7)
            ?.SetUIActive(!1)
    }
    QUu() {
        var e = this.CNe.GetTechnologyCoinNum();
        this.TechnologyCoinData.SetAmount(e), this.U1a?.SetCurrencyData(this.TechnologyCoinData)
    }
    TrySelectTechNode(e) {
        this.CurSelectNode || (this.CurSelectNode = e, this.KUu(e))
    }
}
exports.FloroRanchTechnologyView = FloroRanchTechnologyView;
//# sourceMappingURL=FloroRanchTechnologyView.js.map
