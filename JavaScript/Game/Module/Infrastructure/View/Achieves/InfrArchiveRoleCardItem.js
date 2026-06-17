"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrArchiveRoleCardItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class InfrArchiveRoleCardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.xe = 0, this.SelectedCallBack = void 0, this.f5m = () => {
            this.SelectedCallBack?.(this.GridIndex)
        }
    }
    get MsgId() {
        return this.xe
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.f5m]
        ]
    }
    Refresh(e) {
        this.xe = e, this.C5m()
    }
    C5m() {
        var e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetInfrPhoneMessageConfigById(this.xe),
            r = ModelManager_1.ModelManager.PhoneMsgModel.IsPhoneMsgUnlock(this.xe);
        this.GetItem(1)
            .SetUIActive(!r), this.GetItem(3)
            .SetUIActive(r), this.SetTextureByPath(e.RoleTexturePath, this.GetTexture(4)), this.GetText(5)
            .ShowTextNew(e.Name)
    }
    SetSelectedCallBack(e) {
        this.SelectedCallBack = e
    }
}
exports.InfrArchiveRoleCardItem = InfrArchiveRoleCardItem;
//# sourceMappingURL=InfrArchiveRoleCardItem.js.map
