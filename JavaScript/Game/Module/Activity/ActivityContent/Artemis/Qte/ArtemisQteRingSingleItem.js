"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisQteRingSingleItem = void 0;
const UE = require("ue"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ArtemisQteRingSingleAreaItem_1 = require("./ArtemisQteRingSingleAreaItem");
class ArtemisQteRingSingleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.JZ = void 0, this.aVf = void 0, this.hVf = void 0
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
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var e = [],
            t = this.GetItem(1),
            t = (this.JZ = new ArtemisQteRingSingleAreaItem_1.ArtemisQteRingSingleAreaItem, e.push(this.JZ
                .CreateThenShowByActorAsync(t.GetOwner())), this.GetItem(2)),
            t = (this.aVf = new ArtemisQteRingSingleAreaItem_1.ArtemisQteRingSingleAreaItem, e.push(this.aVf
                .CreateThenShowByActorAsync(t.GetOwner())), this.GetItem(3));
        this.hVf = new ArtemisQteRingSingleAreaItem_1.ArtemisQteRingSingleAreaItem, e.push(this.hVf
            .CreateThenShowByActorAsync(t.GetOwner())), await Promise.all(e)
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0
    }
    SetRotation(e) {
        e = Rotator_1.Rotator.Create(0, e, 0)
            .ToUeRotator();
        this.JZ?.GetRootItem()
            .SetUIRelativeRotation(e), this.aVf?.GetRootItem()
            .SetUIRelativeRotation(e), this.hVf?.GetRootItem()
            .SetUIRelativeRotation(e)
    }
    InitItem() {
        this.GetRootItem()
            ?.SetUIRelativeRotation(Rotator_1.Rotator.Create(0, 0, 0)
                .ToUeRotator()), this.GetRootItem()
            ?.SetUIItemScale(new UE.Vector(1, 1, 1)), this.GetRootItem()
            ?.SetAlpha(1)
    }
    SetType(e) {
        this.SetActive(!0), this.JZ?.SetHighLight(2 === e), this.GetItem(0)
            ?.SetUIActive(0 === e), this.GetItem(1)
            ?.SetAlpha(1), this.GetItem(2)
            ?.SetAlpha(0), this.GetItem(3)
            ?.SetAlpha(0)
    }
    SetFill(e) {
        this.JZ?.SetFillAmount(e), this.aVf?.SetFillAmount(e), this.hVf?.SetFillAmount(e), this.JZ
            ?.SetCustomMaterialScalarParameter(e), this.aVf?.SetCustomMaterialScalarParameter(e), this.hVf
            ?.SetCustomMaterialScalarParameter(e)
    }
    PlayAnim(e) {
        this.$pt.GetCurrentSequence() === e ? this.$pt.ReplaySequenceByKey(e) : (this.$pt.StopPlayingSequence(!
            1, !0), this.$pt.PlayLevelSequenceByName(e, !1))
    }
    PlayLevelSequenceByName(e) {
        this.$pt.PlayLevelSequenceByName(e)
    }
    StopPlayingSequence(e) {
        this.$pt.GetCurrentSequence() === e && this.$pt.StopPlayingSequence(!1, !0)
    }
}
exports.ArtemisQteRingSingleItem = ArtemisQteRingSingleItem;
//# sourceMappingURL=ArtemisQteRingSingleItem.js.map
