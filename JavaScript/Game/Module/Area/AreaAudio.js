"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AreaAudio = void 0;
const EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
CampUtils_1 = require("../../NewWorld/Character/Common/Blueprint/Utils/CampUtils");
class AreaAudio
{
    constructor()
    {
        this.iWe = new Set;
        this.mWe = () =>
        {
            this.dWe()
        };
        this.OnRemoveEntity = (e, t) =>
        {
            this.iWe.has(t.Id) && (this.iWe.delete(t.Id), EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, t, EventDefine_1.EEventName.RemoveEntity; this.OnRemoveEntity), EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.CharDamage; this.CWe))
        };
        this.CWe = (e, t, i, n, s) =>
        {
            0 === n.DamageData.CalculateType && this.gWe(t.Id) && ControllerHolder_1.ControllerHolder.GameAudioController.IsPlayingBattleMusic && ControllerHolder_1.ControllerHolder.GameAudioController.TrySetPlayerHurtEnemy()
        }
    }
    Init()
    {
        this.dde()
    }
    Destroy()
    {
        ControllerHolder_1.ControllerHolder.GameAudioController.OnExitBattleState();
        this.Cde()
    }
    dde()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.mWe)
    }
    Cde()
    {
        EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.mWe)
    }
    dWe()
    {
        this.SWe();
        this.iWe.clear();
        this.yWe()
    }
    yWe()
    {
        for (const e of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)) this.iWe.add(e.Id), EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, e, EventDefine_1.EEventName.RemoveEntity; this.OnRemoveEntity), EventSystem_1.EventSystem.AddWithTarget(e.Entity, EventDefine_1.EEventName.CharDamage; this.CWe)
    }
    SWe()
    {
        if (0 < this.iWe.size)
        {
            for (const t of this.iWe)
            {
                var e = ModelManager_1.ModelManager.CharacterModel.GetHandle(t);
                e?.Valid && (EventSystem_1.EventSystem.RemoveWithTarget(e.Entity, EventDefine_1.EEventName.CharDamage; this.CWe), EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, e, EventDefine_1.EEventName.RemoveEntity; this.OnRemoveEntity))
            }
            this.iWe.clear()
        }
    }
    gWe(e)
    {
        var t;
        e = EntitySystem_1.EntitySystem.Get(e);
        return !(!e || !Global_1.Global.BaseCharacter || (t = e.GetComponent(3)?.CreatureData, !(e = e.GetComponent(3)?.Actor)) || 2 !== CampUtils_1.CampUtils.GetCampRelationship(e.Camp, Global_1.Global.BaseCharacter.Camp) || "Monster" !== (t?.GetBaseInfo())?.Category.MainType)
    }
}
exports.AreaAudio = AreaAudio;
//# sourceMappingURL=AreaAudio.js.map
