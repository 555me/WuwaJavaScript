"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBuildingMachineInfoView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    TrapDefenseBuildingDevelopDetailItem_1 = require("./Item/TrapDefenseBuildingDevelopDetailItem");
class TrapDefenseBuildingMachineInfoView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.InfoItem = void 0, this.sO1 = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.sO1]
        ]
    }
    async OnBeforeStartAsync() {
        this.InfoItem = new TrapDefenseBuildingDevelopDetailItem_1.TrapDefenseBuildingDevelopDetailInfoItem(!1),
            await this.InfoItem.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner());
        var e = this.OpenParam;
        e && this.InfoItem.UpdateDetail(e)
    }
    OnBeforeDestroy() {
        this.InfoItem = void 0
    }
}
exports.TrapDefenseBuildingMachineInfoView = TrapDefenseBuildingMachineInfoView;
//# sourceMappingURL=TrapDefenseBuildingMachineInfoView.js.map
