"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueRolePosItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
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
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.eje]
        ]
    }
    Refresh(e, t, i) {
        var r, s;
        this.LAe = e, this.GetItem(3)
            ?.SetUIActive(!1), void 0 === e.Data ? (this.JGu(!1), this.GetItem(2)
                .SetUIActive(!1)) : (s = (r = e.Data)
                .GetRoleConfig(), s = r?.GetRoleSkinId() ?? s.SkinId, (s = ConfigManager_1.ConfigManager
                    .SkinConfig.GetRoleSkinConfig(s)) && (this.SetTextureShowUntilLoaded(s.RoleHeadIconCircle,
                        this.GetTexture(1)), this.GetItem(2)
                    .SetUIActive(e.IsRecommend), s = ModelManager_1.ModelManager.RoleModel
                    .GetRoleSkillBranchIndexInCurrentGamePlay(r.GetRoleId()), this.GetItem(3)
                    ?.SetUIActive(-1 < s), -1 < s) && this.XxC(0 === s))
    }
    JGu(e) {
        this.GetTexture(1)
            .SetUIActive(e)
    }
    XxC(e) {
        var t = this.GetItem(3),
            e = UE.Rotator.MakeFromEuler(new UE.Vector(0, e ? 0 : 180, 0));
        t?.SetUIRelativeRotation(e)
    }
}
exports.WeeklyRogueRolePosItem = WeeklyRogueRolePosItem;
//# sourceMappingURL=WeeklyRogueRolePosItem.js.map
