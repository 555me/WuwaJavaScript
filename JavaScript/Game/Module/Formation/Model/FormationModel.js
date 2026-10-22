"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
CharacterAttributeTypes_1 = require("../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
RoleUtils_1 = require("../../RoleUi/RoleUtils");
FormationDefine_1 = require("../FormationDefine");
EditingRoleData_1 = require("./Data/EditingRoleData");
FormationData_1 = require("./Data/FormationData");
HEALTH_ATTR_ID = 3;
class FormationModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.s5t = new Map;
        this.zqv = void 0;
        this.h5t = new Map;
        this.vxy = void 0;
        this.j0S = !1
    }
    UpdatePlayerFormations(t)
    {
        this.s5t.clear();
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        let r = 0;
        var o, i;
        a = new Map;
        n = new Map;
        for (const M of t)
        {
            var s = M.W5n;
            l = s === e;
            for (const _ of M.kVn)
            {
                var h = _.GVn;
                if (l || !(0 < h))
                {
                    l && _.OVn && (r = h), n.set(h, _.H8n ?? "");
                    let t = a.get(h);
                    t || (t = [], a.set(h, t));
                    for (const c of _.dUs)
                    {
                        var d = l && c.Q6n === _.NVn;
                        t.push([c, s, d])
                    }
                }
            }
        }
        for ([o, i] of a)
        {
            var f, g, m;
            u = new FormationData_1.FormationData(o);
            u.Name = n.get(o) ?? "";
            this.s5t.set(o, u);
            for ([f, g, m] of i) u.AddRoleData(f.Q6n, f.eI_, f.F6n, g, m, f.ajC,
            {
                WeaponId: f.zys,
                WeaponBreachLevel: f.fTs,
                WeaponSkinId: f.yI_,
                DressList: [...f.dr0]
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 110, "[Formation] 编队角色更新 Notify", ["formationId", o], ["roleId", f.Q6n], ["playerId", g], ["localPlayerId", e], ["multiSkillBranchIndex", f.ajC]);
            o === r && (this.zqv = u)
        }
    }
    ApplyCurrentFormationData(t)
    {
        var e = this.s5t.get(t);
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[Formation] 应用当前编队", ["formationId", t]); this.zqv = e)
    }
    ReorderFormation(t, e)
    {
        var r = ConfigManager_1.ConfigManager.FormationConfig.GetMaxFormationId();
        if (!(t < 1 || r < t || e < 1 || r < e))
        {
            var o = [];
            for (let t = 1; t <= r; t++) o.push(t);
            o.splice(t - 1, 1), o.splice(e - 1, 0, t);
            var i = new Map;
            a = new Map;
            for (let t = 1; t <= r; t++)
            {
                var n = this.s5t.get(t);
                n = (n && (i.set(t, n); this.s5t.delete(t)); this.h5t.get(t));
                n && (a.set(t, n); this.h5t.delete(t))
            }
            for (let t = 0; t < o.length; t++)
            {
                var s = t + 1;
                l = o[t];
                h = i.get(l);
                h = (h && (h.FormationId = s; this.s5t.set(s, h)), a.get(l));
                h && this.h5t.set(s, h)
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[Formation] 编队重排落地", ["formationId", t], ["targetId", e])
        }
    }
    ChangeEditedMainRole()
    {
        var t;
        e = ModelManager_1.ModelManager.RoleModel;
        for (const r of this.h5t.values())
            for (const o of r) e.IsMainRole(o.RoleId) && (t = e.GetNewMainRoleId(o.RoleId)) && o.RoleId !== t && (o.RoleId = t)
    }
    GetFormationData(t)
    {
        return this.s5t.get(t)
    }
    SetFormationName(t, e)
    {
        let r = this.s5t.get(t);
        r || (r = new FormationData_1.FormationData(t); this.s5t.set(t, r));
        r.Name = e
    }
    get CurrentFormationData()
    {
        return this.zqv
    }
    get CurrentFormationId()
    {
        return this.zqv?.FormationId
    }
    IsRoleInCurrentFormation(t)
    {
        return this.zqv?.RoleIdList.includes(t) ?? !1
    }
    GetCurrentFormationSkillBranchId(t)
    {
        return this.zqv?.GetRoleDataByPosition(t)?.MultiSkillBranchIndex ?? 0
    }
    InitEditingFormationMap()
    {
        this.h5t.clear();
        for (const e of this.s5t.values())
        {
            var t = e.FormationId;
            for (const r of e.GetRoleDataMap().values()) r.PlayerName = void 0;
            r.ThirdPartyOnlineId = void 0;
            r.OnlineIndex = void 0;
            this.SetEditingRoleId(t, r.Position, r.ConfigId)
        }
    }
    SetEditingRoleId(t, e; r = 0; o = !0)
    {
        if (e > FormationDefine_1.FORMATION_MAX_SLOT_COUNT || e <= 0) return !1;
        if (!this.IsMyPosition(e)) return !1;
        let i = this.h5t.get(t);
        if (!i)
        {
            i = [];
            for (let t = 1; t <= FormationDefine_1.FORMATION_MAX_SLOT_COUNT; t++) i.push(new EditingRoleData_1.EditingRoleData(t));
            this.h5t.set(t, i)
        }
        for (const n of i)
            if (n.Position === e)
            {
                n.RoleId = r;
                break
            } if (!ModelManager_1.ModelManager.GameModeModel.IsMulti && o)
        {
            var a = i.map(t => t.RoleId).filter(t => 0 < t);
            for (const s of i) s.RoleId = a[s.Position - 1] ?? 0
        }
        return !0
    }
    GetEditingRoleId(t, e)
    {
        t = this.h5t.get(t);
        return t ? t.find(t => t.Position === e)?.RoleId ?? 0 : 0
    }
    GetEditingRolePosition(t, e)
    {
        t = this.h5t.get(t);
        return t ? t.find(t => t.RoleId === e)?.Position ?? -1 : -1
    }
    GetEditingRoleIdList(t)
    {
        t = this.h5t.get(t);
        return t ? t.map(t => t.RoleId).filter(t => 0 < t) : []
    }
    GetEditingRoleIdSet(t)
    {
        return new Set(this.GetEditingRoleIdList(t))
    }
    GetAllEditingFormation()
    {
        var t, e;
        r = new Map;
        for ([t, e] of this.h5t) r.set(t, e.map(t => t.RoleId).filter(t => 0 < t));
        return r
    }
    CreateEditingFormationSnapshot()
    {
        var t, e;
        r = new Map;
        for ([t, e] of this.h5t) r.set(t, [...e].sort((t, e) => t.Position - e.Position).map(t => t.RoleId));
        return r
    }
    RestoreEditingFormationSnapshot(t)
    {
        this.h5t.clear();
        for (var [e, r] of t)
        {
            var o = [];
            for (let t = 0; t < FormationDefine_1.FORMATION_MAX_SLOT_COUNT; t++)
            {
                var i = new EditingRoleData_1.EditingRoleData(t + 1);
                i.RoleId = r[t] ?? 0, o.push(i)
            }
            this.h5t.set(e, o)
        }
    }
    SetViewSwitchCache(t, e)
    {
        this.vxy = {
            EditFormationId: t,
            GoBattleFormationId: e,
            EditingSnapshot: this.CreateEditingFormationSnapshot(),
            SwitchStartTimeMs: Date.now()
        }
    }
    TakeViewSwitchCache()
    {
        var t = this.vxy;
        return this.vxy = void 0, t
    }
    ClearViewSwitchCache()
    {
        this.vxy = void 0
    }
    IsViewSwitching()
    {
        return this.j0S
    }
    SetViewSwitching(t)
    {
        this.j0S = t
    }
    IsInEditingFormation(t, e)
    {
        return 0 < this.GetEditingRolePosition(t, e)
    }
    IsRoleDead(t)
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(t,
        {
            ParamType: 0,
            OnlyMyRole: !0
        });
        return e?.EntityHandle?.Entity ? e.IsDead() : !(e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t)) || e.GetAttributeData().GetAttrValueById(HEALTH_ATTR_ID) <= 0
    }
    IsMyPosition(t)
    {
        var e;
        return !ModelManager_1.ModelManager.GameModeModel.IsMulti || (e = ModelManager_1.ModelManager.OnlineModel.GetIsMyTeam(), (t = this.zqv?.GetRoleDataByPosition(t))?.ConfigId ? ModelManager_1.ModelManager.PlayerInfoModel.GetId() === t.PlayerId : e)
    }
    GetFormationAverageLevel()
    {
        let t = 0;
        e = 0;
        for (const o of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities())
        {
            var r = o.Entity?.GetComponent(191);
            r && (t += r.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Lv), e++)
        }
        return 0 < e ? t / e : 0
    }
    GetFormationAllSpecialTrialRole()
    {
        var t = new Set;
        for (const e of this.s5t.values())
            for (const r of e.GetRoleIdListWithTrial(!0)) RoleUtils_1.RoleUtils.IsSpecialTrialRole(r) && t.add(r);
        return Array.from(t)
    }
    IsFormationHasSpecialTrialRole()
    {
        for (const t of this.s5t.values())
            for (const e of t.GetRoleIdListWithTrial(!0))
                if (RoleUtils_1.RoleUtils.IsSpecialTrialRole(e)) return !0;
        return !1
    }
    IsEditingFormationHasSpecialTrialRole()
    {
        for (const t of this.GetAllEditingFormation().values())
            if (t.some(t => RoleUtils_1.RoleUtils.IsSpecialTrialRole(t))) return !0;
        return !1
    }
    IsCurrentFormationHasSpecialTrialRole()
    {
        return this.zqv?.RoleIdList.some(t => RoleUtils_1.RoleUtils.IsSpecialTrialRole(t)) ?? !1
    }
}
exports.FormationModel = FormationModel;
//# sourceMappingURL=FormationModel.js.map
