"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisQteRingBgSingleItem = void 0;
const UE = require("ue"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    FishingQteDefine_1 = require("../../../../../LevelGamePlay/FishingQte/FishingQteDefine"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    ArtemisQteDefine_1 = require("./ArtemisQteDefine"),
    ArtemisQteRingSingleAreaItem_1 = require("./ArtemisQteRingSingleAreaItem");
class ArtemisQteRingBgSingleItem extends UiPanelBase_1.UiPanelBase {
    constructor(e, i, t) {
        super(), this.StartIndex = e, this.EndIndex = i, this.IsWholeRing = t, this.JZ = void 0, this.aVf =
            void 0, this.hVf = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            i = this.GetItem(1),
            i = (i.SetAlpha(1), this.JZ = new ArtemisQteRingSingleAreaItem_1.ArtemisQteRingSingleAreaItem, e
                .push(this.JZ.CreateThenShowByActorAsync(i.GetOwner())), this.GetItem(2)),
            i = (i.SetAlpha(1), this.aVf = new ArtemisQteRingSingleAreaItem_1.ArtemisQteRingSingleAreaItem, e
                .push(this.aVf.CreateThenShowByActorAsync(i.GetOwner())), this.GetItem(3));
        i.SetAlpha(1), this.hVf = new ArtemisQteRingSingleAreaItem_1.ArtemisQteRingSingleAreaItem, e.push(this
            .hVf.CreateThenShowByActorAsync(i.GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.AU()
    }
    AU() {
        var e = this.GetItem(1),
            i = this.GetItem(2),
            t = Math.max(this.StartIndex - 1, 0) * FishingQteDefine_1.FISHINGQTE_SINGLECELL_ANGLE,
            t = Rotator_1.Rotator.Create(0, -t, 0)
            .ToUeRotator(),
            e = (e.SetUIRelativeRotation(t), i.SetUIRelativeRotation(t), (0, ArtemisQteDefine_1
                    .calculateCellSize)(this.StartIndex, this.EndIndex) / FishingQteDefine_1
                .FISHINGQTE_RINGCELLCOUNT);
        this.JZ.SetFillAmount(e), this.aVf.SetFillAmount(e)
    }
    SetType(e) {
        switch (e) {
            case 1:
            case 2:
                break;
            case 0:
                this.GetItem(1)
                    .SetUIActive(!1), this.GetItem(3)
                    .SetUIActive(!1), this.GetItem(2)
                    .SetUIActive(!1), this.GetItem(0)
                    .SetUIActive(!0)
        }
    }
}
exports.ArtemisQteRingBgSingleItem = ArtemisQteRingBgSingleItem;
//# sourceMappingURL=ArtemisQteRingBgSingleItem.js.map
