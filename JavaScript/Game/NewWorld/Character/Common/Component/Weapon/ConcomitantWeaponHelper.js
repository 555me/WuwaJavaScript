"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ConcomitantWeaponHelper = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
SummonCfgById_1 = require("../../../../../../Core/Define/ConfigQuery/SummonCfgById");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
ModelUtil_1 = require("../../../../../../Core/Utils/ModelUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
class ConcomitantWeaponHelper
{

    static GetConcomitantWeaponSubMeshNames(e)
    {

        e = e.GetComponent(0);
        if (e?.IsConcomitantEntity)
        {

            e = e.SummonCfgId;
            if (e)
            {

                e = SummonCfgById_1.configSummonCfgById.GetConfig(e);
                if (e)
                {

                    e = e.ShowWeaponSubMesh;
                    if (e && 0 !== e.length) return e
                }
            }
        }
    }
    static SyncWeaponToConcomitants(e)
    {

        var o = e.GetComponent(0);
        if (o)
        {

            o = o.CustomServerEntityIds;
            if (o && 0 !== o.length)
            {

                var r = e.GetComponent(88);
                if (r)
                    for (const t of o) this.Gpg(t, r)
            }
        }
    }
    static Gpg(e, o)
    {

        var r;
        t = ModelManager_1.ModelManager.CreatureModel?.GetEntity(e);
        t?.Valid && t.Entity && (r = t.Entity.GetComponent(3)) && (t = this.GetConcomitantWeaponSubMeshNames(t.Entity)) && (this.Opg(r, o, t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 28, "同步武器到伴生物完成", ["concomitantServerId", e])
    }
    static Opg(e, o, r)
    {

        var t = e.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
        a = this.Fpg(o);
        i = o.GetWeaponMesh();
        for (const s of r)
            if (s && "" !== s)
            {

                let r = void 0;
                for (let e = 0; e < t.Num();
                    ++e)
                {

                    var n = t.Get(e);
                    if (n.GetName() === s)
                    {

                        r = n;
                        break
                    }
                }
                if (r)
                {

                    let o = void 0;
                    for (let e = 0; e < i.CharacterWeapons.length;
                        ++e)
                        if (i.CharacterWeapons[e].Mesh.GetName() === s)
                        {

                            o = a[e];
                            break
                        } o && this.Npg(r, o)
                }
            }
    }
    static Npg(a, e)
    {

        const i = ModelUtil_1.ModelUtil.GetModelConfig(e);
        i ? ResourceSystem_1.ResourceSystem.LoadAsync(i.网格体.ToAssetPathName(), UE.SkeletalMesh; e =>
        {

            if (e && a)
            {

                var o = a.GetNumMaterials();
                for (let e = 0; e < o;
                    ++e) a.SetMaterial(e, void 0);
                var r = e.Materials;
                t = r.Num();
                a.SetAnimClass(void 0);
                a.SetSkeletalMesh(e, !1);
                for (let e = 0; e < t;
                    ++e) a.SetMaterial(e; r.Get(e).MaterialInterface);
                e = i.动画蓝图.ToAssetPathName();
                e && "" !== e && ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Class; e =>
                {

                    e && a && a.SetAnimClass(e)
                })
            }
        }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 28, "武器模型配置不存在", ["modelId", e])
    }
    static Fpg(e)
    {

        var o = e.ActorComp?.CreatureData.GetWeaponSkinId() ?? 0;
        return 0 < o ? ConfigManager_1.ConfigManager.SkinConfig.GetWeaponSkinConfig(o).Models : e.WeaponEquipInfo?.WeaponConfig?.Models ?? []
    }
}
exports.ConcomitantWeaponHelper = ConcomitantWeaponHelper;
//# sourceMappingURL=ConcomitantWeaponHelper.js.map
