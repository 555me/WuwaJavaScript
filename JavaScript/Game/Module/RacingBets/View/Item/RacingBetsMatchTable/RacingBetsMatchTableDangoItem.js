"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsMatchTableDangoItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class RacingBetsMatchTableDangoItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.e4p = !1, this.nJa = (t, e) => {
            this.e4p && "Loop" === e && this.RootActor.PlayLevelSequenceByKey("Loop")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnBeforeShow() {
        this.RootActor.OnSequencePlayEvent.Bind(this.nJa)
    }
    Refresh(e, t, r) {
        var s = 0 === e.DangoId;
        if (this.GetItem(1)
            ?.SetUIActive(s), this.GetTexture(0)
            ?.SetUIActive(!s), !s) {
            this.e4p = e.IsNeedPlayLevelSequence;
            var i = ConfigManager_1.ConfigManager.DangoConfig.GetDangoById(e.DangoId);
            let t = "";
            var o = this.GetTexture(0);
            e.IsMatchFinished && e.IsPromote && (t = i.IconAttack), e.IsMatchFinished && !e.IsPromote && (t = i
                .IconDamage, o?.SetChangeColor(!0, o.changeColor)), e.IsMatchFinished || (t = e.IsCurMatch ?
                i.IconAttack : i.Icon), this.SetTextureByPath(t, o)
        }
        this.GetItem(2)
            ?.SetUIActive(e.IsNeedCheer && !s)
    }
    OnBeforeHide() {
        this.RootActor?.OnSequencePlayEvent.Unbind()
    }
}
exports.RacingBetsMatchTableDangoItem = RacingBetsMatchTableDangoItem;
//# sourceMappingURL=RacingBetsMatchTableDangoItem.js.map
