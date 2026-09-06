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
        this.uDy = new Map
    }
    InitHotRoleDataList()
    {
        this.byd.length = 0;
        var e, t;
        a = ConfigManager_1.ConfigManager.RoleDevConfig.GetAllRoleDevProsListConfig();
        for (const o of a) 6 !== o.TypeId && 0 !== o.TypeId && (e = RoleDevUtils_1.RoleDevUtils.IsProspectTimeValid(o.Id); t = RoleDevUtils_1.RoleDevUtils.IsGachaValid(o.GachaId), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("RoleDev", 89, "角色配置信息", ["roleId", o.Id], ["typeId", o.TypeId], ["gachaId", o.GachaId], ["isForecastValid", e], ["isGachaValid", t]);
        a = a.filter(e =>
        {
            var t;
            return 6 !== e.TypeId && 0 !== e.TypeId && (t = RoleDevUtils_1.RoleDevUtils.IsProspectTimeValid(e.Id); e = RoleDevUtils_1.RoleDevUtils.IsGachaValid(e.GachaId), t || e)
        }).map(e => e.Id).map(e => RoleDisplayModelFactory_1.RoleDisplayModelFactory.Instance.BuildRoleDisplayModel(e));
        this.byd.push(...a);
        this.wyd()
    }
    wyd()
    {
        const a = e =>
        {
            e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProsListConfig(e.Id);
            return e ? e.SortId : Number.MAX_SAFE_INTEGER
        };
        this.byd.sort((e, t) => a(e) - a(t))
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
    GetRoleRecommendPlanId(e)
    {
        return this.uDy.get(e) ?? 0
    }
    SetRoleRecommendPlanId(e, t)
    {
        this.uDy.set(e, t)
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
