"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AreaAudio = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CampUtils_1 = require("../../NewWorld/Character/Common/Blueprint/Utils/CampUtils");
class AreaAudio {
    constructor() {
        this.Jje = !1, this.iWe = new Set, this.mWe = () => {
            this.dWe()
        }, this.OnRemoveEntity = (e, t) => {
            this.iWe.has(t.Id) && (this.iWe.delete(t.Id), EventSystem_1.EventSystem.RemoveWithTargetUseKey(this,
                    t, EventDefine_1.EEventName.RemoveEntity, this.OnRemoveEntity), EventSystem_1
                .EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.CharDamage, this.CWe))
        }, this.CWe = (e, t, i, n, r) => {
            0 === n.DamageData.CalculateType && this.gWe(t.Id) && ControllerHolder_1.ControllerHolder
                .GameAudioController.IsPlayingBattleMusic && (this.Jje || (this.Jje = !0, Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Audio", 55, "[BGM] 触发:战斗中首次造成伤害"), ControllerHolder_1
                        .ControllerHolder.GameAudioController.CheckIgnoreByPlotKeep()) || ControllerHolder_1
                    .ControllerHolder.GameAudioController.SetPlayerWwiseState(!0, !0))
        }
    }
    Init() {
        this.dde()
    }
    Destroy() {
        ControllerHolder_1.ControllerHolder.GameAudioController.OnExitBattleState(), this.Cde()
    }
    dde() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.mWe)
    }
    Cde() {
        EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.OnUpdateSceneTeam, this.mWe)
    }
    dWe() {
        this.SWe(), this.iWe.clear(), this.yWe()
    }
    yWe() {
        for (const e of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)) this.iWe.add(e.Id),
            EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, e, EventDefine_1.EEventName.RemoveEntity, this
                .OnRemoveEntity), EventSystem_1.EventSystem.AddWithTarget(e.Entity, EventDefine_1.EEventName
                .CharDamage, this.CWe)
    }
    SWe() {
        if (0 < this.iWe.size) {
            for (const t of this.iWe) {
                var e = ModelManager_1.ModelManager.CharacterModel.GetHandle(t);
                e?.Valid && (EventSystem_1.EventSystem.RemoveWithTarget(e.Entity, EventDefine_1.EEventName
                    .CharDamage, this.CWe), EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, e,
                    EventDefine_1.EEventName.RemoveEntity, this.OnRemoveEntity))
            }
            this.iWe.clear()
        }
    }
    gWe(e) {
        var t, e = EntitySystem_1.EntitySystem.Get(e);
        return !(!e || !Global_1.Global.BaseCharacter || (t = e.GetComponent(3)
                ?.CreatureData, !(e = e.GetComponent(3)
                    ?.Actor)) || 2 !== CampUtils_1.CampUtils.GetCampRelationship(e.Camp, Global_1.Global
                .BaseCharacter.Camp) || "Monster" !== (t?.GetBaseInfo())
            ?.Category.MainType)
    }
}
exports.AreaAudio = AreaAudio;
//# sourceMappingURL=AreaAudio.js.map
