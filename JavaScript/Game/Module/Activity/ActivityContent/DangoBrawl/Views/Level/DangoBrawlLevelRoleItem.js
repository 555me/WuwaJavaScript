"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlLevelRoleItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
class DangoBrawlLevelRoleItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Wst = void 0;
        this.kwd = () =>
        {
            var e = Object.assign(new DangoBrawlInterface_1.DangoBrawlRoleViewOpenData,
            {
                RoleId: this.Wst?.RoleId
            });
            UiManager_1.UiManager.OpenView("DangoBrawlRoleHandBookView", e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITextureTransitionComponent], [2, UE.UIItem], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kwd]]
    }
    Refresh(e)
    {
        this.Wst = e;
        var a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e.RoleId);
        void 0 !== a && (this.SetTextureTransitionByPath(a.RoleUnlockIcon; this.GetUiTextureTransitionComponent(1)); this.GetItem(2)?.SetUIActive(!e.IsUnlocked); this.GetItem(3)?.SetUIActive(e.IsUnlocked))
    }
}
exports.DangoBrawlLevelRoleItem = DangoBrawlLevelRoleItem;
//# sourceMappingURL=DangoBrawlLevelRoleItem.js.map
