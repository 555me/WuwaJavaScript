"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BindBuffToTeam = exports.AddBuffOnChangeTeam = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    CharacterBuffController_1 = require("../CharacterBuffController"),
    ExtraEffectBase_1 = require("./ExtraEffectBase");
class AddBuffOnChangeTeam extends ExtraEffectBase_1.BuffEffect {
    constructor() {
        super(...arguments), this.jQo = [], this.WQo = void 0, this.yvi = () => {
            const i = this.OwnerBuffComponent.GetBuffByHandle(this.ActiveHandleId);
            var t;
            i?.IsValid() && ((t = ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities())
                .forEach(t => {
                    if (!this.WQo.includes(t.Id)) {
                        var e = t.Entity.GetComponent(188);
                        for (const s of this.jQo) e?.AddIterativeBuff(s, i, void 0, !1,
                            `新入队角色加Buff（前置buff Id=${this.BuffId}, handle=${this.ActiveHandleId}）`
                            )
                    }
                }), this.WQo = t.map(t => t.Id))
        }
    }
    InitParameters(t) {
        t = t.ExtraEffectParameters;
        this.jQo = t[0].split("#")
            .map(t => Number(t)), this.WQo = ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities()
            .map(t => t.Id)
    }
    OnCreated() {
        this.OwnerBuffComponent.HasBuffAuthority() && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnUpdateSceneTeam, this.yvi)
    }
    OnRemoved() {
        this.OwnerBuffComponent?.HasBuffAuthority() && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnUpdateSceneTeam, this.yvi)
    }
    OnExecute() {}
}
exports.AddBuffOnChangeTeam = AddBuffOnChangeTeam;
class BindBuffToTeam extends ExtraEffectBase_1.BuffEffect {
    constructor() {
        super(...arguments), this.jQo = [], this.Jq0 = [], this.aFl = "BindBuffToTeam", this.qie =
            "BindBuffToTeam", this.mXu = !1, this.yvi = () => {
                var t, e;
                this.PendingBuff && (e = (t = ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(this
                        .mXu))
                    .map(t => t.CreatureDataId), this.Zq0(t), this.eG0(e), this.Jq0 = e)
            }
    }
    InitParameters(t) {
        t = t.ExtraEffectParameters;
        this.jQo = t[0].split("#")
            .map(t => Number(t)), this.mXu = 1 === Number(t[1] ?? 0)
    }
    OnCreated() {
        CombatLog_1.CombatLog.Info("Buff", this.OwnerEntity, "BindBuffToTeam OnCreated", ["buffId", this
                .BuffId], ["handle", this.ActiveHandleId], ["buffIds", this.jQo], ["onlyMyRole", this.mXu]),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.yvi), this.aFl =
            `额外效果为进入小队角色附加buff（前置buff Id=${this.BuffId}, handle=${this.ActiveHandleId}）`, this.qie =
            `额外效果为退出小队角色移除buff（前置buff Id=${this.BuffId}, handle=${this.ActiveHandleId}）`, this.Jq0 = [],
            ModelManager_1.ModelManager.SceneTeamModel.IsTeamReady && this.yvi()
    }
    OnRemoved() {
        CombatLog_1.CombatLog.Info("Buff", this.OwnerEntity, "BindBuffToTeam OnRemoved 清除所有绑定buff", ["buffId",
                this.BuffId
            ], ["handle", this.ActiveHandleId], ["buffIds", this.jQo], ["teamCreatureDataIds", this.Jq0]),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.yvi);
        for (const s of this.Jq0) {
            var t = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(s))
                ?.Entity?.GetComponent(226);
            if (t?.HasBuffAuthority())
                for (const i of this.jQo) {
                    var e = CharacterBuffController_1.default.GetBuffDefinition(i)
                        ?.DefaultStackCount ?? -1;
                    t.RemoveBuff(i, e, this.qie, this.PendingBuff?.MessageId)
                }
        }
        this.Jq0 = []
    }
    OnExecute() {}
    Zq0(t) {
        for (const f of t) {
            var e = f.Entity?.GetComponent(226),
                s = e?.HasBuffAuthority(),
                i = !this.Jq0.includes(f.CreatureDataId);
            if (e && s && i) {
                CombatLog_1.CombatLog.Info("Buff", this.OwnerEntity, "BindBuffToTeam 新入队角色添加buff", [
                    "targetCreatureDataId", f.CreatureDataId
                ], ["buffIds", this.jQo]);
                for (const r of this.jQo) e.AddIterativeBuff(r, this.PendingBuff, void 0, !1, this.aFl)
            }
        }
    }
    eG0(t) {
        for (const f of this.Jq0)
            if (!t.includes(f)) {
                var e = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(f))
                    ?.Entity?.GetComponent(226),
                    s = e?.HasBuffAuthority();
                if (e && s) {
                    CombatLog_1.CombatLog.Info("Buff", this.OwnerEntity, "BindBuffToTeam 出队角色移除buff", [
                        "targetCreatureDataId", f
                    ], ["buffIds", this.jQo]);
                    for (const r of this.jQo) {
                        var i = CharacterBuffController_1.default.GetBuffDefinition(r)
                            ?.DefaultStackCount ?? -1;
                        e.RemoveBuff(r, i, this.qie, this.PendingBuff.MessageId)
                    }
                }
            }
    }
    GetDebugEffectString() {
        return `为${this.mXu?"小队":"全队"}绑定buff` + this.jQo.join("、")
    }
}
exports.BindBuffToTeam = BindBuffToTeam;
//# sourceMappingURL=ExtraEffectAddBuffOnChangeTeam.js.map
