"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarKeyItem = void 0;
const UE = require("ue");
InputEnums_1 = require("../../../../Input/InputEnums");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
InputMultiKeyItemGroup_1 = require("../../../Common/InputKey/InputMultiKeyItemGroup");
class SpecialEnergyBarKeyItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Qtt = void 0;
        this.Lo = void 0;
        this.oyM = 0
    }
    SetConfig(e)
    {
        this.Lo = e;
        this.oyM = e.KeyType
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.Qtt = new InputMultiKeyItemGroup_1.InputMultiKeyItemGroup, await this.Qtt.CreateByActorAsync(this.GetItem(0).GetOwner())
    }
    OnStart()
    {
        this.SwitchToKeyInfoListInner(this.Lo.KeyInfoList)
    }
    SwitchToDefault()
    {
        this.oyM = this.Lo.KeyType;
        this.SwitchToKeyInfoListInner(this.Lo.KeyInfoList)
    }
    SetKeyType(e)
    {
        this.oyM = e
    }
    SwitchToKeyInfoList(e)
    {
        this.SwitchToKeyInfoListInner(e)
    }
    SwitchToKeyInfoListInner(e)
    {
        var t = e[0];
        e = e[1];
        let i = "";
        if (0 === this.oyM) i = "";
        else switch (this.oyM)
        {
            case 1:
                i = "+";
                break;
            case 2:
                i = "/";
                break;
            default:
                i = ""
        }
        t = {
            SingleActionOrAxisKeyItem: this.Ldt(t),
            DoubleActionOrAxisKeyItem: e ? this.Ldt(e) : void 0,
            LinkString: i
        };
        this.Qtt?.Refresh(t);
        this.Qtt?.SetActive(!0)
    }
    Ldt(e)
    {
        var t = 1 === e.Action;
        return {
            ActionOrAxisName: InputEnums_1.EInputAction[e.ActionType],
            IsLongPressProcessVisible: t,
            IsTextArrowVisible: t
        }
    }
    RefreshKeyEnable(e, t)
    {
        this.Qtt?.SetEnable(e, t)
    }
}
exports.SpecialEnergyBarKeyItem = SpecialEnergyBarKeyItem;
//# sourceMappingURL=SpecialEnergyBarKeyItem.js.map
