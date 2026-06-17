"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ObtainedRoleDevWeaponDetailItemData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
RoleDevUtils_1 = require("../../RoleDevUtils");
class ObtainedRoleDevWeaponDetailItemData
{

    constructor()
    {

        this.E1d = []
    }
    InitByWeaponInstance(e, t)
    {

        this.E1d = [];
        var a = t.GetLevel();
        r = RoleDevUtils_1.RoleDevUtils.GetCultivateProject(e).WeaponLevel;
        i = t.GetBreachLevel();
        l = RoleDevUtils_1.RoleDevUtils.GetCultivateProject(e).WeaponBreachLevel - 1;
        this.kyd(e, t, a, r);
        this.Oyd(e, t, i, l)
    }
    kyd(e, t, a, r)
    {

        e = this.yud(e, t, a, r);
        e && this.E1d.push(e)
    }
    Oyd(e, t, a, r)
    {

        e = this.Sud(e, t, a, r);
        if (e)
            for (const i of e) this.E1d.push(i)
    }
    yud(e, t, a, r)
    {

        if (!(r <= a))
        {

            t = this.t9d(t, a, r);
            a = this.W7d();
            r = this.Hyd(a, t);
            if (0 !== r.length) return this.Q7d(e, r)
        }
    }
    t9d(t, a, r)
    {

        let i = -t.GetExp();
        for (let e = a; e < r; e++) i += t.GetLevelExp(e);
        a = this.mhm(t);
        return i += a
    }
    mhm(e)
    {

        var t = e.GetBreachLevel();
        e = RoleDevUtils_1.RoleDevUtils.GetCultivateProject(e.GetRoleId()).WeaponBreachLevel - t;
        return e <= 0 ? 0 : e * (ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevStaticConfig()?.OverflowExperience ?? 1)
    }
    W7d()
    {

        return ModelManager_1.ModelManager.WeaponModel.GetWeaponExpItemConfigList().sort((e, t) => e.QualityId - t.QualityId)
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
            var l = n.Id;
            s = ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(l);
            o = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponExpItemConfig(l).BasicExp;
            _ = Math.ceil((t - i) / o);
            _ = Math.min(_, s);
            0 < _ && (a.push(
            {

                ItemId: l,
                RequiredCount: _
            }), i += _ * o)
        }
        return i
    }
    r9d(e, t, a, r)
    {

        var i;
        t <= r || 0 === e.length || (e = e[e.length - 1]; i = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponExpItemConfig(e.Id).BasicExp; t = Math.ceil((t - r) / i), a.push(
        {

            ItemId: e.Id,
            RequiredCount: t
        }))
    }
    Sud(e, t, a, r)
    {

        if (!(r < a))
        {

            t = t.GetWeaponConfig();
            if (t)
            {

                t = this.o9d(t, a, r);
                if (0 !== t.length) return this.X7d(e, t)
            }
        }
    }
    o9d(t, a, e)
    {

        var r = [];
        i = ModelManager_1.ModelManager.WeaponModel.GetWeaponBreachMaxLevel(t.BreachId);
        l = Math.min(i, e);
        for (let e = a; e <= l; e++)
        {

            var s = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponBreach(t.BreachId, e);
            s && this.n9d(s, r)
        }
        return r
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
exports.ObtainedRoleDevWeaponDetailItemData = ObtainedRoleDevWeaponDetailItemData;
//# sourceMappingURL=ObtainedRoleDevWeaponDetailItemData.js.map
