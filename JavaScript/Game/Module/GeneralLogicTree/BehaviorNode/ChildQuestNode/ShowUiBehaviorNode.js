"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ShowUiBehaviorNode = void 0;
const IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoguelikeController_1 = require("../../../Roguelike/RoguelikeController");
ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class ShowUiBehaviorNode extends ChildQuestNodeBase_1.ChildQuestNodeBase
{
    constructor()
    {
        super(...arguments);
        this.I$t = void 0;
        this.T$t = !1;
        this.Lpy = [];
        this.bZe = () =>
        {
            this.SubmitNode()
        };
        this.QVc = (e, t) =>
        {
            var i = this.I$t.EndingId ?? 0;
            t !== i && 0 !== i || this.SubmitNode()
        };
        this.bpy = () =>
        {
            var e = (ModelManager_1.ModelManager.ItemRewardModel?.GetCurrentRewardData())?.GetItemList() ?? [];
            this.Lpy = e.map(e => e.ConfigId)
        };
        this.Z0y = (e, t) =>
        {
            "QuestRewardView" !== e || (e = this.I$t).ItemIds && 0 < e.ItemIds.length && !e.ItemIds.every(e => this.Lpy.includes(e)) || this.SubmitNode()
        }
    }
    get CorrelativeEntities()
    {}
    OnCreate(e)
    {
        return !!super.OnCreate(e) && (e = e.Condition).Type === IQuest_1.EChildQuest.ShowUi && (this.I$t = e.UiType; this.T$t = e.KeepUiOpen, !0)
    }
    OnDestroy()
    {
        super.OnDestroy();
        this.I$t = void 0;
        this.T$t = !1
    }
    OnNodeActive()
    {
        super.OnNodeActive();
        this.T$t && "RogueAbilitySelect" === this.I$t.Type && RoguelikeController_1.RoguelikeController.OpenBuffSelectViewByIdAsync(this.I$t.BindId)
    }
    AddEventsOnChildQuestStart()
    {
        super.AddEventsOnChildQuestStart(), "All" === this.I$t.Type && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView; this.bZe), "CiacconaAvgBoard" === this.I$t.Type && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NotifyBtCiacconaChapterFinish; this.QVc), "ItemObtain" === this.I$t.Type && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnShowRewardView; this.bpy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.Z0y))
    }
    RemoveEventsOnChildQuestEnd()
    {
        super.RemoveEventsOnChildQuestEnd(), "All" === this.I$t.Type && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView; this.bZe), "CiacconaAvgBoard" === this.I$t.Type && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NotifyBtCiacconaChapterFinish; this.QVc), "ItemObtain" === this.I$t.Type && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnShowRewardView; this.bpy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.Z0y); this.Lpy = [])
    }
}
exports.ShowUiBehaviorNode = ShowUiBehaviorNode;
//# sourceMappingURL=ShowUiBehaviorNode.js.map
