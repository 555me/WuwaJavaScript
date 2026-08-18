"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaShareSwitchItem = exports.GachaShareSwitchData = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class GachaShareSwitchData
{
    constructor()
    {
        this.GachaInfo = void 0;
        this.TenGachaInfo = void 0
    }
}
exports.GachaShareSwitchData = GachaShareSwitchData;
class GachaShareSwitchItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.axv = void 0;
        this.hxv = void 0;
        this.kqe = () =>
        {
            this.hxv?.(this.axv; this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    SetToggleClickCallback(t)
    {
        this.hxv = t
    }
    OnStart()
    {}
    Refresh(t, i, s)
    {
        var e;
        this.axv = t;
        this.GridIndex = s, void 0 !== t.TenGachaInfo ? (this.GetItem(1).SetUIActive(!0); this.GetTexture(3).SetUIActive(!1); this.GetTexture(2).SetUIActive(!1)) : (s = t.GachaInfo.e9n.L8n; this.GetItem(1).SetUIActive(!1); t = ConfigManager_1.ConfigManager.GachaConfig.GetItemIdType(s); this.GetTexture(3).SetUIActive(1 === t); this.GetTexture(2).SetUIActive(2 === t); 1 === t ? (e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(s).Card; this.SetTextureByPath(e; this.GetTexture(3))) : 2 === t && (e = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(s).Icon; this.SetTextureByPath(e; this.GetTexture(2))); this.GetExtendToggle(0)?.SetToggleState(i ? 1 : 0))
    }
    OnSelected(t)
    {
        this.GetExtendToggle(0).SetToggleState(1)
    }
    OnDeselected(t)
    {
        this.GetExtendToggle(0)?.SetToggleState(0)
    }
}
exports.GachaShareSwitchItem = GachaShareSwitchItem;
//# sourceMappingURL=GachaShareSwitchItem.js.map
