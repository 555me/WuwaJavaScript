"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoAttributePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    KurotatoUtil_1 = require("../../KurotatoUtil");
class KurotatoAttributePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LoopScrollView = void 0, this.f6m = 1, this.kqe = () => {
            this.f6m = 1 === this.GetExtendToggle(0).GetToggleState() ? 2 : 1, this.CdC()
        }, this.zb1 = () => {
            UiManager_1.UiManager.OpenView("KurotatoAttributeDetailView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.kqe],
            [3, this.zb1]
        ]
    }
    OnStart() {
        this.edC(), this.R3a(), this.CdC()
    }
    edC() {
        this.LoopScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(2).GetOwner(), () => new AttributeItem)
    }
    R3a() {
        this.GetExtendToggle(0).SetToggleState(1 !== this.f6m ? 1 : 0)
    }
    CdC() {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty().filter(t => t.RoleType === this.f6m).map(t => ({
            AttrId: t.Id,
            Value: ModelManager_1.ModelManager.KurotatoModel.BattleData.GetPlayerPropertyValue(t.Id),
            IsRecommend: !1
        }));
        this.LoopScrollView.RefreshByData(t)
    }
}
exports.KurotatoAttributePanel = KurotatoAttributePanel;
class AttributeItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(t, e, i) {
        var r = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t.AttrId);
        this.SetTextureByPath(r.Icon, this.GetTexture(0)), this.GetText(1).ShowTextNew(r.ShowName), this.GetText(2).SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(t.AttrId, t.Value))
    }
}
//# sourceMappingURL=KurotatoAttributePanel.js.map