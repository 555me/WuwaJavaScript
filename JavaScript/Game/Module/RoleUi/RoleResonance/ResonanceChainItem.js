"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ResonanceChainBaseItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class ResonanceChainBaseItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ResonanceId = 0, this.RoleId = 0, this.IsActivate = !1, this.Wai = !1, this
            .pqe = void 0, this.$pt = void 0, this.ActivateSequenceName = void 0, this
            .OnActivateSequenceEndCallBack = void 0, this.LoadPromise = void 0, this.Bco = () => {
                this.pqe && this.pqe(this.ResonanceId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.Bco]
        ]
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy() {
        this.$pt?.Clear()
    }
    Update(e, t, i) {
        this.ResonanceId = t, this.RoleId = e, this.IsActivate = i, this.Refresh()
    }
    Refresh() {
        this.RefreshToggleState(), this.Kbe(), this.wtp(), this.RefreshRedDot()
    }
    ShowItem() {
        this.SetUiActive(!0), this.bco()
    }
    GetUiItemForGuide() {
        return this.GetExtendToggle(0)
            ?.GetOwner()
            .GetComponentByClass(UE.UIItem.StaticClass())
    }
    BindToggleCallBack(e) {
        this.pqe = e
    }
    RefreshToggleState(e = !1) {
        var t = this.Wai ? 1 : 0;
        e ? this.GetExtendToggle(0)
            .SetToggleStateForce(t) : this.GetExtendToggle(0)
            .SetToggleState(t)
    }
    SetSelectState(e) {
        this.Wai = e
    }
    Kbe() {
        var e = ConfigManager_1.ConfigManager.RoleResonanceConfig.GetRoleResonanceById(this.ResonanceId),
            t = this.GetTexture(6),
            i = this.GetTexture(4);
        e && !StringUtils_1.StringUtils.IsBlank(e.NodeIcon) && (this.SetTextureByPath(e.NodeIcon, i), this
            .SetTextureByPath(e.NodeIcon, t)), i.SetUIActive(!this.IsActivate), t.SetUIActive(this
            .IsActivate)
    }
    wtp() {
        this.GetItem(2)
            ?.SetUIActive(!this.IsActivate), this.GetItem(3)
            ?.SetUIActive(this.IsActivate)
    }
    RefreshMaxActivateItem(e) {
        this.GetItem(1)
            ?.SetUIActive(e)
    }
    RefreshRedDot() {
        var e = ConfigManager_1.ConfigManager.RoleResonanceConfig.GetRoleResonanceById(this.ResonanceId),
            e = ModelManager_1.ModelManager.RoleModel.RedDotResonanceTabHoleCondition(this.RoleId, e
            .GroupIndex);
        this.GetItem(5)
            ?.SetUIActive(e)
    }
    GetResonanceId() {
        return this.ResonanceId
    }
    PlayActivateSequence() {
        this.$pt.PlayLevelSequenceByName("Unlock")
    }
    bco() {
        this.IsActivate ? this.$pt.PlayOrReplaySequenceByName("ActiveSet") : this.$pt
            .PlayOrReplaySequenceByName("LockSet")
    }
}
exports.ResonanceChainBaseItem = ResonanceChainBaseItem;
//# sourceMappingURL=ResonanceChainItem.js.map
