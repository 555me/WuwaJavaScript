"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorUnlockView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    UiTickViewBase_1 = require("../../../../../../Ui/Base/UiTickViewBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager");
class SpringManorUnlockView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.kQ_ = !1, this._at = 0, this.tEt = CommonParamById_1.configCommonParamById
            .GetIntConfig("SpringManorLevelDisplayTime"), this._wg = void 0, this.nqe = () => {
                UiManager_1.UiManager.OpenView("Spring26AtmosphereLevelView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    OnStart() {
        this._at = this.tEt, this._wg = this.GetSprite(1)
    }
    OnTick(i) {
        this._wg?.SetFillAmount(this._at / this.tEt), this._at <= 0 ? this.kQ_ || (this.CloseMe(), this.kQ_ = !
            0) : this._at -= i
    }
}
exports.SpringManorUnlockView = SpringManorUnlockView;
//# sourceMappingURL=SpringManorUnlockView.js.map
