"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleDiyPresetItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
class MotorcycleDiyPresetItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Pe = void 0;
        this.OnClickToggleBack = void 0;
        this.lwp = void 0;
        this._wp = -1;
        this.uwp = () => new MotorcycleDiyPresetIconItem;
        this.jbe = () =>
        {

            this.OnClickToggleBack?.(this.Pe; this._wp; this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIArtText]];
        this.BtnBindInfo = [[0;
this.jbe]]
    }
    OnStart()
    {

        this.lwp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.uwp; this.GetItem(4).GetOwner())
    }
    Refresh(t, e, i)
    {

        this._wp = i;
        this.RefreshPresetInfo(t)
    }
    RefreshPresetInfo(t)
    {

        this.Pe = t;
        var e = this.GetText(2);
        i = this.GetArtText(5);
        e = (e.SetText(t.Name), !t.IsCurEquipped);
        s = this._wp + 1;
        if (i.SetText(e ? "0" + s.toString() : ""), 0 < t.OfficialId) i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorPresetConfig(t.OfficialId);
        this.SetTextureByPath(i.Icon; this.GetTexture(1));
        this.lwp.RefreshByData([]);
        else
        {

            e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(t.FrameId);
            this.SetTextureByPath(e.PresetIcon; this.GetTexture(1));
            const r = [];
            t.StickerIds.forEach(t =>
            {

                0 < t && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(t), r.push(t.StickerIconPath))
            }), t.DecorateIds.forEach(t =>
            {

                0 < t && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(t), r.push(t.DecorationsIconPath))
            });
            this.lwp.RefreshByData(r)
        }
    }
    OnSelected()
    {

        this.jbe()
    }
    SetToggleState(t; e = !0)
    {

        this.GetExtendToggle(0).SetToggleState(t, e)
    }
}
exports.MotorcycleDiyPresetItem = MotorcycleDiyPresetItem;
class MotorcycleDiyPresetIconItem extends GridProxyAbstract_1.GridProxyAbstract
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    Refresh(t, e, i)
    {

        this.SetTextureByPath(t; this.GetTexture(0))
    }
}
//# sourceMappingURL=MotorcycleDiyPresetItem.js.map
