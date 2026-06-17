"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopEntryRoleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class CoopEntryRoleItem extends UiPanelBase_1.UiPanelBase {
    constructor(i) {
        super(), this.Pe = void 0, this.SelectCallback = void 0, this.PointerEnterCallback = void 0, this
            .PointerExitCallback = void 0, this.CNe = void 0, this.YP = () => {
                this.SelectCallback?.(this.Pe)
            }, this.ki1 = () => {
                this.Pe?.IsUnLock && this.PointerEnterCallback?.(this.Pe)
            }, this.sHm = () => {
                this.PointerExitCallback?.()
            }, this.CNe = i
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UISprite],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.YP]
        ]
    }
    OnStart() {
        var i = this.GetButton(0);
        i.OnPointEnterCallBack.Bind(this.ki1), i.OnPointExitCallBack.Bind(this.sHm)
    }
    OnBeforeDestroy() {
        var i = this.GetButton(0);
        i.OnPointEnterCallBack.Unbind(), i.OnPointExitCallBack.Unbind()
    }
    Refresh(i, t, s) {
        this.Pe = i;
        var e = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopRoleConfigByRoleId(i.RoleId),
            e = (this.SetTextureByPath(i.IconPath, this.GetTexture(2)), e?.RoleName && LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(6), e.RoleName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                    7), "Coop_Role_Number", i.CurRoleLevel, i.MaxCoopLevel), this.GetItem(1)
                .SetUIActive(i.IsUnLock), this.GetItem(5)
                .SetUIActive(i.IsUnLock), this.GetItem(4)
                .SetUIActive(!i.IsUnLock), this.GetItem(3)
                .SetUIActive(i.IsMaxLevel), this.CNe.IsRoleHasRedDot(i.RoleId));
        this.GetSprite(8)
            .SetUIActive(i.IsMaxLevel && !e), this.GetItem(9)
            .SetUIActive(e)
    }
}
exports.CoopEntryRoleItem = CoopEntryRoleItem;
//# sourceMappingURL=CoopEntryRoleItem.js.map
