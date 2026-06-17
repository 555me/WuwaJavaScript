"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeaponSkinViewModel = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
SkinViewModelBase_1 = require("../../SkinViewModelBase");
WeaponSkinDefine_1 = require("../../Tab/Weapon/WeaponSkinDefine");
WeaponSkinGridData_1 = require("./WeaponSkinGridData");
class WeaponSkinViewModel extends SkinViewModelBase_1.ViewModelBase
{

    constructor()
    {

        super();
        this.C0t = void 0;
        this.K9m = WeaponSkinDefine_1.WEAPON_SKIN_DEFAULT_ID;
        this.Ail = (e, i) =>
        {

            this.C0t.RoleId === e && (this.K9m = this.GetEquipSkinId(); this.SetEquipSkinId(i))
        };
        this.xil = e =>
        {

            this.C0t.RoleId === e && (this.K9m = this.GetEquipSkinId(); this.SetEquipSkinId(WeaponSkinDefine_1.WEAPON_SKIN_DEFAULT_ID))
        };
        this.GridItemCanExecuteChange = e =>
        {

            e = e.SkinId;
            return this.GetSelectedSkinId() !== e
        };
        this.DataMap.set(1, []);
        this.DataMap.set(0, !1);
        this.DataMap.set(2, void 0);
        this.DataMap.set(3, void 0);
        this.DataMap.set(4, !0)
    }
    get PrevEquipSkinId()
    {

        return this.K9m
    }
    Init(e)
    {

        this.C0t = e;
        this.sTl();
        this.InitSelectedWeaponSkinId()
    }
    SetIsInShowWeapon(e, i)
    {

        this.SetData(0, e, i)
    }
    GetIsInShowWeapon()
    {

        return this.GetData(0)
    }
    SetEquipSkinId(e, i)
    {

        this.SetData(2, e, i)
    }
    GetEquipSkinId()
    {

        return this.GetData(2)
    }
    SetSelectedSkinId(e, i)
    {

        this.SetData(3, e, i)
    }
    GetSelectedSkinId()
    {

        return this.GetData(3)
    }
    GetSkinDataList()
    {

        return this.GetData(1)
    }
    SetWeaponUiVisible(e, i)
    {

        this.SetData(4, e, i)
    }
    GetWeaponUiVisible()
    {

        return this.GetData(4)
    }
    AddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EquipWeaponSkin; this.Ail), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UninstallWeaponSkin; this.xil)
    }
    RemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EquipWeaponSkin; this.Ail), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UninstallWeaponSkin; this.xil)
    }
    sTl()
    {

        var e = (ModelManager_1.ModelManager.WeaponModel?.GetWeaponDataByIncId(this.C0t.WeaponId)).GetWeaponConfig().WeaponType;
        e = ConfigManager_1.ConfigManager.SkinConfig.GetWeaponSkinConfigListByType(e);
        i = this.C0t.RoleId;
        const t = this.wil(WeaponSkinDefine_1.WEAPON_SKIN_DEFAULT_ID, i);
        var n = this.GetSkinDataList();
        n.push(t);
        for (const s of e)
            if (!s.HideInSkinView)
            {

                const t = this.wil(s.Id, i);
                n.push(t)
            }
    }
    wil(e, i)
    {

        return new WeaponSkinGridData_1.WeaponSkinData(e, i)
    }
    InitSelectedWeaponSkinId()
    {

        var e = ModelManager_1.ModelManager.WeaponSkinModel.GetSkinIdByRoleId(this.C0t.RoleId);
        e = (this.SetEquipSkinId(e); this.GetDataIndexBySkinId(e));
        i = this.GetSkinDataList();
        this.SetSelectedSkinId(i[e].SkinId)
    }
    RefreshEquipSkinId()
    {

        var e = ModelManager_1.ModelManager.WeaponSkinModel.GetSkinIdByRoleId(this.C0t.RoleId);
        this.GetEquipSkinId() !== e && this.SetEquipSkinId(e, !0)
    }
    GetDataIndexBySkinId(i)
    {

        var e = this.GetSkinDataList().findIndex(e => e.SkinId === i);
        return e < 0 ? 0 : e
    }
}
exports.WeaponSkinViewModel = WeaponSkinViewModel;
//# sourceMappingURL=WeaponSkinViewModel.js.map
