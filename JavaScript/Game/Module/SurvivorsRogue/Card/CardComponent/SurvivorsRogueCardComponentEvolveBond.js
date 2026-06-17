"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueCardComponentEvolveBond = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SurvivorsRogueCardAttributeItem_1 = require("./SurvivorsRogueCardAttributeItem"),
    SurvivorsRogueCardComponent_1 = require("./SurvivorsRogueCardComponent");
class SurvivorsRogueCardComponentEvolveBond extends SurvivorsRogueCardComponent_1.SurvivorsRogueCardComponent {
    constructor() {
        super(...arguments), this.eEd = void 0, this.tEd = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            e = (this.eEd = new SurvivorsRogueCardAttributeItem_1.SurvivorsRogueCardAttributeItem, e.push(this
                    .eEd.CreateThenShowByActorAsync(this.GetItem(0)
                        .GetOwner())), this.tEd = new SurvivorsRogueCardAttributeItem_1
                .SurvivorsRogueCardAttributeItem, e.push(this.tEd.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner())), await Promise.all(e), this.eEd.SetIsUp(!1), this.tEd.SetIsUp(!0), {
                    UiText: this.GetText(2),
                    ViewType: 0,
                    ReportType: 10
                });
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    OnGetResourceId() {
        return "UiItem_SurvivorsCardBind"
    }
    GetLayoutLevel() {
        return 1
    }
    OnRefresh(e) {
        var r;
        e && (r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(e)) && (this.eEd
            .SetIsUp(!1), this.eEd.SetTextureIcon(r.Icon), r = ModelManager_1.ModelManager
            .SurvivorsRogueModel.GainData.GetWeaponBondOwnedWeaponId(e)) ? (e = ConfigManager_1
            .ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(r), this.tEd.SetIsUp(!0), this.tEd
            .SetTextureIcon(e.Icon), this.tEd.SetTextureIcon(e.Icon), this.SetActive(!0)) : this.SetActive(!
            1)
    }
}
exports.SurvivorsRogueCardComponentEvolveBond = SurvivorsRogueCardComponentEvolveBond;
//# sourceMappingURL=SurvivorsRogueCardComponentEvolveBond.js.map
