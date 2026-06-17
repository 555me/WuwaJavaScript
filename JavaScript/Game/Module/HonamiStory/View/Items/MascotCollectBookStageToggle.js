"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MascotCollectBookStageToggle = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MascotCollectBookStageToggle extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CNe = void 0, this.xOl = void 0, this.F5d = void 0, this.yvm = void 0, this
            .Cke = () => {
                this.F5d?.(this)
            }
    }
    OnBeforeCreateImplement() {
        this.yvm = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this.yvm)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.Cke]
        ]
    }
    OnStart() {
        this.CNe || (this.CNe = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()), this
            .GetExtendToggle(0)
            .SetToggleStateForce(0)
    }
    get Data() {
        return this.xOl
    }
    Refresh(t, e, i) {
        this.xOl = t, this.sbi(), t.IsSecretFinished && this.yvm?.PlaySequence("Unlock")
    }
    sbi() {
        var e = this.xOl.IsAreaUnlock;
        if (this.GetItem(9)
            .SetUIActive(!e), this.GetItem(10)
            .SetUIActive(e), this.GetItem(11)
            .SetUIActive(e), this.GetExtendToggle(0)
            .SetSelfInteractive(e), this.GetText(8)
            ?.ShowTextNew(this.xOl.Name), e) {
            var e = this.xOl.CollectMascotState,
                i = (this.GetSprite(4)
                    ?.SetUIActive(1 === e), this.GetTexture(3)
                    ?.SetUIActive(0 === e), this.GetTexture(1)),
                i = (0 !== e && this.SetTextureShowUntilLoaded(this.xOl.Config.ToggleBgPath, i), i.SetUIActive(
                    0 !== e), this.CNe.GetHonamiStoryMascotDataListByAreaId(this.xOl.Id));
            let t = 5;
            for (const s of i) this.GetSprite(t)
                ?.SetUIActive(0 !== s.State), t++
        } else this.GetText(8)
            ?.ShowTextNew("HonamiStory_UnknownAreaName");
        this.SetTextureShowUntilLoaded(this.xOl.Config.ToggleBgPath, this.GetTexture(12))
    }
    BindStageToggleClick(t) {
        this.F5d = t
    }
    OnSelected() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(1)
    }
    OnDeselected() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0)
    }
}
exports.MascotCollectBookStageToggle = MascotCollectBookStageToggle;
//# sourceMappingURL=MascotCollectBookStageToggle.js.map
