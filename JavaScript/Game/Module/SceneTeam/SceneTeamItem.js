"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneTeamItem = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
class SceneTeamItem
{
    constructor()
    {
        this.jpo = !1;
        this.zZa = !1;
        this.Opo = 0;
        this.j8 = 0;
        this.Mne = 0;
        this.Wpo = 0;
        this.Kpo = void 0;
        this.g9S = !1;
        this.Qpo = !1
    }
    static Create(t, e, r, s)
    {
        var i = new SceneTeamItem;
        t = (i.Opo = t; i.jpo = e === ModelManager_1.ModelManager.CreatureModel.GetPlayerId(); i.j8 = e; i.Mne = r; i.Wpo = s, i.UpdateEntityHandle(), i.Kpo?.Entity?.GetComponent(0));
        return t?.IsAutoRole() && (i.zZa = !0);
        i.g9S = t?.IsMecha(), i
    }
    Reset()
    {
        this.Wpo = 0;
        this.Kpo = void 0
    }
    GetGroupType()
    {
        return this.Opo
    }
    GetPlayerId()
    {
        return this.j8
    }
    IsMyRole()
    {
        return this.jpo
    }
    IsAutoRole()
    {
        return this.zZa
    }
    IsMecha()
    {
        var t;
        return void 0 !== this.g9S ? this.g9S : (t = this.Kpo?.Entity?.GetComponent(0); this.g9S = t?.IsMecha(); this.g9S ?? !1)
    }
    IsControl()
    {
        var t;
        return this.jpo ? !(!(t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) || !this.EntityHandle) && t.Id === this.EntityHandle.Id : this.Qpo
    }
    get GetConfigId()
    {
        return this.Mne
    }
    GetCreatureDataId()
    {
        return this.Wpo
    }
    UpdateEntityHandle()
    {
        this.Kpo = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.Wpo)
    }
    get EntityHandle()
    {
        if (!this.Kpo || !this.Kpo.Valid)
        {
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.Wpo);
            if (!t || !t.Valid) return;
            this.Kpo = t
        }
        if (this.Kpo.IsInit) return this.Kpo
    }
    IsDead()
    {
        var t = this.EntityHandle?.Entity;
        return !t || !(t = t.GetComponent(17)) || t.IsDead()
    }
    CanGoBattle()
    {
        var t;
        e = this.EntityHandle?.Entity;
        return e ? e.GetComponent(0)?.GetRemoveState() ? 5 : !(t = e.GetComponent(17)) || t.IsDead() ? 4 : (t = e.CheckGetComponent(229)).HasTag(-2100129479) && !t.HasTag(781722537) ? 2 : 0 : 1
    }
    CanControl(t = !1)
    {
        var e = this.EntityHandle?.Entity;
        if (!e) return !1;
        if (!t)
        {
            t = e.GetComponent(17);
            if (!t || t.IsDead()) return !1
        }
        return !this.zZa
    }
    SetRemoteIsControl(t)
    {
        this.Qpo = t
    }
}
exports.SceneTeamItem = SceneTeamItem;
//# sourceMappingURL=SceneTeamItem.js.map
