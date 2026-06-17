"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowCollectionTipsView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    MotorcycleArrowCollectionItem_1 = require("./MotorcycleArrowCollectionItem");
class MotorcycleArrowCollectionTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CollectionItem = void 0, this.Data = void 0, this.xli = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.xli]
        ]
    }
    async OnBeforeStartAsync() {
        this.Data = this.OpenParam, await super.OnBeforeStartAsync();
        var e = new MotorcycleArrowCollectionItem_1.MotorcycleArrowCollectionItem;
        await e.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner()), e.UpdateData(this.Data, !1)
    }
}
exports.MotorcycleArrowCollectionTipsView = MotorcycleArrowCollectionTipsView;
//# sourceMappingURL=MotorcycleArrowCollectionTipsView.js.map
