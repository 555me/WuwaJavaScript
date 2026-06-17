"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksRoleSelectItem = void 0;
const UE = require("ue"),
    LocalStorage_1 = require("../../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class DrinksRoleSelectItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Mne = -1, this.ClickCallBack = void 0, this.IsSelectOnCb = void 0, this
            .OnToggleStateChangeFunction = void 0, this.Yai = e => {
                1 === e && this.OnToggleStateChangeFunction && (this.GetItem(2)
                    ?.SetUIActive(!1), this.OnToggleStateChangeFunction(this.Mne))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .OnStateChange.Add(this.Yai)
    }
    OnSelected(e) {
        this.IsSelectOnCb && -1 !== this.Mne && this.Oei(this.IsSelectOnCb(this.Mne))
    }
    Refresh(e, t, i) {
        this.Mne = e;
        var r = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfig(e)
            .RoleId,
            s = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(r);
        this.SetRoleIcon(s.RoleHeadIconCircle, this.GetTexture(1), r);
        var s = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetDrinksProgressMap()
            .get(r),
            r = ModelManager_1.ModelManager.DrinksModel.CheckLevelIsUnlock(e),
            o = void 0 !== s && s.MaxLike,
            a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .DrinksUnlockLevelClicked),
            a = r && !o && (!a || !a.has(e)) || void 0 !== s && s.FirstPass && !s.RewardGet;
        this.GetItem(2)
            ?.SetUIActive(a), this.GetTexture(1)
            .SetAlpha(r ? 1 : .4), this.GetSprite(3)
            ?.SetUIActive(!r), this.GetItem(5)
            ?.SetUIActive(!o), this.GetItem(6)
            ?.SetUIActive(o), this.GetSprite(4)
            ?.SetUIActive(o && !a), this.IsSelectOnCb && this.Oei(this.IsSelectOnCb(e))
    }
    Oei(e, t = !1) {
        this.GetExtendToggle(0)
            .SetToggleState(e ? 1 : 0, t)
    }
}
exports.DrinksRoleSelectItem = DrinksRoleSelectItem;
//# sourceMappingURL=DrinksRoleSelectItem.js.map
