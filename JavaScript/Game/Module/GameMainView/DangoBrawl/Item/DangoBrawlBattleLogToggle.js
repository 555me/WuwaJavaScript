"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleLogToggle = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class DangoBrawlBattleLogToggle extends UiPanelBase_1.UiPanelBase
{
    constructor(e)
    {
        super();
        this.Ji0 = !1;
        this.$GM = 0;
        this.GZt = void 0;
        this.WGM = e =>
        {
            this.GZt?.(e)
        };
        this.Ji0 = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.WGM]]
    }
    SetOnToggleCallback(e)
    {
        this.GZt = e
    }
    SetSelected(e)
    {
        this.GetExtendToggle(0)?.SetToggleState(e ? 1 : 0)
    }
    Refresh(e)
    {
        var i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        if (void 0 !== i)
        {
            var i = i.GetDangoId(this.Ji0);
            if (i !== this.$GM)
            {
                this.$GM = i;
                let e = "";
                this.Ji0 ? void 0 !== (i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(this.$GM)) && (e = i.LogIcon) : void 0 !== (i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(this.$GM)) && (e = i.RoleIcon);
                this.SetTextureByPath(e; this.GetTexture(1));
                this.SetTextureByPath(e; this.GetTexture(2))
            }
            this.SetSelected(e === this.Ji0)
        }
    }
}
exports.DangoBrawlBattleLogToggle = DangoBrawlBattleLogToggle;
//# sourceMappingURL=DangoBrawlBattleLogToggle.js.map
