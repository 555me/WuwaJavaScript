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

        if (this.hTn) return this.Npo.get(this.hTn)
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
    UpdateGroup(t, e, r, o, s)
    {

        let i = this.Npo.get(t);
        i || (i = SceneTeamGroup.Create(this.j8, t); this.Npo.set(t, i)), i.Update(e, r, o, s)
    }
    RefreshEntityEnable()
    {

        var t = new Set;
        e = new Set;
        for (const d of this.Npo.values())
        {

            for (const S of d.GetRoleList())
            {

                var r = S.CreatureDataId;
                0 < r && e.add(r)
            }
            var o = d.GetCurrentRole();
            d.GetGroupType() !== this.hTn && o && o.OnStageWithoutControl && t.add(o.CreatureDataId)
        }
        if (!(e.size <= 0))
        {

            var s = ModelManager_1.ModelManager.PlotModel.InSeamlessFormation;
            i = this.j8 === ModelManager_1.ModelManager.PlayerInfoModel.GetId();
            n = ModelManager_1.ModelManager.CreatureModel.GetScenePlayerData(this.j8)?.IsRemoteSceneLoading() ?? !0;
            a = ModelManager_1.ModelManager.SceneTeamModel;
            h = a.IsSeamlessUpdateTeam;
            u = a.GetCurrentTeamItem?.GetCreatureDataId() ?? 0;
            c = this.GetCurrentGroup();
            l = c?.GetCurrentRole()?.CreatureDataId ?? 0;
            for (const _ of e)
            {

                var f, v;
                p = ModelManager_1.ModelManager.CreatureModel.GetEntity(_);
                p?.Valid ? (p = p.Entity, s || (f = p.GetComponent(0); v = p.GetComponent(17), p.IsInit ? v.IsDead() : f.GetLivingStatus() === Protocol_1.Aki.Protocol.JEs.Proto_Dead) ? this.wvl(p, !1) : i ? f.IsAutoRole() ? (v = c?.HasRole(_) ?? !1; this.wvl(p, v)) : (f = t.has(_); v = _ === u || _ === l && !h || f; this.wvl(p, v), f && p.GetComponent(103)?.OutOfControl()) : (v = _ === l && !n; this.wvl(p, v))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 48, "更新编队实体时无法获取", ["CreatureDataId", _])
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

        e ? (t.GetComponent(0).SetVisible(!0), t.EnableByKey(1, !0)) : (t.DisableByKey(1, !0); t.GetComponent(103)?.SetTeamTag(2))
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
        this.kpo = void 0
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

        for (const e of this.Vlo) e.CreatureDataId === t && (this.kpo = e)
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

        if (this.Vlo.splice(0; this.Vlo.length); this.kpo = void 0; this.UpdateLivingState(r), !(t.length <= 0))
        {

            this.IsFixedLocation = o;
            for (const s of t) this.Vlo.push(s);
            s.RoleId === e && (this.kpo = s)
        }
    }
    AddRoleList(t)
    {

        for (const e of t) this.Vlo.push(e)
    }
}
exports.SceneTeamGroup = SceneTeamGroup;
//# sourceMappingURL=SceneTeamData.js.map
