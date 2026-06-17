"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaMapEntranceDifficultItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine");
class PhantomArenaMapEntranceDifficultItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Bsf = 0, this.SelectCallBack = void 0, this.GetCurrentMapId = void 0, this
            .jbe = e => {
                0 !== e && (this.SelectCallBack?.(this.Bsf), this.ScrollViewDelegate?.SelectGridProxy(this
                    .GridIndex, this.DisplayIndex, !1))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(() => this.ScrollViewDelegate?.GetSelectedGridIndex() !== this.GridIndex),
            this.GetExtendToggle(0)
            .SetToggleState(0, !1)
    }
    Refresh(e, t, i) {
        this.Bsf = e;
        e = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(PhantomArenaDefine_1
                .difficultNumTextures[e]), this.TrySetTextureByPath(e, this.GetTexture(1)), e = this
            .GetCurrentMapId?.(), e = !!e && ModelManager_1.ModelManager.PhantomArenaModel
            .GetPermanentIsDifficultCompleted(e, this.Bsf);
        this.GetItem(2)
            ?.SetUIActive(e)
    }
    OnSelected(e) {
        this.GetExtendToggle(0)
            .SetToggleState(1, e)
    }
    OnDeselected(e) {
        this.GetExtendToggle(0)
            .SetToggleState(0, e)
    }
    GetKey(e, t) {
        return this.Bsf
    }
}
exports.PhantomArenaMapEntranceDifficultItem = PhantomArenaMapEntranceDifficultItem;
//# sourceMappingURL=PhantomArenaMapEntranceDifficultItem.js.map
