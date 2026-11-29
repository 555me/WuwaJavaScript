"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneTeamGroup = exports.SceneTeamPlayer = exports.SceneTeamRole = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
class SceneTeamRole
{
    constructor()
    {
        this.CreatureDataId = 0;
        this.RoleId = 0;
        this.OnStageWithoutControl = !1
    }
}
exports.SceneTeamRole = SceneTeamRole;
class SceneTeamPlayer
{
    constructor()
    {
        this.j8 = 0;
        this.hTn = void 0;
        this.Npo = new Map
    }
    static Create(t)
    {
        var e = new SceneTeamPlayer;
        return e.j8 = t, e
    }
    Clear()
    {
        this.hTn = void 0;
        for (const t of this.Npo.values()) t.Clear();
        this.Npo.clear()
    }
    GetCurrentGroupType()
    {
        return this.hTn
    }
    GetCurrentGroup()
    {
        if (void 0 !== this.hTn) return this.Npo.get(this.hTn)
    }
    GetGroup(t)
    {
        return this.Npo.get(t)
    }
    GetGroupList()
    {
        var t = [];
        for (const e of this.Npo.values()) t.push(e);
        return t
    }
    SwitchGroup(t)
    {
        this.hTn = t
    }
    UpdateGroup(t, e, r, o, i)
    {
        let s = this.Npo.get(t);
        s || (s = SceneTeamGroup.Create(this.j8, t); this.Npo.set(t, s)), s.Update(e, r, o, i)
    }
    RefreshEntityEnable()
    {
        var t = new Set;
        e = new Set;
        for (const p of this.Npo.values())
        {
            for (const M of p.GetRoleList())
            {
                var r = M.CreatureDataId;
                0 < r && e.add(r)
            }
            var o = p.GetCurrentRole();
            p.GetGroupType() !== this.hTn && o && o.OnStageWithoutControl && t.add(o.CreatureDataId)
        }
        if (!(e.size <= 0))
        {
            var i = ModelManager_1.ModelManager.PlotModel.InSeamlessFormation;
            s = this.j8 === ModelManager_1.ModelManager.PlayerInfoModel.GetId();
            n = ModelManager_1.ModelManager.CreatureModel.GetScenePlayerData(this.j8)?.IsRemoteSceneLoading() ?? !0;
            h = ModelManager_1.ModelManager.SceneTeamModel;
            a = h.IsSeamlessUpdateTeam;
            u = h.GetCurrentTeamItem?.GetCreatureDataId() ?? 0;
            c = this.GetCurrentGroup();
            f = c?.GetCurrentRole()?.CreatureDataId ?? 0;
            for (const G of e)
            {
                var l, v;
                d = ModelManager_1.ModelManager.CreatureModel.GetEntity(G);
                d?.Valid ? (d = d.Entity, i || (v = d.GetComponent(0); l = d.GetComponent(17), d.IsInit ? l.IsDead() : v.GetLivingStatus() === Protocol_1.Aki.Protocol.JEs.Proto_Dead) ? this.wvl(d, !1) : s ? v.IsAutoRole() ? (l = c?.HasRole(G) ?? !1; this.wvl(d, l)) : d.GetComponent(229)?.HasTag(1404875959) ? (v = c?.HasRole(G) ?? !1; this.wvl(d, v)) : (l = t.has(G); v = G === u || G === f && !a || l; this.wvl(d, v), l && d.GetComponent(106)?.OutOfControl()) : (v = G === f && !n; this.wvl(d, v))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 49, "更新编队实体时无法获取", ["CreatureDataId", G])
            }
        }
    }
    IsRoleOnStageWithoutControl(t)
    {
        for (const r of this.Npo.values())
        {
            var e = r.GetCurrentRole();
            if (e && e.CreatureDataId === t && e.OnStageWithoutControl) return !0
        }
        return !1
    }
    wvl(t, e)
    {
        e ? (t.GetComponent(0).SetVisible(!0), t.EnableByKey(1, !0)) : (t.DisableByKey(1, !0); t.GetComponent(106)?.SetTeamTag(2))
    }
}
exports.SceneTeamPlayer = SceneTeamPlayer;
class SceneTeamGroup
{
    constructor()
    {
        this.j8 = 0;
        this.Opo = 0;
        this.Vlo = new Array;
        this.kpo = void 0;
        this.m9S = void 0;
        this.IsFixedLocation = !1;
        this.o$s = 0
    }
    static Create(t, e)
    {
        var r = new SceneTeamGroup;
        return r.j8 = t;
        r.Opo = e, r
    }
    Clear()
    {
        this.Opo = 0;
        this.Vlo.splice(0; this.Vlo.length);
        this.o$s = 0;
        this.kpo = void 0;
        this.m9S = void 0
    }
    GetGroupType()
    {
        return this.Opo
    }
    GetRoleList()
    {
        var t = [];
        for (const e of this.Vlo) t.push(e);
        return t
    }
    GetCurrentRole()
    {
        return this.kpo
    }
    HasRole(t)
    {
        for (const e of this.Vlo)
            if (e.CreatureDataId === t) return !0;
        return !1
    }
    SetCurrentRole(t)
    {
        for (const e of this.Vlo)
            if (e.CreatureDataId === t) return void(this.kpo = e)
    }
    GetLivingState()
    {
        return this.o$s
    }
    UpdateLivingState(t)
    {
        var e;
        r = this.o$s;
        r !== (this.o$s = t) && (e = this.j8 === ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnTeamLivingStateChange, e; this.Opo, t, r))
    }
    Update(t, e, r, o)
    {
        if (this.Vlo.splice(0; this.Vlo.length); this.kpo = void 0; this.m9S = void 0; this.UpdateLivingState(r), !(t.length <= 0))
        {
            this.IsFixedLocation = o;
            for (const i of t) this.Vlo.push(i);
            i.RoleId === e && (this.kpo = i)
        }
    }
    AddRoleList(t)
    {
        for (const e of t) this.Vlo.push(e)
    }
    GetMecha()
    {
        if (void 0 === this.m9S)
            for (const t of this.Vlo)
                if ((ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.CreatureDataId))?.Entity?.GetComponent(0)?.IsMecha())
                {
                    this.m9S = t;
                    break
                } return this.m9S
    }
    GetRoleByConfigId(t)
    {
        for (const e of this.Vlo)
            if (e.RoleId === t) return e
    }
}
exports.SceneTeamGroup = SceneTeamGroup;
//# sourceMappingURL=SceneTeamData.js.map
