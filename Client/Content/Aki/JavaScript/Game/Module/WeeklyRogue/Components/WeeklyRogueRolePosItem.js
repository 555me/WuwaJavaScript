"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueRolePosItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class WeeklyRogueRolePosItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.LAe = void 0, this.OnBtnClickFunc = void 0, this.eje = () => {
            this.OnBtnClickFunc?.(this.LAe?.Data)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.eje]
        ]
    }
    Refresh(e, t, s) {
        var i, r;
        void 0 === (this.LAe = e).Data ? (this.JGu(!1), this.GetItem(2).SetUIActive(!1)) : (r = (i = e.Data).GetRoleConfig(), i = i?.GetRoleSkinId() ?? r.SkinId, (r = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i)) && (this.SetTextureShowUntilLoaded(r.RoleHeadIconCircle, this.GetTexture(1)), this.GetItem(2).SetUIActive(e.IsRecommend)))
    }
    JGu(e) {
        this.GetTexture(1).SetUIActive(e)
    }
}
exports.WeeklyRogueRolePosItem = WeeklyRogueRolePosItem;
//# sourceMappingURL=WeeklyRogueRolePosItem.js.map