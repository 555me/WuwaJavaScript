"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NotObtainedRoleDevWeaponDetailItemData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CommonItemData_1 = require("../../../../Inventory/ItemData/CommonItemData");
RoleDevUtils_1 = require("../../RoleDevUtils");
class NotObtainedRoleDevWeaponDetailItemData
{

    constructor()
    {

        this.E1d = []
    }
    InitByWeaponType(e, t)
    {

        var a = RoleDevUtils_1.RoleDevUtils.GetCultivateProject(e).WeaponBreachLevel - 1;
        r = this.IYd(t);
        t = (this.E1d = []; this.M9d(t));
        t && (this.SYd(e, r); this.Nyd(e, t, 0, a))
    }
    IYd(e)
    {

        var t;
        e = this.M9d(e);
        return e ? (t = RoleDevUtils_1.RoleDevUtils.GetCurrentProjectNum(), e.WeaponTypeExperience[t]) : 0
    }
    M9d(e)
    {

        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevWeaponItemConfig(e)
    }
    SYd(e, t)
    {

        e = this.MYd(e, t);
        e && this.E1d.push(e)
    }
    MYd(e, t)
    {

        if (!(t <= 0))
        {

            var a = this.W7d();
            a = this.Hyd(a, t);
            if (0 !== a.length) return this.Q7d(e, a)
        }
    }
    W7d()
    {

        var e = [];
        for (const a of ModelManager_1.ModelManager.WeaponModel.GetWeaponExpItemConfigList())
        {

            var t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(a.Id);
            e.push(new CommonItemData_1.CommonItemData(a.Id, -1, t, 0))
        }
        return this.J7d(e)
    }
    J7d(e)
    {

        return e.sort((e, t) =>
        {

            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.GetConfigId());
            t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.GetConfigId());
            return (e?.QualityId ?? 0) - (t?.QualityId ?? 0)
        })
    }
    Q7d(e, t)
    {

        t = RoleDevUtils_1.RoleDevUtils.GroupMaterialsByType(t);
        return RoleDevUtils_1.RoleDevUtils.BuildDetailItemData(e, t, 2)[0]
    }
    Hyd(e, t)
    {

        var a = [];
        r = this.i9d(e, t, a, 0);
        return this.r9d(e, t, a, r), a
    }
    i9d(e, t, a, r)
    {

        let i = r;
        for (const n of e)
        {

            if (i >= t) break;
            var o = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponExpItemConfig(n.GetConfigId()).BasicExp;
            s = Math.ceil((t - i) / o);
            s = Math.min(s; n.GetCount());
            0 < s && (a.push(
            {

                ItemId: n.GetConfigId(),
                RequiredCount: s
            }), i += s * o)
        }
        return i
    }
    r9d(e, t, a, r)
    {

        var i;
        t <= r || 0 === e.length || (e = e[e.length - 1]; i = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponExpItemConfig(e.GetConfigId()).BasicExp; t = Math.ceil((t - r) / i), a.push(
        {

            ItemId: e.GetConfigId(),
            RequiredCount: t
        }))
    }
    Nyd(e, t, a, r)
    {

        t = t.WeaponItemGroup;
        if (t)
        {

            e = this.jyd(e, t, a, r);
            if (e)
                for (const i of e) this.E1d.push(i)
        }
    }
    jyd(e, t, a, r)
    {

        if (!(r < a))
        {

            t = this.o9d(t, a, r);
            if (0 !== t.length) return this.X7d(e, t)
        }
    }
    o9d(t, a, r)
    {

        var i = [];
        for (let e = a; e <= r; e++)
        {

            var o = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponBreach(t, e);
            o && this.n9d(o, i)
        }
        return i
    }
    n9d(e, t)
    {

        for (var [a, r] of e.Consume) 1 !== a && this.s9d(t, a, r)
    }
    s9d(e, t, a)
    {

        var r = e.find(e => e.ItemId === t);
        r ? r.RequiredCount += a : e.push(
        {

            ItemId: t,
            RequiredCount: a
        })
    }
    X7d(e, t)
    {

        t = RoleDevUtils_1.RoleDevUtils.GroupMaterialsByType(t);
        e = RoleDevUtils_1.RoleDevUtils.BuildDetailItemData(e, t, 2);
        return 0 < e.length ? e : []
    }
    get DetailItems()
    {

        return this.E1d
    }
}
exports.NotObtainedRoleDevWeaponDetailItemData = NotObtainedRoleDevWeaponDetailItemData;
//# sourceMappingURL=NotObtainedRoleDevWeaponDetailItemData.js.map
