"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoMissionPanel = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    PhotographDefine_1 = require("../../PhotographDefine"),
    FightPhotoConditionItem_1 = require("./FightPhotoConditionItem");
class FightPhotoMissionPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.o8a = void 0, this.n8a = () => new FightPhotoConditionItem_1
            .FightPhotoConditionItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.o8a = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.n8a), await this
            .RefreshCondition()
    }
    async RefreshCondition() {
        var e, t, o = ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode;
        o && o.InProgress ? (e = [], (t = o.PhotographCondition) && 0 === t.Target.Type && e.push(
                    new PhotographDefine_1.FightPhotoConditionData(t.TidTip, 0)), (t = o.CameraCondition) && e
                .push(new PhotographDefine_1.FightPhotoConditionData(t.TidTip, 1)), await this.o8a
                ?.RefreshByDataAsync(e)) : this.GetVerticalLayout(0)
            ?.RootUIComp.SetUIActive(!1)
    }
}
exports.FightPhotoMissionPanel = FightPhotoMissionPanel;
//# sourceMappingURL=FightPhotoMissionPanel.js.map
