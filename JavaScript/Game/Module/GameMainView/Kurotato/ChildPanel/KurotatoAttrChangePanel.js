"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoAttrChangePanel = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    KurotatoUtil_1 = require("../../../Kurotato/KurotatoUtil"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MAX_ATTR_COUNT = 3,
    HIDE_DELAY = 3e3;
class KurotatoAttrChangePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.R0m = void 0, this.my0 = [], this.gy0 = 0, this.fy0 = 0, this.Hea = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.R0m = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), () =>
            new KurotatoAttrChangeItem), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this
            .GetRootItem()), this.Hide()
    }
    ShowLevelUp() {
        this.GetText(0)
            .SetUIActive(!0), this.gy0 = HIDE_DELAY, this.Hea.PlayOrReplaySequenceByName("Start")
    }
    ShowAttrChange(t) {
        for (var [e, i] of Object.entries(t)) {
            var r, s, e = Number(e),
                a = ModelManager_1.ModelManager.KurotatoModel.GetSystemPropertyValue(e),
                i = i - a;
            0 != i && ((a = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(e)) && !a
                .IsBlockFloat) && (s = 0 <= i ? "+" : "-", e = KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(
                        e, Math.abs(i)), r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a.ShowName) ??
                    a.ShowName, s = KurotatoUtil_1.KurotatoUtil.WrapAttrValueColor(s + e, i, a.BasicValue), this
                    .my0.push({
                        Text: "" + s + r,
                        IconPath: a.Icon
                    }))
        }
        0 !== this.my0.length && (this.my0.length > MAX_ATTR_COUNT && this.my0.splice(0, this.my0.length -
                MAX_ATTR_COUNT), this.R0m.RefreshByData(this.my0), this.GetVerticalLayout(1)
            .RootUIComp.SetUIActive(!0), this.fy0 = HIDE_DELAY)
    }
    OnTick(t) {
        0 < this.gy0 && (this.gy0 -= t, this.gy0 <= 0) && this.GetText(0)
            .SetUIActive(!1), 0 < this.fy0 && (this.fy0 -= t, this.fy0 <= 0) && (this.my0.length = 0, this
                .GetVerticalLayout(1)
                .RootUIComp.SetUIActive(!1)), this.gy0 <= 0 && this.fy0 <= 0 && this.SetUiActive(!1)
    }
    HideTip() {
        this.SetUiActive(!0)
    }
}
exports.KurotatoAttrChangePanel = KurotatoAttrChangePanel;
class KurotatoAttrChangeItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture]
        ]
    }
    Refresh(t, e, i) {
        this.GetText(0)
            .SetText(t.Text), this.SetTextureByPath(t.IconPath, this.GetTexture(1))
    }
}
//# sourceMappingURL=KurotatoAttrChangePanel.js.map
