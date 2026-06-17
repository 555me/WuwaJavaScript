"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ComposeItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    ComposeController_1 = require("../ComposeController");
class ComposeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.fGt = void 0, this.oft = void 0, this.BTt = i => {
            this.oft && (this.oft(this.fGt), this.bGt())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [6, UE.UIExtendToggle],
            [10, UE.UISprite],
            [11, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [12, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.BTt]
        ]
    }
    Refresh(i, s, t) {
        this.fGt = i, this.P5e(), this.BGt(), this.Kbe(), this.Rxt(), this.qGt(), this.bGt(), this.N6e(s, !1)
    }
    P5e() {
        var i = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(this.fGt.ConfigId),
            i = ConfigManager_1.ConfigManager.ComposeConfig.GetLocalText(i.Name);
        this.GetText(12)
            .SetText(i)
    }
    BGt() {
        switch (this.fGt.MainType) {
            case 1:
                if (35 === this.fGt.SubType) return void this.SetItemQualityIcon(this.GetSprite(10), this.fGt
                    .ConfigId);
                break;
            case 2:
                if (37 === this.fGt.SubType) return void this.SetItemQualityIcon(this.GetSprite(10), this.fGt
                    .ConfigId)
        }
        var i = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(this.fGt.ConfigId);
        this.SetItemQualityIcon(this.GetSprite(10), i.ItemId)
    }
    Kbe() {
        switch (this.fGt.MainType) {
            case 1:
                if (0 === this.fGt.SubType) return i = ConfigManager_1.ConfigManager.ComposeConfig
                    .GetSynthesisFormulaById(this.fGt.ConfigId), void this.SetItemIcon(this.GetTexture(11),
                        i.ItemId);
                this.SetItemIcon(this.GetTexture(11), this.fGt.ConfigId);
                break;
            case 2:
                if (0 === this.fGt.SubType) return i = ConfigManager_1.ConfigManager.ComposeConfig
                    .GetSynthesisFormulaById(this.fGt.ConfigId), void this.SetItemIcon(this.GetTexture(11),
                        i.ItemId);
                this.SetItemIcon(this.GetTexture(11), this.fGt.ConfigId);
                break;
            case 3:
                var i = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(this.fGt.ConfigId);
                this.SetItemIcon(this.GetTexture(11), i.ItemId);
                break;
            case 5:
                i = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(this.fGt.ConfigId);
                this.SetItemIcon(this.GetTexture(11), i.ItemId)
        }
    }
    Rxt() {
        switch (this.fGt.MainType) {
            case 1:
            case 2:
                this.GetItem(7)
                    .SetUIActive(!1);
                break;
            case 3:
                var i = this.fGt;
                this.GetItem(7)
                    .SetUIActive(!i.IsUnlock);
                break;
            case 5:
                i = this.fGt;
                this.GetItem(7)
                    .SetUIActive(!i.IsUnlock)
        }
    }
    qGt() {
        switch (this.fGt.MainType) {
            case 1:
                var i = this.fGt;
                35 === i.SubType ? this.GetItem(8)
                    .SetUIActive(!1) : (i = ComposeController_1.ComposeController.CheckCanReagentProduction(i
                            .ConfigId), this.GetItem(8)
                        .SetUIActive(!i));
                break;
            case 2:
                var i = this.fGt;
                37 === i.SubType ? this.GetItem(8)
                    .SetUIActive(!1) : (i = ComposeController_1.ComposeController.CheckCanStructure(i.ConfigId),
                        this.GetItem(8)
                        .SetUIActive(!i));
                break;
            case 3:
                i = this.fGt;
                if (0 === ModelManager_1.ModelManager.ComposeModel.GetPurificationDataById(i.ConfigId)
                    .IsUnlock) return void this.GetItem(8)
                    .SetUIActive(!0);
                i = ComposeController_1.ComposeController.CheckCanPurification(i.ConfigId);
                this.GetItem(8)
                    .SetUIActive(!i);
                break;
            case 5:
                i = this.fGt;
                if (0 === ModelManager_1.ModelManager.ComposeModel.GetCollectDataById(i.ConfigId)
                    .IsUnlock) return void this.GetItem(8)
                    .SetUIActive(!0);
                i = ComposeController_1.ComposeController.CheckCanCollect(i.ConfigId);
                this.GetItem(8)
                    .SetUIActive(!i)
        }
    }
    bGt() {
        this.GetItem(9)
            .SetUIActive(this.fGt.IsNew)
    }
    BindOnClickedCallback(i) {
        this.oft = i
    }
    OnSelected(i) {
        this.N6e(!0)
    }
    OnDeselected(i) {
        this.N6e(!1)
    }
    N6e(i, s = !0) {
        var t = this.GetExtendToggle(6);
        i ? t.SetToggleState(1, s) : t.SetToggleState(0, !1)
    }
}
exports.ComposeItem = ComposeItem;
//# sourceMappingURL=ComposeItem.js.map
