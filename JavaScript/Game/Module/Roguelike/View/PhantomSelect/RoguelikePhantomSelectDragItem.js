"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePhantomSelectDragItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RoguelikePhantomSelectDragItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnSelectCallback = void 0, this.CanToggleStateChange = void 0, this.$8i =
            void 0, this.T2C = () => {
                var t;
                return !this.CanToggleStateChange || (t = this.GetExtendToggle(0)
                    .GetToggleState(), this.CanToggleStateChange(1 === t))
            }, this.kqe = t => {
                this.OnSelectCallback?.(this.$8i, 1 === t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.T2C)
    }
    SetToggleInteractive(t) {
        this.GetExtendToggle(0)
            .SetSelfInteractive(t)
    }
    Refresh(t, e, i) {
        this.$8i = t, this.GetItem(2)
            .SetUIActive(t.IsLock);
        t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguePhantomConfig(t.PhantomId);
        t && this.SetTextureByPath(t.PokemonIcon, this.GetTexture(1))
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(0, t)
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(1, t)
    }
}
exports.RoguelikePhantomSelectDragItem = RoguelikePhantomSelectDragItem;
//# sourceMappingURL=RoguelikePhantomSelectDragItem.js.map
