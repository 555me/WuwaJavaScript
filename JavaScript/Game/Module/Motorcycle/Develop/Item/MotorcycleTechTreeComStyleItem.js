"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeComStyleItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    MotorcycleTechTreeComNodeItem_1 = require("./MotorcycleTechTreeComNodeItem");
class MotorcycleTechTreeComStyleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.nff = void 0, this.sff = void 0, this.aff = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.nff = new MotorcycleTechTreeComNodeItem_1.MotorcycleTechTreeComNodeItem, this.sff =
            new MotorcycleTechTreeComNodeItem_1.MotorcycleTechTreeComNodeItem, this.aff =
            new MotorcycleTechTreeComNodeItem_1.MotorcycleTechTreeComNodeItem, await Promise.all([this.nff
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.sff.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner()), this.aff.CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner())
            ])
    }
    SetNodeClick(e) {
        this.nff.OnClickToggleBack = e, this.sff.OnClickToggleBack = e, this.aff.OnClickToggleBack = e
    }
    async N8C(e, t) {
        t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(t);
        t && await e.RefreshNodeAsyncByData(t)
    }
    async RefreshCommonNodeItemAsync(e) {
        var t = [];
        t.push(this.N8C(this.nff, e[0])), t.push(this.N8C(this.aff, e[1])), t.push(this.N8C(this.sff, e[2])),
            await Promise.all(t)
    }
    GetGuideNodeItem(e) {
        switch (e) {
            case 0:
                return this.nff;
            case 1:
                return this.sff;
            case 2:
                return this.aff
        }
    }
}
exports.MotorcycleTechTreeComStyleItem = MotorcycleTechTreeComStyleItem;
//# sourceMappingURL=MotorcycleTechTreeComStyleItem.js.map
