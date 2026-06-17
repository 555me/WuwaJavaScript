"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeFormationRoleItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class FlagChallengeFormationRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.NTt = void 0, this.nqe = () => {
            this.Pe && this.Pe.RoleData && this.NTt?.(this.Pe.RoleData.GetDataId())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    Refresh(t, s, e) {
        var i, t = (this.Pe = t)
            .RoleData;
        const r = this.GetTexture(2);
        r.SetUIActive(!1), t && (i = t.GetRoleConfig(), this.SetRoleIcon(i.RoleHeadIconCircle, r, t.GetRoleId(),
            void 0, () => {
                r.SetUIActive(!0)
            }))
    }
    SetClickCallback(t) {
        this.NTt = t
    }
}
exports.FlagChallengeFormationRoleItem = FlagChallengeFormationRoleItem;
//# sourceMappingURL=FlagChallengeFormationRoleItem.js.map
