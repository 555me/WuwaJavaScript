"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleMapSummaryGridEffectTabView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RogueBattleMapGridEffectItem_1 = require("../Component/RogueBattleMapGridEffectItem"),
    MORE_HELPID = 260;
class RogueBattleMapSummaryGridEffectTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.eGe = void 0, this.VR1 = () => {
            this.GetItem(0)
                ?.SetUIActive(!0), this.GetItem(3)
                ?.SetUIActive(!1);
            var e = ModelManager_1.ModelManager.RogueBattleModel.GetEffectList(),
                e = (this.eGe?.RefreshByData(e, void 0, !0), ModelManager_1.ModelManager.MapRogueModel
                    .GameInfo.TeamLv),
                e = 10 < e ? e.toString() : "0" + e;
            this.GetArtText(1)
                .SetText(e)
        }, this.sGe = () => new RogueBattleMapGridEffectItem_1.RogueBattleMapGridEffectTabItem, this.jR1 =
        () => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(MORE_HELPID)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIArtText],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIArtText],
            [5, UE.UIVerticalLayout],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.jR1]
        ]
    }
    OnStart() {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(5), this.sGe)
    }
    OnBeforeShow() {
        this.VR1()
    }
    OnAfterShow() {
        this.UiViewSequence.PlaySequence("Start")
    }
    OnBeforeDestroy() {
        this.eGe = void 0
    }
}
exports.RogueBattleMapSummaryGridEffectTabView = RogueBattleMapSummaryGridEffectTabView;
//# sourceMappingURL=RogueBattleMapSummaryGridEffectTabView.js.map
