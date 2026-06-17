"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevViewModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
RoleDevPhantomViewItemDataFactory_1 = require("../PhantomPage/Data/RoleDevPhantomViewItemDataFactory");
RoleDevUtils_1 = require("../RoleDevUtils");
RoleDisplayModelFactory_1 = require("../RoleDisplayModelFactory");
RoleDevRoleViewItemDataFactory_1 = require("../RolePage/Data/RoleDevRoleViewItemDataFactory");
RoleDevSkillViewItemDataFactory_1 = require("../SkillPage/Data/RoleDevSkillViewItemDataFactory");
RoleDevWeaponViewItemDataFactory_1 = require("../WeaponPage/Data/RoleDevWeaponViewItemDataFactory");
class RoleDevViewModel
{

    constructor()
    {

        this.nud = [];
        this.byd = [];
        this.lud = void 0;
        this._ud = void 0;
        this.uud = void 0;
        this.cud = void 0;
        this.sMm = new Set;
        this.EMm = new Map;
        this.IMm = new Map;
        this.oRm = new Map
    }
    InitHotRoleDataList()
    {

        this.byd.length = 0;
        var e, t;
        o = ConfigManager_1.ConfigManager.RoleDevConfig.GetAllRoleDevProsListConfig();
        for (const a of o) 6 !== a.TypeId && 0 !== a.TypeId && (e = RoleDevUtils_1.RoleDevUtils.IsProspectTimeValid(a.Id); t = RoleDevUtils_1.RoleDevUtils.IsGachaValid(a.GachaId), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("RoleDev", 88, "角色配置信息", ["roleId", a.Id], ["typeId", a.TypeId], ["gachaId", a.GachaId], ["isForecastValid", e], ["isGachaValid", t]);
        o = o.filter(e =>
        {

            var t;
            return 6 !== e.TypeId && 0 !== e.TypeId && (t = RoleDevUtils_1.RoleDevUtils.IsProspectTimeValid(e.Id); e = RoleDevUtils_1.RoleDevUtils.IsGachaValid(e.GachaId), t || e)
        }).map(e => e.Id).map(e => RoleDisplayModelFactory_1.RoleDisplayModelFactory.Instance.BuildRoleDisplayModel(e));
        this.byd.push(...o);
        this.wyd()
    }
    wyd()
    {

        const o = e =>
        {

            e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProsListConfig(e.Id);
            return e ? e.SortId : Number.MAX_SAFE_INTEGER
        };
        this.byd.sort((e, t) => o(e) - o(t))
    }
    SetRoleDataList(e)
    {

        this.nud = e
    }
    InitAllDevItemDataByRoleId(e)
    {

        this.lud = RoleDevRoleViewItemDataFactory_1.RoleDevRoleViewItemDataFactory.Create(e);
        this._ud = RoleDevWeaponViewItemDataFactory_1.RoleDevWeaponViewItemDataFactory.Create(e, this);
        this.cud = RoleDevSkillViewItemDataFactory_1.RoleDevSkillViewItemDataFactory.Create(e, this);
        this.uud = RoleDevPhantomViewItemDataFactory_1.RoleDevPhantomViewItemDataFactory.Create(e, this);
        this.sMm.add(e)
    }
    GetRoleSkillPlanState(e)
    {

        var t = this.EMm.get(e);
        return void 0 === t ? RoleDevUtils_1.RoleDevUtils.GetDefaultSkillPlanByRoleId(e) : t
    }
    SetRoleSkillPlanState(e, t)
    {

        this.EMm.set(e, t)
    }
    GetRoleWeaponTabType(e)
    {

        e = this.IMm.get(e);
        return void 0 === e ? 0 : e
    }
    SetRoleWeaponTabType(e, t)
    {

        this.IMm.set(e, t)
    }
    GetRoleRecommendFetterGroupId(e)
    {

        e = this.oRm.get(e);
        return void 0 === e ? 0 : e
    }
    SetRoleRecommendFetterGroupId(e, t)
    {

        this.oRm.set(e, t)
    }
    get RoleDataList()
    {

        return this.nud
    }
    get RoleDevRoleViewItemData()
    {

        return this.lud
    }
    get RoleDevWeaponViewItemData()
    {

        return this._ud
    }
    get RoleDevPhantomViewItemData()
    {

        return this.uud
    }
    get RoleDevSkillViewItemData()
    {

        return this.cud
    }
    get HotRoleDataList()
    {

        return this.byd
    }
    CheckRoleIdIsCreated(e)
    {

        return this.sMm.has(e)
    }
}
exports.RoleDevViewModel = RoleDevViewModel;
//# sourceMappingURL=RoleDevViewModel.js.map
