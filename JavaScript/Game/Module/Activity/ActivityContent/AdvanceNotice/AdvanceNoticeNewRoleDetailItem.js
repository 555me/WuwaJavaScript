"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeNewRoleDetailItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    SimpleGenericLayout_1 = require("../../../Util/Layout/SimpleGenericLayout"),
    AdvanceNoticeDefine_1 = require("./AdvanceNoticeDefine");
class AdvanceNoticeNewRoleDetailItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$be = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UISprite],
            [2, UE.UIHorizontalLayout],
            [5, UE.UISprite],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        this.$be = new SimpleGenericLayout_1.SimpleGenericLayout(this.GetHorizontalLayout(2)), this.GetItem(1)
            .SetUIActive(!1)
    }
    Refresh(e) {
        e = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabCharacterById(e);
        1 === e.Type ? this.g0o(e) : this.a8l(e)
    }
    g0o(e) {
        this.GetTexture(3)
            ?.SetUIActive(!0), this.GetSprite(5)
            ?.SetUIActive(!1), this.GetText(0)
            .ShowTextNew(e.NameText);
        var i = this.GetTexture(3),
            t = this.GetSprite(4);
        this.SetTextureByPath(e.ElementIconPath, i), this.SetSpriteByPath(e.ElementBgIconPath, t, !1), this.n4e(
            e.QualityId)
    }
    a8l(e) {
        this.GetTexture(3)
            ?.SetUIActive(!1), this.GetSprite(5)
            ?.SetUIActive(!0), this.GetText(0)
            .ShowTextNew(e.NameText);
        var i = e.QualityId,
            t = AdvanceNoticeDefine_1.starToWeaponGachaBgResourceId[i],
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.SetSpriteByPath(t, this.GetSprite(4), !1), this.SetSpriteByPath(e.WeaponTypeIconPath, this
            .GetSprite(5), !1), this.n4e(i)
    }
    n4e(e) {
        this.$be.RebuildLayout(e)
    }
}
exports.AdvanceNoticeNewRoleDetailItem = AdvanceNoticeNewRoleDetailItem;
//# sourceMappingURL=AdvanceNoticeNewRoleDetailItem.js.map
