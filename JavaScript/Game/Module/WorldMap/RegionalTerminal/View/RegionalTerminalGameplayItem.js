"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalGameplayItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LOCK_TEXT_ALPHA = .2,
    NORMAL_TEXT_ALPHA = 1;
class RegionalTerminalGameplayItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.l4e = void 0, this.eBl = 0, this.EnableRedDot = !0, this
            .OnClickToggleCallBack = void 0, this.IsToggleSelectOn = void 0, this.kqe = t => {
                this.g_f(1 === t), this.OnClickToggleCallBack?.(1 === t, this.Pe)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIExtendToggleTextureTransition],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    async RefreshAsync(t, i, e) {
        var s = (this.Pe = t)
            .GetLockState(),
            r = ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAreaTerminalByGameplayId(t.Id),
            h = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), r.Name), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(4), r.TagName), this.GetTexture(2)),
            h = (h.SetChangeColor(s, h.changeColor), this.SetTextureShowUntilLoaded(r.Icon, h), this
                .GetUiExtendToggleTextureTransition(1)),
            a = r.TexBgLock,
            r = r.TexBg,
            r = (r && await this.SetExtendToggleTextureTransitionGroupByPath(r, h, [3, 4, 5]), a && await this
                .SetExtendToggleTextureTransitionGroupByPath(a, h, [0, 1, 2]), this.SetPin(ModelManager_1
                    .ModelManager.RegionalTerminalModel.IsGameplayPin(t.Id)), this.GetItem(6)
                ?.SetUIActive(s), this.K8e(), this.IsToggleSelectOn?.(t) ?? !1);
        this.EUt(r)
    }
    OnBeforeDestroy() {
        this.Ovt()
    }
    K8e() {
        var t = this.GetItem(7);
        this.EnableRedDot ? (this.Ovt(), this.l4e = this.Pe.GetRedDotName(), this.eBl = this.Pe.GetRedDotId(),
            this.l4e ? RedDotController_1.RedDotController.BindRedDot(this.l4e, t, void 0, this.eBl) : t
            .SetUIActive(this.Pe.GetRedDotState())) : t.SetUIActive(!1)
    }
    Ovt() {
        var t;
        this.l4e && (t = this.GetItem(7), RedDotController_1.RedDotController.UnBindGivenUi(this.l4e, t, this
            .eBl), this.eBl = 0, this.l4e = void 0)
    }
    SetPin(t) {
        this.GetItem(5)
            ?.SetUIActive(t)
    }
    RefreshFunctional() {
        var t = this.Pe.GetLockState(),
            i = this.GetTexture(2);
        i.SetChangeColor(t, i.changeColor), this.SetPin(ModelManager_1.ModelManager.RegionalTerminalModel
                .IsGameplayPin(this.Pe.Id)), this.GetItem(6)
            ?.SetUIActive(t), this.l4e || this.GetItem(7)
            .SetUIActive(this.Pe.GetRedDotState())
    }
    g_f(t) {
        t = !t && this.Pe.GetLockState() ? LOCK_TEXT_ALPHA : NORMAL_TEXT_ALPHA;
        this.GetItem(8)
            .SetAlpha(t)
    }
    EUt(t) {
        var i = t ? 1 : 0;
        this.GetExtendToggle(0)
            ?.SetToggleState(i), this.g_f(t)
    }
    OnSelected(t) {
        this.EUt(!0)
    }
    OnDeselected(t) {
        this.EUt(!1)
    }
    GetKey(t, i) {
        return t.Id
    }
}
exports.RegionalTerminalGameplayItem = RegionalTerminalGameplayItem;
//# sourceMappingURL=RegionalTerminalGameplayItem.js.map
