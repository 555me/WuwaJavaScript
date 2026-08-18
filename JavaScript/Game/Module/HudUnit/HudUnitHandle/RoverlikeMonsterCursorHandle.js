"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeMonsterCursorHandle = void 0;
const ObjectSystem_1 = require("../../../../Core/Object/ObjectSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
CampUtils_1 = require("../../../NewWorld/Character/Common/Blueprint/Utils/CampUtils");
RoverlikeBossCursorUnit_1 = require("../HudUnit/RoverlikeBossCursorUnit");
MonsterCursorHandle_1 = require("./MonsterCursorHandle");
class RoverlikeMonsterCursorHandle extends MonsterCursorHandle_1.MonsterCursorHandle
{
    constructor()
    {
        super(...arguments);
        this.whv = [];
        this.bhv = new Set;
        this.Phv = new Map
    }
    InitializeMonsterCursor()
    {
        this.MonsterCursorMaxCount = 6, super.InitializeMonsterCursor();
        for (let e = 0; e < 2; e++) this.Ahv()
    }
    Ahv()
    {
        this.NewHudUnit(RoverlikeBossCursorUnit_1.RoverlikeBossCursorUnit, "UiItem_Rogue36MonsterPos").then(e =>
        {
            e && (e.Deactivate(); this.whv.push(e))
        }, () =>
        {})
    }
    RefreshPlayerEntityTag(e)
    {
        e = e.Entity.GetComponent(222);
        this.IsPlayerEnterFight = e.HasTag(1996802261);
        this.HasHideCursorTag = !1
    }
    ListenPlayerEntityTag(e)
    {
        this.RemoveTagTask();
        e = e.Entity.GetComponent(222);
        this.EnterFightTask = e.ListenForTagAddOrRemove(1996802261; this.OnPlayerEnterFight, MonsterCursorHandle_1.MonsterCursorHandle.ListenTagStat)
    }
    TryAddEntity(t)
    {
        super.TryAddEntity(t);
        var e = this.Uhv(t.Entity);
        void 0 === e || t.Entity.GetComponent(222)?.HasTag(231190961) || 2 <= e && e <= 3 && (this.bhv.add(t), EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, t, EventDefine_1.EEventName.RemoveEntity; this.OnRemoveEntity), 0 < this.whv.length ? ((e = this.whv.pop()).Activate(t); this.Phv.set(t.Id, e)) : this.NewHudUnit(RoverlikeBossCursorUnit_1.RoverlikeBossCursorUnit, "UiItem_Rogue36MonsterPos").then(e =>
        {
            e && (this.bhv.has(t) ? (e.Activate(t); this.Phv.set(t.Id, e)) : (e.Deactivate(); this.whv.push(e)))
        }, () =>
        {}))
    }
    Uhv(e)
    {
        if (ObjectSystem_1.ObjectSystem.IsValid(e))
        {
            e = e.GetComponent(0);
            if (e && "Monster" === e.GetBaseInfo()?.Category?.MainType)
            {
                var t = e.GetEntityCamp();
                if (2 === CampUtils_1.CampUtils.GetCampRelationship(t, 0)) return e.GetMonsterMatchType()
            }
        }
    }
    TryRemoveEntity(e)
    {
        super.TryRemoveEntity(e);
        this.bhv.has(e) && (this.bhv.delete(e), EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, e, EventDefine_1.EEventName.RemoveEntity; this.OnRemoveEntity); e = this.Phv.get(e.Id)) && (e.Deactivate(); this.whv.push(e))
    }
    CanAdd(e)
    {
        e = this.Uhv(e);
        return void 0 !== e && 0 <= e && e <= 1
    }
}
exports.RoverlikeMonsterCursorHandle = RoverlikeMonsterCursorHandle;
//# sourceMappingURL=RoverlikeMonsterCursorHandle.js.map
