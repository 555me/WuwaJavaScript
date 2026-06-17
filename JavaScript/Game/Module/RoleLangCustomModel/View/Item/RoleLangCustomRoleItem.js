"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLangCustomRoleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RoleLangCustomRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.RoleId = 0, this.RoleData = void 0, this.OnToggleSelectedCheck = void 0, this
            .OnToggleStateChangedCallback = void 0, this.sui = t => {
                this.OnToggleStateChangedCallback && this.OnToggleStateChangedCallback(this.RoleId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIExtendToggle],
            [5, UE.UITexture]
        ]
    }
    OnStart() {
        this.GetExtendToggle(4)
            .OnStateChange.Add(this.sui)
    }
    Refresh(t, s, e) {
        var i = t.GetRoleId(),
            t = (this.RoleData = t, this.RoleId = i, this.SetRoleIcon("", this.GetTexture(0), i), this
                .SetRoleIcon("", this.GetTexture(5), i), this.SetElementIcon("", this.GetTexture(1), t
                    .GetElementInfo()
                    .Id), ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(i)),
            r = ConfigManager_1.ConfigManager.MenuBaseConfig.GetRoleLangCustomConfigById(t),
            r = (this.GetText(2)
                .ShowTextNew(r.Text), ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorRoleInfoConfig(i));
        r && (0 === t ? this.GetText(3)
            .ShowTextNew(r.CVNameCn) : 1 === t ? this.GetText(3)
            .ShowTextNew(r.CVNameEn) : 2 === t ? this.GetText(3)
            .ShowTextNew(r.CVNameJp) : 3 === t && this.GetText(3)
            .ShowTextNew(r.CVNameKo), this.OnToggleSelectedCheck) && this.SetSelected(this
            .OnToggleSelectedCheck(i))
    }
    RefreshByData() {
        this.Refresh(this.RoleData, !0, 0)
    }
    SetSelected(t, s = !1) {
        this.GetExtendToggle(4)
            .SetToggleState(t ? 1 : 0, s)
    }
}
exports.RoleLangCustomRoleItem = RoleLangCustomRoleItem;
//# sourceMappingURL=RoleLangCustomRoleItem.js.map
