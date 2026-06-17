"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoWeaponTagItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class KurotatoWeaponTagItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ypt = void 0, this.adC = void 0, this.IsOutside = !1, this.hdC = e => {
            this.adC?.(this.ypt, e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIExtendToggle],
            [3, UE.UIText],
            [4, UE.UISprite]
        ], this.BtnBindInfo = [
            [2, this.hdC]
        ]
    }
    Refresh(e) {
        this.ypt = e;
        var t = ConfigManager_1.ConfigManager.KurotatoConfig,
            i = ModelManager_1.ModelManager.KurotatoModel,
            s = e[0],
            a = t.GetWeaponBuildById(s.BuildId),
            a = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a.Name) ?? "",
            s = i.GetWeaponBuildLevelByBuildId(s.BuildId),
            a = this.IsOutside ? a : a + ` (${s})`,
            s = (this.GetText(1)
                .SetText(a), 1 < e.length);
        this.GetText(3)
            .SetUIActive(s), this.GetSprite(4)
            .SetUIActive(s), s && (a = e[1], s = t.GetWeaponBuildById(a.BuildId), e = MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew(s.Name) ?? "", t = i.GetWeaponBuildLevelByBuildId(a
                    .BuildId), s = this.IsOutside ? e : e + ` (${t})`, this.GetText(3)
                .SetText(s))
    }
    SetClickCb(e) {
        this.adC = e
    }
    SetChecked(e) {
        e = e ? 1 : 0;
        this.GetExtendToggle(2)
            .SetToggleStateForce(e, !1)
    }
    IsChecked() {
        return 1 === this.GetExtendToggle(2)
            .GetToggleState()
    }
    GetDataList() {
        return this.ypt
    }
}
exports.KurotatoWeaponTagItem = KurotatoWeaponTagItem;
//# sourceMappingURL=KurotatoWeaponTagItem.js.map
