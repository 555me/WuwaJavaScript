"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopRoleItem = void 0;
const UE = require("ue"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class CoopRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(t) {
        super(), this.Data = void 0, this.OnTogClickCallBack = void 0, this.CanExecuteChangeFunc = void 0, this
            .Hea = void 0, this.CNe = void 0, this.pfm = () => {
                this.OnTogClickCallBack?.(this.GridIndex, this.Data)
            }, this.CNe = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.pfm]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetExtendToggle(0)
            .CanExecuteChange.Bind(() => !this.CanExecuteChangeFunc || this.CanExecuteChangeFunc(this
                .GridIndex))
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0
    }
    Refresh(t, e, s) {
        var i = (this.Data = t)
            .IsUnLock;
        i && this.SetTextureByPath(t.IconPath, this.GetTexture(1)), this.GetItem(5)
            .SetUIActive(this.CNe.IsRoleHasRedDot(t.RoleId)), this.GetItem(2)
            .SetUIActive(i), this.GetItem(3)
            .SetUIActive(!i), this.GetItem(4)
            .SetUIActive(t.IsMaxLevel)
    }
    OnSelected(t) {
        this.Hea?.PlayLevelSequenceByName("Select"), this.EUt(!0)
    }
    OnDeselected(t) {
        this.Hea?.StopSequenceByKey("Select"), this.EUt(!1)
    }
    EUt(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(t)
    }
}
exports.CoopRoleItem = CoopRoleItem;
//# sourceMappingURL=CoopRoleItem.js.map
