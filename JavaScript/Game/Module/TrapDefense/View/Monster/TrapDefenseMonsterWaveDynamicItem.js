"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMonsterWaveDynamicItem = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class TrapDefenseMonsterWaveDynamicItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.IGe = void 0, this.lHd = 0, this._Hd = 0, this.uHd = 0, this.cHd = 0, this
            .dHd = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIArtText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIGridLayout],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIVerticalLayout]
        ]
    }
    GetItemSize(t) {
        void 0 === this.IGe && (this.IGe = Vector2D_1.Vector2D.Create()), this.mHd();
        var s = t.GetMonsterDataList()
            .length,
            s = Math.ceil(s / this.cHd),
            t = t.IsEndlessStart ? this.uHd : 0,
            t = this._Hd + t + (s - 1) * this.dHd;
        return this.IGe.Set(this.lHd, t), this.IGe.ToUeVector2D(!0)
    }
    mHd() {
        var t, s, e, i;
        this.lHd || (s = this.GetItem(10), t = this.GetGridLayout(7), i = this.GetItem(9), e = this
            .GetVerticalLayout(12), this.lHd = this.RootItem.GetWidth() - 10, this._Hd = s.GetHeight(), this
            .uHd = e.Padding.Top + e.Padding.Bottom + i.GetHeight(), s = t.CellSize, e = t.Padding, i = t
            .Spacing, this.dHd = s.Y + i.Y, this.cHd = Math.floor((this.lHd - e.Left - e.Right + i.X) / this
                .dHd))
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner())
    }
    ClearItem() {}
}
exports.TrapDefenseMonsterWaveDynamicItem = TrapDefenseMonsterWaveDynamicItem;
//# sourceMappingURL=TrapDefenseMonsterWaveDynamicItem.js.map
